import React, { useState } from 'react';

function ResultsDisplay({ results }) {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  if (!results || !results.success) {
    return (
      <div className="results-container">
        <div className="error-message">
          <h3>⚠️ No Results</h3>
          <p>{results?.message || 'No data to display'}</p>
          {results?.clarification && (
            <div className="clarification">
              <strong>Clarification needed:</strong>
              <p>{results.clarification}</p>
            </div>
          )}
          {results?.suggestion && (
            <div className="suggestion">
              <strong>Suggestion:</strong>
              <p>{results.suggestion}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  const { query, results: data, metadata } = results;

  // Pagination
  const totalPages = Math.ceil((data?.rows?.length || 0) / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentRows = data?.rows?.slice(startIndex, endIndex) || [];

  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(totalPages, prev + 1));
  };

  return (
    <div className="results-container">
      <div className="results-header">
        <h2>✅ Query Results</h2>
        <div className="query-info">
          <div className="info-item">
            <strong>Your Question:</strong> {query.natural}
          </div>
          <div className="info-item">
            <strong>Collection:</strong> {metadata.collection}
          </div>
          <div className="info-item">
            <strong>Total Results:</strong> {metadata.totalCount}
          </div>
          {query.explanation && (
            <div className="info-item explanation">
              <strong>Explanation:</strong> {query.explanation}
            </div>
          )}
        </div>
      </div>

      {data.rows && data.rows.length > 0 ? (
        <>
          <div className="table-container">
            <table className="results-table">
              <thead>
                <tr>
                  <th>#</th>
                  {data.headers.map((header, index) => (
                    <th key={index}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {currentRows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    <td className="row-number">{startIndex + rowIndex + 1}</td>
                    {data.headers.map((header, colIndex) => (
                      <td key={colIndex}>
                        {row[header] !== null && row[header] !== undefined 
                          ? String(row[header]) 
                          : '-'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button 
                onClick={handlePrevPage} 
                disabled={currentPage === 1}
                className="btn-secondary"
              >
                ◀ Previous
              </button>
              <span className="page-info">
                Page {currentPage} of {totalPages}
              </span>
              <button 
                onClick={handleNextPage} 
                disabled={currentPage === totalPages}
                className="btn-secondary"
              >
                Next ▶
              </button>
            </div>
          )}

          {metadata.hasMore && (
            <div className="info-banner">
              ℹ️ Showing {metadata.displayedCount} of {metadata.totalCount} results
            </div>
          )}
        </>
      ) : (
        <div className="no-results">
          <p>No data found matching your query.</p>
        </div>
      )}

      <div className="query-details">
        <details>
          <summary>🔍 View MongoDB Query</summary>
          <pre className="mongo-query">
            {JSON.stringify({
              collection: query.collection,
              operation: query.operation,
              query: query.mongoQuery
            }, null, 2)}
          </pre>
        </details>
      </div>
    </div>
  );
}

export default ResultsDisplay;
