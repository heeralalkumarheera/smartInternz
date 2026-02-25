import React from 'react';

function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p className="loading-text">Processing your query...</p>
      <p className="loading-subtext">Converting natural language to MongoDB query</p>
    </div>
  );
}

export default LoadingSpinner;
