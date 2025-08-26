import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBlogBySlug, likeBlog, addComment } from '../redux/slices/blogSlice';
import { FaHeart, FaComment, FaEye, FaClock, FaRegHeart } from 'react-icons/fa';
import toast from 'react-hot-toast';

const BlogDetail = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const { currentBlog } = useSelector((state) => state.blog);
  const { user } = useSelector((state) => state.auth);
  
  const [comment, setComment] = useState('');
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    dispatch(fetchBlogBySlug(slug));
  }, [dispatch, slug]);

  useEffect(() => {
    if (currentBlog && user) {
      const liked = currentBlog.likes.some(like => like.user === user.id);
      setIsLiked(liked);
    }
  }, [currentBlog, user]);

  const handleLike = async () => {
    if (!user) {
      toast.error('Please login to like this blog');
      return;
    }

    try {
      await dispatch(likeBlog(currentBlog._id)).unwrap();
      setIsLiked(!isLiked);
    } catch (error) {
      toast.error('Failed to like blog');
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('Please login to comment');
      return;
    }

    if (!comment.trim()) {
      toast.error('Please enter a comment');
      return;
    }

    try {
      await dispatch(addComment({ blogId: currentBlog._id, content: comment })).unwrap();
      setComment('');
      toast.success('Comment added successfully');
    } catch (error) {
      toast.error('Failed to add comment');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (!currentBlog) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
      {currentBlog.featuredImage && (
        <img
          src={currentBlog.featuredImage}
          alt={currentBlog.title}
          className="w-full h-96 object-cover"
        />
      )}

      <div className="p-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {currentBlog.title}
          </h1>

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <img
                src={currentBlog.author?.avatar || '/default-avatar.png'}
                alt={currentBlog.author?.username}
                className="w-12 h-12 rounded-full mr-4"
              />
              <div>
                <p className="font-medium text-gray-900">
                  {currentBlog.author?.firstName} {currentBlog.author?.lastName}
                </p>
                <p className="text-sm text-gray-500">
                  {formatDate(currentBlog.createdAt)}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-6 text-gray-500">
              <span className="flex items-center">
                <FaEye className="mr-1" />
                {currentBlog.views}
              </span>
              <span className="flex items-center">
                <FaClock className="mr-1" />
                {currentBlog.readTime} min read
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {currentBlog.categories?.map((category, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
              >
                {category}
              </span>
            ))}
          </div>
        </header>

        <div className="prose max-w-none mb-8">
          <div dangerouslySetInnerHTML={{ __html: currentBlog.content }} />
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {currentBlog.tags?.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-sm rounded"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="border-t border-b border-gray-200 py-6 mb-8">
          <div className="flex items-center justify-between">
            <button
              onClick={handleLike}
              className={`flex items-center px-4 py-2 rounded-md transition-colors ${
                isLiked
                  ? 'text-red-600 bg-red-50 hover:bg-red-100'
                  : 'text-gray-600 bg-gray-50 hover:bg-gray-100'
              }`}
            >
              {isLiked ? <FaHeart className="mr-2" /> : <FaRegHeart className="mr-2" />}
              {currentBlog.likes?.length || 0} Likes
            </button>

            <span className="flex items-center text-gray-600">
              <FaComment className="mr-2" />
              {currentBlog.comments?.length || 0} Comments
            </span>
          </div>
        </div>

        <section className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Comments</h3>

          {user && (
            <form onSubmit={handleCommentSubmit} className="mb-8">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write a comment..."
                rows="4"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Post Comment
              </button>
            </form>
          )}

          <div className="space-y-6">
            {currentBlog.comments?.map((comment) => (
              <div key={comment._id} className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-center mb-3">
                  <img
                    src={comment.author?.avatar || '/default-avatar.png'}
                    alt={comment.author?.username}
                    className="w-8 h-8 rounded-full mr-3"
                  />
                  <div>
                    <p className="font-medium text-gray-900">
                      {comment.author?.firstName} {comment.author?.lastName}
                    </p>
                    <p className="text-sm text-gray-500">
                      {formatDate(comment.createdAt)}
                    </p>
                  </div>
                </div>
                <p className="text-gray-700">{comment.content}</p>
              </div>
            ))}

            {(!currentBlog.comments || currentBlog.comments.length === 0) && (
              <p className="text-gray-500 text-center py-8">
                No comments yet. Be the first to comment!
              </p>
            )}
          </div>
        </section>
      </div>
    </article>
  );
};

export default BlogDetail;