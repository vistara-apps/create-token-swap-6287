import api from './api';

const userService = {
  /**
   * Get user by username
   * @param {string} username - Username
   * @returns {Promise} Promise with user data
   */
  getUserByUsername: async (username) => {
    try {
      const response = await api.get(`/users/username/${username}`);
      return response.data.user;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get user');
    }
  },
  
  /**
   * Get user by ID
   * @param {string} userId - User ID
   * @returns {Promise} Promise with user data
   */
  getUserById: async (userId) => {
    try {
      const response = await api.get(`/users/${userId}`);
      return response.data.user;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get user');
    }
  },
  
  /**
   * Get suggested users
   * @param {number} limit - Number of users to return
   * @returns {Promise} Promise with users data
   */
  getSuggestedUsers: async (limit = 5) => {
    try {
      const response = await api.get('/users/suggested', { params: { limit } });
      return response.data.users;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get suggested users');
    }
  },
  
  /**
   * Follow a user
   * @param {string} userId - User ID to follow
   * @returns {Promise} Promise indicating success
   */
  followUser: async (userId) => {
    try {
      await api.post(`/users/${userId}/follow`);
      return true;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to follow user');
    }
  },
  
  /**
   * Unfollow a user
   * @param {string} userId - User ID to unfollow
   * @returns {Promise} Promise indicating success
   */
  unfollowUser: async (userId) => {
    try {
      await api.delete(`/users/${userId}/follow`);
      return true;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to unfollow user');
    }
  },
  
  /**
   * Get user followers
   * @param {string} userId - User ID
   * @param {Object} params - Query parameters
   * @param {number} params.page - Page number
   * @param {number} params.limit - Number of followers per page
   * @returns {Promise} Promise with followers data
   */
  getUserFollowers: async (userId, params = { page: 1, limit: 10 }) => {
    try {
      const response = await api.get(`/users/${userId}/followers`, { params });
      return response.data.followers;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get user followers');
    }
  },
  
  /**
   * Get user following
   * @param {string} userId - User ID
   * @param {Object} params - Query parameters
   * @param {number} params.page - Page number
   * @param {number} params.limit - Number of following per page
   * @returns {Promise} Promise with following data
   */
  getUserFollowing: async (userId, params = { page: 1, limit: 10 }) => {
    try {
      const response = await api.get(`/users/${userId}/following`, { params });
      return response.data.following;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get user following');
    }
  },
  
  /**
   * Search users
   * @param {string} query - Search query
   * @param {Object} params - Query parameters
   * @param {number} params.page - Page number
   * @param {number} params.limit - Number of users per page
   * @returns {Promise} Promise with users data
   */
  searchUsers: async (query, params = { page: 1, limit: 10 }) => {
    try {
      const response = await api.get('/users/search', { 
        params: { 
          q: query,
          ...params
        } 
      });
      return response.data.users;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to search users');
    }
  }
};

export default userService;

