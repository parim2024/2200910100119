import React, { useState } from 'react';
import axios from 'axios';
import './UrlForm.css'; 

const UrlForm = ({ setShortUrl }) => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setShortUrl('');

    try {
      const res = await axios.post('http://localhost:3000/shorten', {
        originalUrl,
      });
      setShortUrl(res.data.shortUrl);
    } catch (err) {
      setError('Failed to shorten the URL. Try again.');
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="url-form">
      <label htmlFor="url" className="url-label">
        Enter URL:
      </label>
      <input
        type="url"
        id="url"
        required
        value={originalUrl}
        onChange={(e) => setOriginalUrl(e.target.value)}
        placeholder="https://url.com"
        className="url-input"
      />
      <button type="submit" className="url-button">
        Shorten
      </button>
      {error && <p className="url-error">{error}</p>}
    </form>
  );
};

export default UrlForm;
