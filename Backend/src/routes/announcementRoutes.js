const express = require('express');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

// Get announcements (all users)
router.get('/', (req, res) => {
    res.status(200).json({ status: 'success', message: 'Get announcements - implement controller' });
});

// Get announcements for a course
router.get('/course/:courseId', (req, res) => {
    res.status(200).json({ status: 'success', message: 'Get course announcements - implement controller' });
});

// Create announcement (teacher/admin)
router.post('/', restrictTo('teacher', 'admin'), (req, res) => {
    res.status(200).json({ status: 'success', message: 'Create announcement - implement controller' });
});

// Update announcement
router.put('/:id', restrictTo('teacher', 'admin'), (req, res) => {
    res.status(200).json({ status: 'success', message: 'Update announcement - implement controller' });
});

// Delete announcement
router.delete('/:id', restrictTo('teacher', 'admin'), (req, res) => {
    res.status(200).json({ status: 'success', message: 'Delete announcement - implement controller' });
});

module.exports = router;