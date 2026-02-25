const mongoose = require('mongoose');

const queryTemplateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Template name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  query: {
    type: String,
    required: [true, 'Query is required'],
    trim: true
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  usageCount: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastUsed: {
    type: Date
  }
});

// Index for faster searches
queryTemplateSchema.index({ name: 1 });

// Method to increment usage count
queryTemplateSchema.methods.incrementUsage = function() {
  this.usageCount += 1;
  this.lastUsed = Date.now();
  return this.save();
};

module.exports = mongoose.model('QueryTemplate', queryTemplateSchema);
