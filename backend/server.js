const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const urlRoutes = require('./routes/urlRoutes');
const Url = require('./models/Url');

const app = express();

/* =========================
   Middleware
========================= */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* =========================
   MongoDB Connection
========================= */
const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/urlshortener';

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error.message);
    console.error('⚠️  Database operations will fail');
  });

/* =========================
   Routes
========================= */
app.use('/api', urlRoutes);

app.get('/health', (req, res) => {
  const dbStatus =
    mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';

  res.json({
    status: 'OK',
    message: 'URL Shortener API is running',
    database: dbStatus,
  });
});

app.get('/', (req, res) => {
  res.json({ message: 'URL Shortener API' });
});

/* =========================
   Redirect Route
========================= */
app.get('/:shortCode', async (req, res) => {
  try {
    const { shortCode } = req.params;

    if (['health', 'api'].includes(shortCode)) {
      return res.status(404).json({ error: 'URL not found' });
    }

    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    url.clicks += 1;
    await url.save();

    return res.redirect(url.originalUrl);
  } catch (error) {
    console.error('Redirect error:', error);
    return res.status(500).json({ error: 'Server error' });
  }
});

/* =========================
   Server Start (FORCED PORT)
========================= */
const PORT = 5001; // ⛔ DO NOT USE 5000 ON macOS

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
