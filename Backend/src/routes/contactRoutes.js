const express = require('express');
const { submitContactForm, getAllMessages } = require('../controllers/contactController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

// Public route for form submission
router.post('/submit', submitContactForm);

// Protected route for admins to view messages
router.get('/', protect, restrictTo('admin'), getAllMessages);

module.exports = router;
