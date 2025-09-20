const express = require('express');
const rateLimit = require('express-rate-limit');
const { register, login } = require('../controllers/auth.controller');

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000'),
  max: parseInt(process.env.RATE_LIMIT_MAX || '5'),
  message: 'Too many login attempts, please try again later'
});

router.post('/register', register);
router.post('/login', loginLimiter, login);

module.exports = router;
