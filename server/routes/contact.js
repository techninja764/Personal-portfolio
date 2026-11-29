const express = require('express');
const Message = require('../models/Message');
const router = express.Router();

// POST /api/contact — validate and save a visitor's message
router.post('/', async (req, res, next) => {
  try {
    const { name, email, message } = req.body;
    if (![name, email, message].every(value => typeof value === 'string' && value.trim())) {
      return res.status(400).json({ message: 'Name, email, and message are required.' });
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      return res.status(400).json({ message: 'Please provide a valid email address.' });
    }
    if (message.trim().length < 10) {
      return res.status(400).json({ message: 'Message must be at least 10 characters.' });
    }
    const saved = await Message.create({ name: name.trim(), email: email.trim(), message: message.trim() });
    res.status(201).json({ message: 'Message received successfully.', id: saved._id });
  } catch (err) { next(err); }
});

module.exports = router;
