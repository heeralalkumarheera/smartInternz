import React from 'react';

function SavedTemplates({ templates, onSelect, onDelete }) {
  if (!templates || templates.length === 0) {
    return (
      <div className="templates-container">
        <h3>📋 Saved Query Templates</h3>
        <p className="no-templates">No saved templates yet. Save your frequently used queries for quick access!</p>
      </div>
    );
  }

  return (
    <div className="templates-container">
      <h3>📋 Saved Query Templates</h3>
      <div className="templates-grid">
        {templates.map((template) => (
          <div key={template._id} className="template-card">
            <div className="template-header">
              <h4>{template.name}</h4>
              <button 
                className="btn-delete"
                onClick={() => onDelete(template._id)}
                title="Delete template"
              >
                🗑️
              </button>
            </div>
            {template.description && (
              <p className="template-description">{template.description}</p>
            )}
            <div className="template-query">{template.query}</div>
            <div className="template-footer">
              <span className="template-usage">
                Used {template.usageCount || 0} times
              </span>
              <button 
                className="btn-use"
                onClick={() => onSelect(template)}
              >
                Use Template
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SavedTemplates;
