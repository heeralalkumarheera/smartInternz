const axios = require('axios');

class NLPService {
  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY;
    this.apiUrl = 'https://api.openai.com/v1/chat/completions';
  }

  /**
   * Convert natural language query to MongoDB query
   * @param {string} naturalLanguage - The user's natural language query
   * @param {Array} availableCollections - List of available MongoDB collections
   * @param {Array} conversationHistory - Previous queries for context
   * @returns {Object} - MongoDB query object and metadata
   */
  async convertToMongoQuery(naturalLanguage, availableCollections = [], conversationHistory = []) {
    try {
      const systemPrompt = this.buildSystemPrompt(availableCollections);
      const userPrompt = this.buildUserPrompt(naturalLanguage, conversationHistory);

      const response = await axios.post(
        this.apiUrl,
        {
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: 0.3,
          max_tokens: 500
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const aiResponse = response.data.choices[0].message.content;
      
      // Parse the AI response to extract MongoDB query
      return this.parseAIResponse(aiResponse);
      
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message || error.message;
      console.error('NLP Service Error:', error.response?.data || error.message);
      
      // If it's a quota/billing issue, return a demo query
      if (errorMsg.includes('quota') || errorMsg.includes('billing') || errorMsg.includes('insufficient')) {
        console.log('⚠️ OpenAI quota exceeded - returning demo query');
        return this.getDemoQueryForMessage(error.response?.data?.error?.code === 'insufficient_quota');
      }
      
      throw new Error('Failed to convert natural language to MongoDB query');
    }
  }

  /**
   * Generate a demo query when OpenAI API is unavailable
   */
  getDemoQueryForMessage(isQuotaIssue = false) {
    return {
      isValid: true,
      isDemoMode: true,
      message: isQuotaIssue 
        ? 'Demo Mode: Your OpenAI account has reached its quota. Showing a sample MongoDB query.'
        : 'Demo Mode: Unable to reach OpenAI API. Showing a sample MongoDB query.',
      collection: 'users',
      operation: 'find',
      query: {},
      fields: ['_id', 'name', 'email'],
      limit: 50,
      mongodbQuery: {
        collection: 'users',
        operation: 'find',
        query: {},
        options: {
          projection: { _id: 1, name: 1, email: 1 },
          limit: 50
        }
      },
      sqlEquivalent: 'SELECT _id, name, email FROM users LIMIT 50',
      explanation: 'This query retrieves all users with their basic information. (Demo mode)'
    };
  }

  /**
   * Build system prompt for AI
   */
  buildSystemPrompt(availableCollections) {
    return `You are an expert MongoDB query generator. Convert natural language queries into valid MongoDB queries.

Available collections: ${availableCollections.join(', ') || 'customers, products, orders, sales'}

Rules:
1. Return ONLY valid JSON in this exact format:
{
  "collection": "collection_name",
  "operation": "find|aggregate|count",
  "query": {},
  "projection": {},
  "sort": {},
  "limit": 0,
  "explanation": "Brief explanation of what this query does"
}

2. Common query patterns:
   - "Show all X" → find with empty query {}
   - "Find X where Y" → find with filter conditions
   - "Count X" → count operation
   - "Top N X" → find with sort and limit
   - "Total/Sum of X" → aggregate with $group

3. For date queries, use MongoDB date operators: $gte, $lte, $gt, $lt
4. For text search, use regex: {"field": {"$regex": "pattern", "$options": "i"}}
5. NEVER use destructive operations (delete, drop, update)
6. Keep queries safe and read-only

Example:
Natural: "Show all customers from Delhi"
Response: {"collection": "customers", "operation": "find", "query": {"city": "Delhi"}, "projection": {}, "sort": {}, "limit": 0, "explanation": "Retrieves all customers from Delhi"}`;
  }

  /**
   * Build user prompt with context
   */
  buildUserPrompt(naturalLanguage, conversationHistory) {
    let prompt = `Convert this natural language query to MongoDB:\n"${naturalLanguage}"`;
    
    if (conversationHistory.length > 0) {
      prompt += `\n\nPrevious context:\n${conversationHistory.slice(-2).map(h => `- ${h}`).join('\n')}`;
    }
    
    return prompt;
  }

  /**
   * Parse AI response to extract MongoDB query
   */
  parseAIResponse(aiResponse) {
    try {
      // Remove markdown code blocks if present
      let cleanedResponse = aiResponse.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      
      // Parse JSON
      const parsed = JSON.parse(cleanedResponse);
      
      // Validate required fields
      if (!parsed.collection || !parsed.operation) {
        throw new Error('Invalid query format: missing collection or operation');
      }

      // Ensure safe operation
      const safeOperations = ['find', 'aggregate', 'count', 'findOne'];
      if (!safeOperations.includes(parsed.operation)) {
        throw new Error(`Unsafe operation: ${parsed.operation}`);
      }

      return {
        collection: parsed.collection,
        operation: parsed.operation,
        query: parsed.query || {},
        projection: parsed.projection || {},
        sort: parsed.sort || {},
        limit: parsed.limit || 0,
        explanation: parsed.explanation || 'Query executed successfully',
        isValid: true
      };
      
    } catch (error) {
      console.error('Parse Error:', error.message);
      console.error('AI Response:', aiResponse);
      
      return {
        isValid: false,
        error: 'Failed to parse MongoDB query',
        rawResponse: aiResponse,
        suggestion: 'Please try rephrasing your question or be more specific'
      };
    }
  }

  /**
   * Generate follow-up clarification question
   */
  async generateClarificationQuestion(naturalLanguage) {
    try {
      const response = await axios.post(
        this.apiUrl,
        {
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are a helpful assistant. The user asked an unclear database query. Generate ONE short clarification question (max 20 words) to understand their intent better.'
            },
            {
              role: 'user',
              content: `User asked: "${naturalLanguage}". What clarification is needed?`
            }
          ],
          temperature: 0.5,
          max_tokens: 100
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data.choices[0].message.content;
      
    } catch (error) {
      return 'Could you please provide more details about what you want to find?';
    }
  }
}

module.exports = NLPService;