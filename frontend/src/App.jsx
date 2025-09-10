import React, { useState } from 'react';
import UrlForm from './components/UrlForm';
import './App.css';

const App = () => {
  const [shortUrl, setShortUrl] = useState('');

  return (
    <div className="app-container">
      <h1 className="app-title">URL Shortener</h1>
      <UrlForm setShortUrl={setShortUrl} />
      {shortUrl && (
        <div className="short-url-box">
          <p className="short-url-label">Short URL:</p>
          <a
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="short-url-link"
          >
            {shortUrl}
          </a>
        </div>
      )}
    </div>
  );
};

export default App;
