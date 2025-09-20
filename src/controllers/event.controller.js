const Event = require('../models/Event');

/**
 * POST /api/events
 * Protected: admin
 * Body: { name, date, capacity }
 */
exports.createEvent = async (req, res) => {
  const { name, date, capacity } = req.body;
  if (!name || !date || !capacity) {
    return res.status(400).json({ message: 'name, date, capacity are required' });
  }
  const event = new Event({ name, date: new Date(date), capacity, availableSeats: capacity });
  await event.save();
  res.status(201).json(event);
};

/**
 * GET /api/events?start=yyyy-mm-dd&end=yyyy-mm-dd
 */
exports.listEvents = async (req, res) => {
  const { start, end } = req.query;
  const q = {};
  if (start || end) {
    q.date = {};
    if (start) q.date.$gte = new Date(start);
    if (end) q.date.$lte = new Date(end);
  }
  const events = await Event.find(q).sort({ date: 1 });
  res.json(events);
};

exports.getEventById = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  res.json(event);
};
