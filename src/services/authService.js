import api, { mockApiCall } from './api';

const authService = {
  /**
   * Login user with email and password
   * @param {Object} credentials - User credentials
   * @param {string} credentials.email - User email
   * @param {string} credentials.password - User password
   * @returns {Promise} Promise with user data and token
   */
  login: async (credentials) => {
    try {
      // In development, use mock API
      if (process.env.NODE_ENV === 'development') {
        const response = await mockApiCall('login', credentials);
        
        // Store token in localStorage
        localStorage.setItem('auth-token', response.data.token);
        
        return response.data.user;
      }
      
      // In production, use real API
      const response = await api.post('/auth/login', credentials);
      
      // Store token in localStorage
      localStorage.setItem('auth-token', response.data.token);
      
      return response.data.user;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to login');
    }
  },
  
  /**
   * Register a new user
   * @param {Object} userData - User registration data
   * @returns {Promise} Promise with user data and token
   */
  register: async (userData) => {
    try {
      // In development, use mock API
      if (process.env.NODE_ENV === 'development') {
        const response = await mockApiCall('register', userData);
        
        // Store token in localStorage
        localStorage.setItem('auth-token', response.data.token);
        
        return response.data.user;
      }
      
      // In production, use real API
      const response = await api.post('/auth/register', userData);
      
      // Store token in localStorage
      localStorage.setItem('auth-token', response.data.token);
      
      return response.data.user;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to register');
    }
  },
  
  /**
   * Logout user
   * @returns {Promise} Promise indicating success
   */
  logout: async () => {
    try {
      // In development, just clear localStorage
      if (process.env.NODE_ENV === 'development') {
        localStorage.removeItem('auth-token');
        return true;
      }
      
      // In production, call logout API
      await api.post('/auth/logout');
      
      // Clear localStorage
      localStorage.removeItem('auth-token');
      
      return true;
    } catch (error) {
      // Still clear localStorage even if API call fails
      localStorage.removeItem('auth-token');
      
      throw new Error(error.response?.data?.message || 'Failed to logout');
    }
  },
  
  /**
   * Get current user profile
   * @returns {Promise} Promise with user data
   */
  getCurrentUser: async () => {
    try {
      // In development, get user from localStorage
      if (process.env.NODE_ENV === 'development') {
        const user = localStorage.getItem('social-user');
        return user ? JSON.parse(user) : null;
      }
      
      // In production, use real API
      const response = await api.get('/auth/me');
      return response.data.user;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get current user');
    }
  },
  
  /**
   * Update user profile
   * @param {Object} userData - User profile data to update
   * @returns {Promise} Promise with updated user data
   */
  updateProfile: async (userData) => {
    try {
      // In development, update user in localStorage
      if (process.env.NODE_ENV === 'development') {
        const user = localStorage.getItem('social-user');
        if (user) {
          const updatedUser = { ...JSON.parse(user), ...userData };
          localStorage.setItem('social-user', JSON.stringify(updatedUser));
          return updatedUser;
        }
        return null;
      }
      
      // In production, use real API
      const response = await api.put('/auth/profile', userData);
      return response.data.user;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update profile');
    }
  }
};

export default authService;

