const { body, validationResult } = require('express-validator');

/**
 * Validate natural language query
 */
exports.validateQuery = [
  body('query')
    .trim()
    .notEmpty()
    .withMessage('Query is required')
    .isLength({ min: 3, max: 500 })
    .withMessage('Query must be between 3 and 500 characters')
    .matches(/^[a-zA-Z0-9\s,.\-?!'₹$]+$/)
    .withMessage('Query contains invalid characters'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array().map(err => ({
          field: err.param,
          message: err.msg
        }))
      });
    }
    
    next();
  }
];

/**
 * Sanitize user input to prevent injection
 */
exports.sanitizeInput = (req, res, next) => {
  if (req.body.query) {
    // Remove potentially dangerous patterns
    const dangerous = ['$where', 'function', 'eval', 'drop', 'delete', 'remove'];
    const query = req.body.query.toLowerCase();
    
    for (const keyword of dangerous) {
      if (query.includes(keyword)) {
        return res.status(400).json({
          success: false,
          message: 'Query contains potentially unsafe operations',
          suggestion: 'Please rephrase your query without destructive operations'
        });
      }
    }
  }
  
  next();
};
