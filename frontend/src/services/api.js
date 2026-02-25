import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    console.log(`📤 API Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    console.log(`📥 API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ API Error:', error);
    
    if (error.response) {
      // Server responded with error
      throw new Error(error.response.data.message || 'Server error occurred');
    } else if (error.request) {
      // Request made but no response
      throw new Error('Unable to connect to server. Please check if the backend is running.');
    } else {
      // Something else happened
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }
);

const api = {
  /**
   * Process natural language query
   */
  async processQuery(query, sessionId = 'default') {
    const response = await apiClient.post('/api/query/process', {
      query,
      sessionId
    });
    return response.data;
  },

  /**
   * Get available collections
   */
  async getCollections() {
    const response = await apiClient.get('/api/query/collections');
    return response.data;
  },

  /**
   * Get saved templates
   */
  async getTemplates() {
    const response = await apiClient.get('/api/query/templates');
    return response.data;
  },

  /**
   * Save a new template
   */
  async saveTemplate(name, query, description = '') {
    const response = await apiClient.post('/api/query/templates', {
      name,
      query,
      description
    });
    return response.data;
  },

  /**
   * Delete a template
   */
  async deleteTemplate(id) {
    const response = await apiClient.delete(`/api/query/templates/${id}`);
    return response.data;
  }
};

export default api;
