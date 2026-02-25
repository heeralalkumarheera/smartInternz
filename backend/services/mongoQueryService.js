const mongoose = require('mongoose');

class MongoQueryService {
  /**
   * Execute MongoDB query based on parsed NLP output
   * @param {Object} queryObject - Parsed query from NLP service
   * @returns {Object} - Query results and metadata
   */
  async executeQuery(queryObject) {
    try {
      const { collection, operation, query, projection, sort, limit } = queryObject;

      // Get the collection
      const Collection = mongoose.connection.collection(collection);

      let results;
      let count = 0;

      // Execute based on operation type
      switch (operation) {
        case 'find':
          results = await this.executeFindQuery(Collection, query, projection, sort, limit);
          count = await Collection.countDocuments(query);
          break;

        case 'findOne':
          const singleResult = await Collection.findOne(query, { projection });
          results = singleResult ? [singleResult] : [];
          count = results.length;
          break;

        case 'count':
          count = await Collection.countDocuments(query);
          results = [{ count }];
          break;

        case 'aggregate':
          results = await Collection.aggregate(query).toArray();
          count = results.length;
          break;

        default:
          throw new Error(`Unsupported operation: ${operation}`);
      }

      return {
        success: true,
        data: results,
        count: count,
        collection: collection,
        operation: operation,
        explanation: queryObject.explanation
      };

    } catch (error) {
      console.error('MongoDB Query Execution Error:', error);
      return {
        success: false,
        error: error.message,
        data: [],
        count: 0
      };
    }
  }

  /**
   * Execute find query with options
   */
  async executeFindQuery(Collection, query, projection, sort, limit) {
    let cursor = Collection.find(query);

    if (projection && Object.keys(projection).length > 0) {
      cursor = cursor.project(projection);
    }

    if (sort && Object.keys(sort).length > 0) {
      cursor = cursor.sort(sort);
    }

    if (limit && limit > 0) {
      cursor = cursor.limit(limit);
    } else if (limit === 0) {
      cursor = cursor.limit(100); // Default limit
    }

    return await cursor.toArray();
  }

  /**
   * Get all available collections in the database
   */
  async getAvailableCollections() {
    try {
      const collections = await mongoose.connection.db.listCollections().toArray();
      return collections.map(c => c.name);
    } catch (error) {
      console.error('Error fetching collections:', error);
      return [];
    }
  }

  /**
   * Get sample documents from a collection
   */
  async getSampleDocuments(collectionName, limit = 3) {
    try {
      const Collection = mongoose.connection.collection(collectionName);
      const samples = await Collection.find({}).limit(limit).toArray();
      return samples;
    } catch (error) {
      console.error(`Error fetching samples from ${collectionName}:`, error);
      return [];
    }
  }

  /**
   * Validate collection exists
   */
  async collectionExists(collectionName) {
    const collections = await this.getAvailableCollections();
    return collections.includes(collectionName);
  }

  /**
   * Get collection schema structure
   */
  async getCollectionSchema(collectionName) {
    try {
      const samples = await this.getSampleDocuments(collectionName, 5);
      
      if (samples.length === 0) {
        return { fields: [], message: 'No documents found' };
      }

      // Extract all unique keys from samples
      const fields = new Set();
      samples.forEach(doc => {
        Object.keys(doc).forEach(key => fields.add(key));
      });

      return {
        collection: collectionName,
        fields: Array.from(fields),
        sampleCount: samples.length
      };
      
    } catch (error) {
      console.error(`Error fetching schema for ${collectionName}:`, error);
      return { fields: [], error: error.message };
    }
  }

  /**
   * Format results for display
   */
  formatResults(results, maxRows = 100) {
    if (!results || results.length === 0) {
      return {
        headers: [],
        rows: [],
        total: 0
      };
    }

    // Get all unique keys from all results
    const headers = new Set();
    results.forEach(doc => {
      Object.keys(doc).forEach(key => {
        if (key !== '__v') { // Exclude version key
          headers.add(key);
        }
      });
    });

    const headersArray = Array.from(headers);

    // Convert documents to rows
    const rows = results.slice(0, maxRows).map(doc => {
      const row = {};
      headersArray.forEach(header => {
        const value = doc[header];
        
        // Format different types
        if (value === null || value === undefined) {
          row[header] = '';
        } else if (typeof value === 'object' && value._id) {
          row[header] = value.toString();
        } else if (typeof value === 'object') {
          row[header] = JSON.stringify(value);
        } else if (typeof value === 'boolean') {
          row[header] = value ? 'Yes' : 'No';
        } else {
          row[header] = value;
        }
      });
      return row;
    });

    return {
      headers: headersArray,
      rows: rows,
      total: results.length,
      displayed: rows.length
    };
  }
}

module.exports = new MongoQueryService();
