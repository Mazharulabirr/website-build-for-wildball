const express = require('express');
const cors = require('cors');
const path = require('path');
const rateLimit = require('express-rate-limit');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const connectDB = require('./config/db');

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const adminRoutes = require('./routes/admin');

// Connect to MongoDB
connectDB();

const app = express();

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: { success: false, message: 'Too many requests, please try again later.' }
});

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20, // stricter for auth
    message: { success: false, message: 'Too many login attempts, please try again later.' }
});

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files (parent directory)
app.use(express.static(path.join(__dirname, '..')));

// API Routes
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/products', limiter, productRoutes);
app.use('/api/orders', limiter, orderRoutes);
app.use('/api/admin', limiter, adminRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ success: true, message: 'Wildball API is running!', timestamp: new Date().toISOString() });
});

// Serve frontend for all other routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index_Version2.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ success: false, message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════╗
║     🏀 Wildball Server Running! 🏀      ║
║                                          ║
║  API:   http://localhost:${PORT}/api        ║
║  Site:  http://localhost:${PORT}            ║
║  Mode:  ${process.env.NODE_ENV || 'development'}                    ║
╚══════════════════════════════════════════╝
    `);
});

module.exports = app;
