const User = require('../models/User');
const Blog = require('../models/Blog');
const { validationResult } = require('express-validator');

// Update user profile
const updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, bio, avatar } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { firstName, lastName, bio, avatar },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ message: 'Profile updated successfully', user: updatedUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Follow a user
const followUser = async (req, res) => {
  try {
    const { id } = req.params; // user to follow
    if (req.user._id.toString() === id) {
      return res.status(400).json({ message: 'You cannot follow yourself' });
    }

    const userToFollow = await User.findById(id);
    if (!userToFollow) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (req.user.following.includes(id)) {
      return res.status(400).json({ message: 'Already following this user' });
    }

    // Add to following/followers
    req.user.following.push(id);
    userToFollow.followers.push(req.user._id);

    await req.user.save();
    await userToFollow.save();

    res.json({ message: `You are now following ${userToFollow.username}` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Unfollow a user
const unfollowUser = async (req, res) => {
  try {
    const { id } = req.params;

    const userToUnfollow = await User.findById(id);
    if (!userToUnfollow) {
      return res.status(404).json({ message: 'User not found' });
    }

    req.user.following = req.user.following.filter(
      userId => userId.toString() !== id
    );

    userToUnfollow.followers = userToUnfollow.followers.filter(
      userId => userId.toString() !== req.user._id.toString()
    );

    await req.user.save();
    await userToUnfollow.save();

    res.json({ message: `You have unfollowed ${userToUnfollow.username}` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get followers of a user
const getFollowers = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate(
      'followers',
      'username firstName lastName avatar'
    );

    res.json({ followers: user.followers });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get following of a user
const getFollowing = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate(
      'following',
      'username firstName lastName avatar'
    );

    res.json({ following: user.following });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  updateProfile,
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing
};
