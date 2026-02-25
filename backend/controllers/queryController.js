const NLPService = require('../services/nlpService');
const mongoQueryService = require('../services/mongoQueryService');
const QueryTemplate = require('../models/QueryTemplate');

// Create NLP service instance (after env vars are loaded)
const nlpService = new NLPService();

// Store conversation history (in production, use Redis or session storage)
const conversationHistory = new Map();

/**
 * Process natural language query
 */
exports.processNaturalLanguageQuery = async (req, res) => {
  try {
    const { query, sessionId = 'default' } = req.body;

    if (!query || query.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Query cannot be empty'
      });
    }

    console.log(`📝 Processing query: "${query}"`);

    // Get conversation history for this session
    const history = conversationHistory.get(sessionId) || [];

    // Get available collections
    const collections = await mongoQueryService.getAvailableCollections();
    
    if (collections.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No collections found in database. Please add some data first.',
        suggestion: 'Create collections and add sample data to your MongoDB database'
      });
    }

    console.log(`📁 Available collections: ${collections.join(', ')}`);

    // Convert natural language to MongoDB query
    const parsedQuery = await nlpService.convertToMongoQuery(query, collections, history);

    if (!parsedQuery.isValid) {
      // Try to generate clarification question
      const clarification = await nlpService.generateClarificationQuestion(query);
      
      return res.status(400).json({
        success: false,
        message: 'Could not understand the query',
        error: parsedQuery.error,
        clarification: clarification,
        suggestion: parsedQuery.suggestion
      });
    }

    console.log(`🔍 Generated MongoDB query:`, parsedQuery);

    // Validate collection exists
    const collectionExists = await mongoQueryService.collectionExists(parsedQuery.collection);
    if (!collectionExists) {
      return res.status(404).json({
        success: false,
        message: `Collection "${parsedQuery.collection}" not found`,
        availableCollections: collections,
        suggestion: `Try querying one of these collections: ${collections.join(', ')}`
      });
    }

    // Execute the MongoDB query
    const result = await mongoQueryService.executeQuery(parsedQuery);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        message: 'Query execution failed',
        error: result.error
      });
    }

    // Format results for display
    const formattedResults = mongoQueryService.formatResults(result.data);

    // Update conversation history
    history.push(query);
    if (history.length > 5) {
      history.shift(); // Keep only last 5 queries
    }
    conversationHistory.set(sessionId, history);

    console.log(`✅ Query executed successfully: ${result.count} results found`);

    // Send response
    res.json({
      success: true,
      query: {
        natural: query,
        collection: parsedQuery.collection,
        operation: parsedQuery.operation,
        mongoQuery: parsedQuery.query,
        explanation: parsedQuery.explanation
      },
      results: formattedResults,
      metadata: {
        totalCount: result.count,
        displayedCount: formattedResults.displayed,
        collection: result.collection,
        hasMore: result.count > formattedResults.displayed
      }
    });

  } catch (error) {
    console.error('❌ Query processing error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while processing your query',
      error: error.message
    });
  }
};

/**
 * Get all collections
 */
exports.getCollections = async (req, res) => {
  try {
    const collections = await mongoQueryService.getAvailableCollections();
    
    // Get schema info for each collection
    const collectionsInfo = await Promise.all(
      collections.map(async (name) => {
        const schema = await mongoQueryService.getCollectionSchema(name);
        const samples = await mongoQueryService.getSampleDocuments(name, 1);
        
        return {
          name: name,
          fields: schema.fields,
          documentCount: samples.length > 0 ? 'Has data' : 'Empty'
        };
      })
    );

    res.json({
      success: true,
      collections: collectionsInfo,
      count: collections.length
    });

  } catch (error) {
    console.error('Error fetching collections:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch collections',
      error: error.message
    });
  }
};

/**
 * Get saved query templates
 */
exports.getSavedTemplates = async (req, res) => {
  try {
    const templates = await QueryTemplate.find().sort({ createdAt: -1 });
    
    res.json({
      success: true,
      templates: templates,
      count: templates.length
    });

  } catch (error) {
    console.error('Error fetching templates:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch templates',
      error: error.message
    });
  }
};

/**
 * Save a new query template
 */
exports.saveQueryTemplate = async (req, res) => {
  try {
    const { name, query, description } = req.body;

    if (!name || !query) {
      return res.status(400).json({
        success: false,
        message: 'Name and query are required'
      });
    }

    const template = await QueryTemplate.create({
      name,
      query,
      description: description || ''
    });

    res.status(201).json({
      success: true,
      message: 'Template saved successfully',
      template: template
    });

  } catch (error) {
    console.error('Error saving template:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to save template',
      error: error.message
    });
  }
};

/**
 * Delete a query template
 */
exports.deleteQueryTemplate = async (req, res) => {
  try {
    const { id } = req.params;

    const template = await QueryTemplate.findByIdAndDelete(id);

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    res.json({
      success: true,
      message: 'Template deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting template:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete template',
      error: error.message
    });
  }
};
