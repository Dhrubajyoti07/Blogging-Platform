const User = require('../models/User');
const Blog = require('../models/Blog');
const Comment = require('../models/Comment');

// Get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json({ users });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Deactivate or activate user
const toggleUserStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.isActive = !user.isActive;
    await user.save();

    res.json({
      message: `User ${user.isActive ? 'activated' : 'deactivated'} successfully`,
      user
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete a blog (admin privilege)
const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    // Delete associated comments
    await Comment.deleteMany({ blog: blog._id });

    // Remove blog from author's blogs
    await User.findByIdAndUpdate(blog.author, { $pull: { blogs: blog._id } });

    await Blog.findByIdAndDelete(id);

    res.json({ message: 'Blog deleted successfully by admin' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all blogs
const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate('author', 'username firstName lastName avatar')
      .sort({ createdAt: -1 });

    res.json({ blogs });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getAllUsers,
  toggleUserStatus,
  deleteBlog,
  getAllBlogs
};
