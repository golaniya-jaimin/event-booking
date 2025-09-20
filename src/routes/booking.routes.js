const express = require('express');
const { authenticate } = require('../middlewares/auth.middleware');
const { allowRoles } = require('../middlewares/role.middleware');
const asyncHandler = require('../middlewares/asyncHandler');
const bookingController = require('../controllers/booking.controller');

const router = express.Router();

// Create booking for logged in user
router.post('/:eventId/book', authenticate, asyncHandler(bookingController.createBooking));

// Admin: list bookings
router.get('/', authenticate, allowRoles('admin'), asyncHandler(bookingController.listBookings));

// Admin: export CSV of bookings
router.get('/export', authenticate, allowRoles('admin'), asyncHandler(bookingController.exportBookingsCSV));

module.exports = router;
