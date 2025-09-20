const mongoose = require('mongoose');
const Event = require('../models/Event');
const Booking = require('../models/Booking');
const csvService = require('../services/csv.service');

/**
 * POST /api/bookings/:eventId/book
 * Body (optional): { seats: number }
 */
exports.createBooking = async (req, res) => {
  const { eventId } = req.params;
  const seats = Math.max(1, parseInt(req.body.seats || '1', 10));
  if (!mongoose.Types.ObjectId.isValid(eventId)) return res.status(400).json({ message: 'Invalid event id' });

  // We must ensure seat availability in a concurrency-safe way:
  // Use a findOneAndUpdate with $inc and conditional check on availableSeats
  const event = await Event.findOneAndUpdate(
    { _id: eventId, availableSeats: { $gte: seats } },
    { $inc: { availableSeats: -seats } },
    { new: true }
  );

  if (!event) {
    return res.status(400).json({ message: 'Not enough seats available or event not found' });
  }

  const booking = new Booking({
    user: req.user._id,
    event: event._id,
    seats
  });
  await booking.save();

  res.status(201).json({ bookingId: booking._id, event: event._id, seats, availableSeats: event.availableSeats });
};

exports.listBookings = async (req, res) => {
  const bookings = await Booking.find().populate('user', 'name email').populate('event', 'name date');
  res.json(bookings);
};

exports.exportBookingsCSV = async (req, res) => {
  const bookings = await Booking.find().populate('user', 'name email').populate('event', 'name date capacity');
  const csv = await csvService.bookingsToCSV(bookings);
  res.header('Content-Type', 'text/csv');
  res.attachment('bookings.csv');
  res.send(csv);
};
