const express = require('express');
const { body } = require('express-validator');
const {
  createBlog,
  getBlogs,
  getBlogBySlug,
  updateBlog,
  deleteBlog,
  likeBlog,
  addComment
} = require('../controllers/blogController');
const auth = require('../middleware/auth');

const router = express.Router();

// Create blog
router.post('/', auth, [
  body('title').notEmpty().withMessage('Title is required'),
  body('content').notEmpty().withMessage('Content is required'),
  body('excerpt').notEmpty().withMessage('Excerpt is required')
], createBlog);

// Get all blogs
router.get('/', getBlogs);

// Get blog by slug
router.get('/:slug', getBlogBySlug);

// Update blog
router.put('/:id', auth, [
  body('title').optional().notEmpty().withMessage('Title cannot be empty'),
  body('content').optional().notEmpty().withMessage('Content cannot be empty'),
  body('excerpt').optional().notEmpty().withMessage('Excerpt cannot be empty')
], updateBlog);

// Delete blog
router.delete('/:id', auth, deleteBlog);

// Like/Unlike blog
router.post('/:id/like', auth, likeBlog);

// Add comment
router.post('/:id/comments', auth, [
  body('content').notEmpty().withMessage('Comment content is required')
], addComment);

module.exports = router;