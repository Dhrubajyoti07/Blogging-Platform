import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

// Async thunks
export const fetchBlogs = createAsyncThunk(
  'blog/fetchBlogs',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await api.get('/blogs', { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const fetchBlogBySlug = createAsyncThunk(
  'blog/fetchBlogBySlug',
  async (slug, { rejectWithValue }) => {
    try {
      const response = await api.get(`/blogs/${slug}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const createBlog = createAsyncThunk(
  'blog/createBlog',
  async (blogData, { rejectWithValue }) => {
    try {
      const response = await api.post('/blogs', blogData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const likeBlog = createAsyncThunk(
  'blog/likeBlog',
  async (blogId, { rejectWithValue }) => {
    try {
      const response = await api.post(`/blogs/${blogId}/like`);
      return { blogId, ...response.data };
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const addComment = createAsyncThunk(
  'blog/addComment',
  async ({ blogId, content }, { rejectWithValue }) => {
    try {
      const response = await api.post(`/blogs/${blogId}/comments`, { content });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

const blogSlice = createSlice({
  name: 'blog',
  initialState: {
    blogs: [],
    currentBlog: null,
    pagination: null,
    isLoading: false,
    error: null,
  },
  reducers: {
    clearCurrentBlog: (state) => {
      state.currentBlog = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Blogs
      .addCase(fetchBlogs.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.blogs = action.payload.blogs;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch Blog by Slug
      .addCase(fetchBlogBySlug.fulfilled, (state, action) => {
        state.currentBlog = action.payload.blog;
      })
      // Create Blog
      .addCase(createBlog.fulfilled, (state, action) => {
        state.blogs.unshift(action.payload.blog);
      })
      // Like Blog
      .addCase(likeBlog.fulfilled, (state, action) => {
        if (state.currentBlog && state.currentBlog._id === action.payload.blogId) {
          state.currentBlog.likes = action.payload.isLiked 
            ? [...state.currentBlog.likes, { user: 'current_user' }]
            : state.currentBlog.likes.slice(0, -1);
        }
      })
      // Add Comment
      .addCase(addComment.fulfilled, (state, action) => {
        if (state.currentBlog) {
          state.currentBlog.comments.push(action.payload.comment);
        }
      });
  },
});

export const { clearCurrentBlog, clearError } = blogSlice.actions;
export default blogSlice.reducer;