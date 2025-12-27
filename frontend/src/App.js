import React, { useState } from 'react';
import './App.css';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

function App() {
    const [originalUrl, setOriginalUrl] = useState('');
    const [shortUrl, setShortUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setShortUrl('');
        setCopied(false);

        try {
            const response = await axios.post(`${API_BASE_URL}/shorten`, {
                originalUrl: originalUrl.trim()
            });

            setShortUrl(response.data.shortUrl);
            setOriginalUrl('');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to shorten URL. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(shortUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="App">
            <div className="container">
                <h1 className="title">URL Shortener</h1>
                <p className="subtitle">Transform long URLs into short, shareable links</p>

                <form onSubmit={handleSubmit} className="form">
                    <div className="input-group">
                        <input
                            type="text"
                            value={originalUrl}
                            onChange={(e) => setOriginalUrl(e.target.value)}
                            placeholder="Enter your long URL here..."
                            className="url-input"
                            required
                        />
                        <button
                            type="submit"
                            className="submit-btn"
                            disabled={loading}
                        >
                            {loading ? 'Shortening...' : 'Shorten'}
                        </button>
                    </div>
                </form>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                {shortUrl && (
                    <div className="result-container">
                        <div className="result-label">Your shortened URL:</div>
                        <div className="result-box">
                            <input
                                type="text"
                                value={shortUrl}
                                readOnly
                                className="short-url-input"
                            />
                            <button
                                onClick={handleCopy}
                                className="copy-btn"
                            >
                                {copied ? '✓ Copied!' : 'Copy'}
                            </button>
                        </div>
                        <a
                            href={shortUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="test-link"
                        >
                            Test your shortened URL →
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;

