const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const bookingRoutes = require('./routes/bookingRoutes');
const { connectDB, getDbType } = require('./db/config');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/bookings', bookingRoutes);

// Health Check Endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', db: getDbType() });
});

// Root Endpoint
app.get('/', (req, res) => {
    res.send('Ticket Booking API is running...');
});

// Connect to DB first, then start server
const startServer = async () => {
    await connectDB();
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server running on http://0.0.0.0:${PORT}`);
    });
};

startServer();
