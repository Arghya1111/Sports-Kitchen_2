const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const debug = require('debug')('api:auth');
const { check, validationResult } = require('express-validator');
const User = require('../models/User');

// @route   POST api/auth/register
// @desc    Register a user
// @access  Public
router.post(
  '/register',
  [
    check('name', 'Name is required').not().isEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('phone', 'Phone number is required').not().isEmpty(),
    check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { name, email, phone, password } = req.body;

    try {
      let user = await User.findOne({ email });
      debug('Checking if user exists: %s', email);
      if (user) {
        debug('User %s already exists', email);
        return res.status(400).json({ error: 'User already exists' });
      }

      debug('Creating new user for %s', email);
      user = new User({ name, email, phone, password });

      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);

      await user.save();

      debug('User %s registered successfully', email);
      // The frontend expects a success message on registration
      res.json({ message: 'Registration successful! Please sign in.' });
    } catch (err) {
      debug('Server error during registration: %o', err);
      res.status(500).json({ error: 'Server error' });
    }
  }
);

// @route   POST api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post(
  '/login',
  [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { email, password } = req.body;

    try {
      debug('Login attempt for email: %s', email);
      let user = await User.findOne({ email });
      if (!user) {
        debug('Login failed: user not found for email %s', email);
        return res.status(400).json({ error: 'Invalid credentials' });
      }
      debug('User found: %s', user.id);

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        debug('Login failed: password does not match for user %s', user.id);
        return res.status(400).json({ error: 'Invalid credentials' });
      }
      debug('Password match for user: %s', user.id);

      const payload = {
        user: {
          id: user.id,
        },
      };

      jwt.sign(
        payload,
        process.env.JWT_SECRET,
        { expiresIn: 360000 }, // Expires in 100 hours
        (err, token) => {
          if (err) throw err;
          debug('JWT generated successfully for user: %s', user.id);
          // The frontend expects a user object, and sending a token is best practice
          res.json({
            token,
            user: {
              id: user.id,
              name: user.name,
              email: user.email,
            },
          });
        }
      );
    } catch (err) {
      debug('Server error during login: %o', err);
      res.status(500).json({ error: 'Server error' });
    }
  }
);

module.exports = router;