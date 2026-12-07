const express = require('express');
const router = express.Router();
const { getBookings, getBookingAvailability, createBooking } = require('../controllers/bookingController');

router.get('/', getBookings);
router.get('/availability', getBookingAvailability);
router.post('/', createBooking);

module.exports = router;
