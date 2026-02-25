const express = require('express');
const router = express.Router();
const {
  processNaturalLanguageQuery,
  getCollections,
  getSavedTemplates,
  saveQueryTemplate,
  deleteQueryTemplate
} = require('../controllers/queryController');
const { validateQuery } = require('../middleware/validation');

// Main query endpoint
router.post('/process', validateQuery, processNaturalLanguageQuery);

// Get available collections
router.get('/collections', getCollections);

// Saved templates endpoints
router.get('/templates', getSavedTemplates);
router.post('/templates', saveQueryTemplate);
router.delete('/templates/:id', deleteQueryTemplate);

module.exports = router;
