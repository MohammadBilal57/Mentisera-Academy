const express = require('express');
const {
    getAllCourses,
    getCourse,
    getCourseBySlug,
    createCourse,
    updateCourse,
    deleteCourse,
    getMyCourses,
    getCourseStudents
} = require('../controllers/courseController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes
router.get('/', getAllCourses);
router.get('/slug/:slug', getCourseBySlug);
router.get('/:id', getCourse);

// Protected routes - Teachers and Admins only
router.use(protect);

router.get('/instructor/my-courses', restrictTo('teacher', 'admin'), getMyCourses);
router.get('/:id/students', restrictTo('teacher', 'admin'), getCourseStudents);

router.post('/', restrictTo('teacher', 'admin'), createCourse);
router.put('/:id', restrictTo('teacher', 'admin'), updateCourse);
router.delete('/:id', restrictTo('teacher', 'admin'), deleteCourse);

module.exports = router;