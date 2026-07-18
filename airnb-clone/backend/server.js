const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { listingData } = require('./data/listing');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data store for bookings and wishlist
const db = {
  bookings: [],
  wishlisted: false
};

// Route Handlers

// Get listing details
app.get('/api/listing', (req, res) => {
  try {
    // Add wishlist state to listing data
    const data = {
      ...listingData,
      isWishlisted: db.wishlisted
    };
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve listing data" });
  }
});

// Create a booking
app.post('/api/bookings', (req, res) => {
  try {
    const { checkIn, checkOut, guests, pricePerNight, cleaningFee, serviceFee, nights } = req.body;

    // Validate request body
    if (!checkIn || !checkOut || !guests) {
      return res.status(400).json({ error: "Missing required fields: checkIn, checkOut, and guests are required." });
    }

    const nightlyTotal = pricePerNight * nights;
    const total = nightlyTotal + cleaningFee + serviceFee;

    const newBooking = {
      id: `bk_${Math.random().toString(36).substr(2, 9)}`,
      checkIn,
      checkOut,
      guests,
      nights,
      nightlyTotal,
      cleaningFee,
      serviceFee,
      total,
      createdAt: new Date().toISOString()
    };

    db.bookings.push(newBooking);

    res.status(201).json({
      success: true,
      message: "Booking confirmed successfully!",
      booking: newBooking
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to process booking" });
  }
});

// Get wishlist state
app.get('/api/wishlist', (req, res) => {
  res.json({ wishlisted: db.wishlisted });
});

// Toggle wishlist state
app.post('/api/wishlist', (req, res) => {
  try {
    db.wishlisted = !db.wishlisted;
    res.json({ success: true, wishlisted: db.wishlisted });
  } catch (error) {
    res.status(500).json({ error: "Failed to update wishlist" });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
