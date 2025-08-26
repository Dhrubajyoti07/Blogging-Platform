const express = require('express');
const { body } = require('express-validator');
const {
  updateProfile,
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing
} = require('../controllers/userController');
const auth = require('../middleware/auth');

const router = express.Router();

// Update profile
router.put(
  '/profile',
  auth,
  [
    body('firstName').optional().notEmpty(),
    body('lastName').optional().notEmpty(),
    body('bio').optional().isLength({ max: 500 })
  ],
  updateProfile
);

// Follow user
router.post('/:id/follow', auth, followUser);

// Unfollow user
router.post('/:id/unfollow', auth, unfollowUser);

// Get followers
router.get('/:id/followers', auth, getFollowers);

// Get following
router.get('/:id/following', auth, getFollowing);

module.exports = router;
