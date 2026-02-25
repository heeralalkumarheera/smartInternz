import React, { useState } from 'react';

function QueryInput({ query, setQuery, onSubmit, loading, onSaveTemplate }) {
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const [templateDesc, setTemplateDesc] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(query);
  };

  const handleSaveTemplate = () => {
    if (!templateName.trim()) {
      alert('Please enter a template name');
      return;
    }
    onSaveTemplate(templateName, templateDesc);
    setTemplateName('');
    setTemplateDesc('');
    setShowSaveDialog(false);
  };

  const exampleQueries = [
    "Show all customers",
    "Find products with price greater than 1000",
    "Count total orders",
    "Show top 5 customers",
  ];

  const handleExampleClick = (example) => {
    setQuery(example);
  };

  return (
    <div className="query-input-container">
      <form onSubmit={handleSubmit} className="query-form">
        <div className="input-group">
          <textarea
            className="query-textarea"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask a question in plain English... (e.g., 'Show all customers from Delhi')"
            rows="3"
            disabled={loading}
          />
        </div>

        <div className="button-group">
          <button 
            type="submit" 
            className="btn-primary"
            disabled={loading || !query.trim()}
          >
            {loading ? '⏳ Processing...' : '🔍 Query'}
          </button>
          
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setQuery('')}
            disabled={loading || !query.trim()}
          >
            🗑️ Clear
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => setShowSaveDialog(true)}
            disabled={loading || !query.trim()}
          >
            💾 Save as Template
          </button>
        </div>
      </form>

      <div className="example-queries-section">
        <p className="example-label">Quick examples:</p>
        <div className="example-buttons">
          {exampleQueries.map((example, index) => (
            <button
              key={index}
              className="example-button"
              onClick={() => handleExampleClick(example)}
              disabled={loading}
            >
              {example}
            </button>
          ))}
        </div>
      </div>

      {showSaveDialog && (
        <div className="modal-overlay" onClick={() => setShowSaveDialog(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>💾 Save Query as Template</h3>
            <div className="form-group">
              <label>Template Name *</label>
              <input
                type="text"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="e.g., Monthly Sales Report"
                className="input-field"
              />
            </div>
            <div className="form-group">
              <label>Description (optional)</label>
              <textarea
                value={templateDesc}
                onChange={(e) => setTemplateDesc(e.target.value)}
                placeholder="Brief description of what this query does"
                className="input-field"
                rows="2"
              />
            </div>
            <div className="form-group">
              <label>Query</label>
              <div className="query-preview">{query}</div>
            </div>
            <div className="button-group">
              <button className="btn-primary" onClick={handleSaveTemplate}>
                Save
              </button>
              <button className="btn-secondary" onClick={() => setShowSaveDialog(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default QueryInput;
