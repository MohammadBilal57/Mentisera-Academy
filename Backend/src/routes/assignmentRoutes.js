const express = require('express');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

// Get assignments for a course
router.get('/course/:courseId', (req, res) => {
    res.status(200).json({ status: 'success', message: 'Get course assignments - implement controller' });
});

// Create assignment (teacher/admin)
router.post('/', restrictTo('teacher', 'admin'), (req, res) => {
    res.status(200).json({ status: 'success', message: 'Create assignment - implement controller' });
});

// Submit assignment (student)
router.post('/:id/submit', restrictTo('student'), (req, res) => {
    res.status(200).json({ status: 'success', message: 'Submit assignment - implement controller' });
});

// Grade submission (teacher/admin)
router.put('/submissions/:submissionId/grade', restrictTo('teacher', 'admin'), (req, res) => {
    res.status(200).json({ status: 'success', message: 'Grade submission - implement controller' });
});

module.exports = router;