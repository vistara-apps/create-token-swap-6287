import api, { mockApiCall } from './api';

const postService = {
  /**
   * Get feed posts
   * @param {Object} params - Query parameters
   * @param {number} params.page - Page number
   * @param {number} params.limit - Number of posts per page
   * @returns {Promise} Promise with posts data
   */
  getFeedPosts: async (params = { page: 1, limit: 10 }) => {
    try {
      // In development, use mock API
      if (process.env.NODE_ENV === 'development') {
        const response = await mockApiCall('getPosts');
        return response.data.posts;
      }
      
      // In production, use real API
      const response = await api.get('/posts/feed', { params });
      return response.data.posts;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get feed posts');
    }
  },
  
  /**
   * Get user posts
   * @param {string} userId - User ID
   * @param {Object} params - Query parameters
   * @param {number} params.page - Page number
   * @param {number} params.limit - Number of posts per page
   * @returns {Promise} Promise with posts data
   */
  getUserPosts: async (userId, params = { page: 1, limit: 10 }) => {
    try {
      // In development, use mock API
      if (process.env.NODE_ENV === 'development') {
        const response = await mockApiCall('getPosts');
        return response.data.posts.filter(post => post.userId === userId);
      }
      
      // In production, use real API
      const response = await api.get(`/posts/user/${userId}`, { params });
      return response.data.posts;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get user posts');
    }
  },
  
  /**
   * Get post by ID
   * @param {string} postId - Post ID
   * @returns {Promise} Promise with post data
   */
  getPostById: async (postId) => {
    try {
      // In production, use real API
      const response = await api.get(`/posts/${postId}`);
      return response.data.post;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get post');
    }
  },
  
  /**
   * Create a new post
   * @param {Object} postData - Post data
   * @returns {Promise} Promise with created post data
   */
  createPost: async (postData) => {
    try {
      // In production, use real API
      const response = await api.post('/posts', postData);
      return response.data.post;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create post');
    }
  },
  
  /**
   * Update a post
   * @param {string} postId - Post ID
   * @param {Object} postData - Post data to update
   * @returns {Promise} Promise with updated post data
   */
  updatePost: async (postId, postData) => {
    try {
      // In production, use real API
      const response = await api.put(`/posts/${postId}`, postData);
      return response.data.post;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update post');
    }
  },
  
  /**
   * Delete a post
   * @param {string} postId - Post ID
   * @returns {Promise} Promise indicating success
   */
  deletePost: async (postId) => {
    try {
      // In production, use real API
      await api.delete(`/posts/${postId}`);
      return true;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to delete post');
    }
  },
  
  /**
   * Like a post
   * @param {string} postId - Post ID
   * @returns {Promise} Promise with updated post data
   */
  likePost: async (postId) => {
    try {
      // In production, use real API
      const response = await api.post(`/posts/${postId}/like`);
      return response.data.post;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to like post');
    }
  },
  
  /**
   * Unlike a post
   * @param {string} postId - Post ID
   * @returns {Promise} Promise with updated post data
   */
  unlikePost: async (postId) => {
    try {
      // In production, use real API
      const response = await api.delete(`/posts/${postId}/like`);
      return response.data.post;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to unlike post');
    }
  },
  
  /**
   * Add a comment to a post
   * @param {string} postId - Post ID
   * @param {Object} commentData - Comment data
   * @returns {Promise} Promise with created comment data
   */
  addComment: async (postId, commentData) => {
    try {
      // In production, use real API
      const response = await api.post(`/posts/${postId}/comments`, commentData);
      return response.data.comment;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to add comment');
    }
  },
  
  /**
   * Delete a comment
   * @param {string} postId - Post ID
   * @param {string} commentId - Comment ID
   * @returns {Promise} Promise indicating success
   */
  deleteComment: async (postId, commentId) => {
    try {
      // In production, use real API
      await api.delete(`/posts/${postId}/comments/${commentId}`);
      return true;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to delete comment');
    }
  }
};

export default postService;

