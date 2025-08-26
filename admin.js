const express = require('express');
const {
  getAllUsers,
  toggleUserStatus,
  deleteBlog,
  getAllBlogs
} = require('../controllers/adminController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

const router = express.Router();

// Admin middleware applied
router.use(auth, admin);

// Get all users
router.get('/users', getAllUsers);

// Activate/deactivate user
router.patch('/users/:id/toggle', toggleUserStatus);

// Get all blogs
router.get('/blogs', getAllBlogs);

// Delete blog
router.delete('/blogs/:id', deleteBlog);

module.exports = router;
