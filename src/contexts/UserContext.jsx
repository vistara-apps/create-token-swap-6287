import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';

// Create context
const UserContext = createContext();

// Custom hook to use the context
export const useUserContext = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Initialize user from localStorage on mount
  useEffect(() => {
    const initializeUser = async () => {
      setIsLoading(true);
      try {
        // Check if user data exists in localStorage
        const userData = localStorage.getItem('social-user');
        
        if (userData) {
          const user = JSON.parse(userData);
          setCurrentUser(user);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Error initializing user:', error);
        setError('Failed to initialize user');
        // Clear potentially corrupted data
        localStorage.removeItem('social-user');
        localStorage.removeItem('auth-token');
      } finally {
        setIsLoading(false);
      }
    };
    
    initializeUser();
  }, []);
  
  // Login user
  const login = async (credentials) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const user = await authService.login(credentials);
      setCurrentUser(user);
      setIsAuthenticated(true);
      
      // Store user data in localStorage
      localStorage.setItem('social-user', JSON.stringify(user));
      
      return user;
    } catch (error) {
      console.error('Login error:', error);
      setError(error.message || 'Failed to login');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Register user
  const register = async (userData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const user = await authService.register(userData);
      setCurrentUser(user);
      setIsAuthenticated(true);
      
      // Store user data in localStorage
      localStorage.setItem('social-user', JSON.stringify(user));
      
      return user;
    } catch (error) {
      console.error('Registration error:', error);
      setError(error.message || 'Failed to register');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Logout user
  const logout = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      await authService.logout();
      setCurrentUser(null);
      setIsAuthenticated(false);
      
      // Remove user data from localStorage
      localStorage.removeItem('social-user');
      localStorage.removeItem('auth-token');
      
      return true;
    } catch (error) {
      console.error('Logout error:', error);
      setError(error.message || 'Failed to logout');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Update user profile
  const updateProfile = async (userData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const updatedUser = await authService.updateProfile(userData);
      setCurrentUser(updatedUser);
      
      // Update user data in localStorage
      localStorage.setItem('social-user', JSON.stringify(updatedUser));
      
      return updatedUser;
    } catch (error) {
      console.error('Update profile error:', error);
      setError(error.message || 'Failed to update profile');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Check if user is authenticated
  const checkAuth = () => {
    return isAuthenticated;
  };
  
  // Create mock user for development
  const createMockUser = () => {
    const mockUser = {
      id: '1',
      name: 'John Doe',
      username: 'johndoe',
      email: 'john@example.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
      bio: 'Software developer and tech enthusiast',
      followers: [],
      following: []
    };
    
    setCurrentUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('social-user', JSON.stringify(mockUser));
    localStorage.setItem('auth-token', 'mock-jwt-token');
  };
  
  // For development: create mock user if none exists
  useEffect(() => {
    if (process.env.NODE_ENV === 'development' && !isLoading && !currentUser) {
      // Uncomment to auto-create a mock user
      // createMockUser();
    }
  }, [isLoading, currentUser]);
  
  // Context value
  const value = {
    currentUser,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    updateProfile,
    checkAuth,
    createMockUser
  };
  
  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

