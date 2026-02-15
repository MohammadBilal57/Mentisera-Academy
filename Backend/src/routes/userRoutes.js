const express = require('express');
const { protect, restrictTo } = require('../middleware/authMiddleware');
const {
    getAllUsers,
    getUser,
    updateUser,
    deleteUser,
    updateMe,
    deleteMe
} = require('../controllers/userController');

const router = express.Router();

// Protect all routes after this middleware
router.use(protect);

// Current user routes
router.patch('/updateMe', updateMe);
router.delete('/deleteMe', deleteMe);

// Admin only routes
router.use(restrictTo('admin'));

router.route('/')
    .get(getAllUsers);

router.route('/:id')
    .get(getUser)
    .patch(updateUser)
    .delete(deleteUser);

module.exports = router;