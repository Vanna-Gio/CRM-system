const express = require('express');
const router = express.Router();
const { createUser, loginUser } = require('../models/User');

// Signup
router.post('/signup', (req, res) => {
  const { name, email, password, role } = req.body;
  createUser(name, email, password, role, (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'User created ', user });
  });
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  loginUser(email, password, (err, token) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!token) return res.status(400).json({ error: 'Invalid credentials' });
    res.json({ message: 'Login successful ', token });
  });
});

module.exports = router;
