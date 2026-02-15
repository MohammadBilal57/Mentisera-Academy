const express = require('express');
const { protect, restrictTo } = require('../middleware/authMiddleware');
const publicationController = require('../controllers/publicationController');

const router = express.Router();

// Public routes
router.get('/', publicationController.getAllPublications);
router.get('/:id', publicationController.getPublication);

// Protected routes (Teacher/Admin only)
router.use(protect);
router.use(restrictTo('teacher', 'admin'));

router.post('/', publicationController.createPublication);
router.route('/:id')
    .put(publicationController.updatePublication)
    .delete(publicationController.deletePublication);

module.exports = router;
