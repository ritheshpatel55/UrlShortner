const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Url = require('../models/Url');
const shortid = require('shortid');

// Create short URL
router.post('/shorten', async (req, res) => {
    try {
        // Check MongoDB connection
        const dbState = mongoose.connection.readyState;
        console.log('MongoDB connection state:', dbState); // 0=disconnected, 1=connected, 2=connecting, 3=disconnecting

        if (dbState !== 1) {
            console.error('MongoDB not connected. State:', dbState);
            return res.status(503).json({
                error: 'Database not connected. Please check if MongoDB is running and restart the server.'
            });
        }

        const { originalUrl } = req.body;

        if (!originalUrl) {
            return res.status(400).json({ error: 'Original URL is required' });
        }

        // Ensure URL has protocol
        let formattedUrl = originalUrl.trim();
        if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
            formattedUrl = `https://${formattedUrl}`;
        }

        // Validate URL format using URL constructor
        try {
            new URL(formattedUrl);
        } catch (error) {
            return res.status(400).json({ error: 'Invalid URL format' });
        }

        // Check if URL already exists
        let url = await Url.findOne({ originalUrl: formattedUrl });

        if (url) {
            return res.json({
                originalUrl: url.originalUrl,
                shortUrl: `${req.protocol}://${req.get('host')}/${url.shortCode}`,
                shortCode: url.shortCode
            });
        }

        // Generate unique short code
        let shortCode = shortid.generate();
        let existingUrl = await Url.findOne({ shortCode });

        // Ensure uniqueness
        while (existingUrl) {
            shortCode = shortid.generate();
            existingUrl = await Url.findOne({ shortCode });
        }

        // Create new URL entry
        url = new Url({
            originalUrl: formattedUrl,
            shortCode
        });

        await url.save();

        res.json({
            originalUrl: url.originalUrl,
            shortUrl: `${req.protocol}://${req.get('host')}/${url.shortCode}`,
            shortCode: url.shortCode
        });
    } catch (error) {
        console.error('Error creating short URL:', error);
        console.error('Error details:', {
            name: error.name,
            message: error.message,
            stack: error.stack
        });

        // Provide more specific error messages
        if (error.name === 'MongoServerError' || error.name === 'MongoNetworkError' || error.message?.includes('Mongo')) {
            return res.status(503).json({
                error: 'Database connection error. Please check if MongoDB is running.'
            });
        }

        // Always return a JSON response
        const errorMessage = error.message || 'An unexpected error occurred';
        return res.status(500).json({
            error: errorMessage
        });
    }
});

// Redirect route is handled separately in server.js at root level

// Get URL stats (optional endpoint)
router.get('/stats/:shortCode', async (req, res) => {
    try {
        const { shortCode } = req.params;

        const url = await Url.findOne({ shortCode });

        if (!url) {
            return res.status(404).json({ error: 'URL not found' });
        }

        res.json({
            originalUrl: url.originalUrl,
            shortCode: url.shortCode,
            clicks: url.clicks,
            createdAt: url.createdAt
        });
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;

