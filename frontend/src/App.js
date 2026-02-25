import React, { useState, useEffect } from 'react';
import './styles/App.css';
import QueryInput from './components/QueryInput';
import ResultsDisplay from './components/ResultsDisplay';
import SavedTemplates from './components/SavedTemplates';
import LoadingSpinner from './components/LoadingSpinner';
import api from './services/api';

function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [collections, setCollections] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [showTemplates, setShowTemplates] = useState(false);

  // Load collections and templates on mount
  useEffect(() => {
    loadCollections();
    loadTemplates();
  }, []);

  const loadCollections = async () => {
    try {
      const data = await api.getCollections();
      setCollections(data.collections || []);
    } catch (err) {
      console.error('Failed to load collections:', err);
    }
  };

  const loadTemplates = async () => {
    try {
      const data = await api.getTemplates();
      setTemplates(data.templates || []);
    } catch (err) {
      console.error('Failed to load templates:', err);
    }
  };

  const handleQuerySubmit = async (queryText) => {
    if (!queryText.trim()) {
      setError('Please enter a query');
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const data = await api.processQuery(queryText);
      setResults(data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to process query');
      setResults(null);
    } finally {
      setLoading(false);
    }
  };

  const handleTemplateSelect = (template) => {
    setQuery(template.query);
    setShowTemplates(false);
  };

  const handleSaveTemplate = async (name, description) => {
    try {
      await api.saveTemplate(name, query, description);
      await loadTemplates();
      alert('Template saved successfully!');
    } catch (err) {
      alert('Failed to save template: ' + err.message);
    }
  };

  const handleDeleteTemplate = async (id) => {
    if (window.confirm('Are you sure you want to delete this template?')) {
      try {
        await api.deleteTemplate(id);
        await loadTemplates();
      } catch (err) {
        alert('Failed to delete template: ' + err.message);
      }
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🗄️ Natural Language Database Interface</h1>
          <p className="subtitle">Query MongoDB using plain English</p>
        </div>
        <div className="header-actions">
          <button 
            className="btn-secondary"
            onClick={() => setShowTemplates(!showTemplates)}
          >
            {showTemplates ? '❌ Close' : '📋 Templates'}
          </button>
        </div>
      </header>

      <main className="app-main">
        {showTemplates && (
          <SavedTemplates
            templates={templates}
            onSelect={handleTemplateSelect}
            onDelete={handleDeleteTemplate}
          />
        )}

        <div className="query-section">
          <QueryInput
            query={query}
            setQuery={setQuery}
            onSubmit={handleQuerySubmit}
            loading={loading}
            onSaveTemplate={handleSaveTemplate}
          />

          {collections.length > 0 && (
            <div className="collections-info">
              <strong>Available Collections:</strong> {collections.map(c => c.name).join(', ')}
            </div>
          )}

          {collections.length === 0 && (
            <div className="warning-banner">
              ⚠️ No collections found in database. Please add some data to MongoDB first.
            </div>
          )}
        </div>

        {loading && <LoadingSpinner />}

        {error && (
          <div className="error-container">
            <div className="error-message">
              <h3>❌ Error</h3>
              <p>{error}</p>
            </div>
          </div>
        )}

        {results && !loading && (
          <ResultsDisplay results={results} />
        )}

        {!results && !loading && !error && (
          <div className="welcome-section">
            <h2>🚀 Get Started</h2>
            <p>Try asking questions like:</p>
            <ul className="example-queries">
              <li>"Show all customers from Delhi"</li>
              <li>"Find total sales in January"</li>
              <li>"List all products with price greater than 1000"</li>
              <li>"Show me the top 5 customers by purchase amount"</li>
              <li>"Find all orders placed last week"</li>
            </ul>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Built with ❤️ by Team TheSprit by Heeralal | MERN Stack Project</p>
      </footer>
    </div>
  );
}

export default App;
