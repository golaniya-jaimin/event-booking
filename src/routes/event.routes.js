const express = require('express');
const { authenticate } = require('../middlewares/auth.middleware');
const { allowRoles } = require('../middlewares/role.middleware');
const asyncHandler = require('../middlewares/asyncHandler');
const eventController = require('../controllers/event.controller');

const router = express.Router();

// Public listing
router.get('/', asyncHandler(eventController.listEvents));

// Protected creation (admins)
router.post('/', authenticate, allowRoles('admin'), asyncHandler(eventController.createEvent));

// Get single event
router.get('/:id', asyncHandler(eventController.getEventById));

module.exports = router;
