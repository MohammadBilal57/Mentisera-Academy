const express = require('express');
const {
    enrollCourse,
    getMyEnrollments,
    dropCourse,
    updateGrades,
    updateAttendance
} = require('../controllers/enrollmentController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

// All routes are protected
router.use(protect);

// Student routes
router.post('/enroll', restrictTo('student'), enrollCourse);
router.get('/my-courses', restrictTo('student'), getMyEnrollments);
router.delete('/drop/:courseId', restrictTo('student'), dropCourse);

// Teacher/Admin routes
router.put('/grades/:enrollmentId', restrictTo('teacher', 'admin'), updateGrades);
router.put('/attendance/:enrollmentId', restrictTo('teacher', 'admin'), updateAttendance);

module.exports = router;