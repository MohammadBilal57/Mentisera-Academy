const express = require('express');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

// Get resources for a course
router.get('/course/:courseId', (req, res) => {
    res.status(200).json({ status: 'success', message: 'Get course resources - implement controller' });
});

// Upload resource (teacher/admin only)
router.post('/', restrictTo('teacher', 'admin'), (req, res) => {
    res.status(200).json({ status: 'success', message: 'Upload resource - implement controller' });
});

// Delete resource
router.delete('/:id', restrictTo('teacher', 'admin'), (req, res) => {
    res.status(200).json({ status: 'success', message: 'Delete resource - implement controller' });
});

module.exports = router;