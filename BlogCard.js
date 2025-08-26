import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaComment, FaEye, FaClock } from 'react-icons/fa';

const BlogCard = ({ blog }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {blog.featuredImage && (
        <img
          src={blog.featuredImage}
          alt={blog.title}
          className="w-full h-48 object-cover"
        />
      )}
      
      <div className="p-6">
        <div className="flex items-center mb-3">
          <img
            src={blog.author?.avatar || '/default-avatar.png'}
            alt={blog.author?.username}
            className="w-8 h-8 rounded-full mr-3"
          />
          <div>
            <p className="text-sm font-medium text-gray-900">
              {blog.author?.firstName} {blog.author?.lastName}
            </p>
            <p className="text-xs text-gray-500">{formatDate(blog.createdAt)}</p>
          </div>
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
          <Link to={`/blog/${blog.slug}`} className="hover:text-blue-600">
            {blog.title}
          </Link>
        </h2>

        <p className="text-gray-600 mb-4 line-clamp-3">{blog.excerpt}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {blog.categories?.map((category, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
            >
              {category}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <FaHeart className="mr-1" />
              {blog.likes?.length || 0}
            </span>
            <span className="flex items-center">
              <FaComment className="mr-1" />
              {blog.comments?.length || 0}
            </span>
            <span className="flex items-center">
              <FaEye className="mr-1" />
              {blog.views || 0}
            </span>
          </div>
          <span className="flex items-center">
            <FaClock className="mr-1" />
            {blog.readTime || 1} min read
          </span>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;