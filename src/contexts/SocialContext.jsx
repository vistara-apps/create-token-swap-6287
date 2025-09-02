import React, { createContext, useState, useContext, useEffect } from 'react';
import { useUserContext } from './UserContext';
import userService from '../services/userService';

// Create context
const SocialContext = createContext();

// Custom hook to use the context
export const useSocialContext = () => useContext(SocialContext);

export const SocialProvider = ({ children }) => {
  const { currentUser, isAuthenticated } = useUserContext();
  
  const [suggestedUsers, setSuggestedUsers] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Initialize with mock data for development
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      // Load social data from localStorage if available
      const storedSocial = localStorage.getItem('social-data');
      
      if (storedSocial) {
        const socialData = JSON.parse(storedSocial);
        setSuggestedUsers(socialData.suggestedUsers || []);
        setNotifications(socialData.notifications || []);
      } else {
        // Create mock data
        const mockSuggestedUsers = [
          {
            id: '101',
            username: 'janedoe',
            name: 'Jane Doe',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jane',
            bio: 'Designer and photographer',
            followers: [],
            following: []
          },
          {
            id: '102',
            username: 'johndoe',
            name: 'John Doe',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
            bio: 'Software developer',
            followers: [],
            following: []
          },
          {
            id: '103',
            username: 'sarahsmith',
            name: 'Sarah Smith',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
            bio: 'Content creator',
            followers: [],
            following: []
          }
        ];
        
        const mockNotifications = [
          {
            id: '201',
            type: 'like',
            userId: '101',
            user: {
              id: '101',
              username: 'janedoe',
              name: 'Jane Doe',
              avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jane'
            },
            postId: '1',
            createdAt: new Date(Date.now() - 3600000).toISOString(),
            read: false
          },
          {
            id: '202',
            type: 'follow',
            userId: '102',
            user: {
              id: '102',
              username: 'johndoe',
              name: 'John Doe',
              avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john'
            },
            createdAt: new Date(Date.now() - 7200000).toISOString(),
            read: true
          },
          {
            id: '203',
            type: 'comment',
            userId: '103',
            user: {
              id: '103',
              username: 'sarahsmith',
              name: 'Sarah Smith',
              avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah'
            },
            postId: '2',
            commentId: '101',
            createdAt: new Date(Date.now() - 10800000).toISOString(),
            read: false
          }
        ];
        
        setSuggestedUsers(mockSuggestedUsers);
        setNotifications(mockNotifications);
        
        localStorage.setItem('social-data', JSON.stringify({
          suggestedUsers: mockSuggestedUsers,
          notifications: mockNotifications
        }));
      }
    }
  }, []);
  
  // Save social data to localStorage when they change
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      localStorage.setItem('social-data', JSON.stringify({
        suggestedUsers,
        notifications
      }));
    }
  }, [suggestedUsers, notifications]);
  
  // Get suggested users
  const getSuggestedUsers = (limit = 5) => {
    // In development, return mock data
    if (process.env.NODE_ENV === 'development') {
      return suggestedUsers.slice(0, limit);
    }
    
    // In production, call API
    return userService.getSuggestedUsers(limit);
  };
  
  // Follow a user
  const followUser = async (userId) => {
    if (!isAuthenticated || !currentUser) {
      throw new Error('You must be logged in to follow a user');
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      // In development, update locally
      if (process.env.NODE_ENV === 'development') {
        // Update current user's following
        const updatedCurrentUser = {
          ...currentUser,
          following: [...currentUser.following, userId]
        };
        
        // Update target user's followers
        const updatedSuggestedUsers = suggestedUsers.map(user => {
          if (user.id === userId) {
            return {
              ...user,
              followers: [...user.followers, currentUser.id]
            };
          }
          return user;
        });
        
        // Update localStorage
        localStorage.setItem('social-user', JSON.stringify(updatedCurrentUser));
        
        setSuggestedUsers(updatedSuggestedUsers);
        
        // Add follow notification
        const newNotification = {
          id: Date.now().toString(),
          type: 'follow',
          userId: currentUser.id,
          user: {
            id: currentUser.id,
            username: currentUser.username,
            name: currentUser.name,
            avatar: currentUser.avatar
          },
          createdAt: new Date().toISOString(),
          read: false
        };
        
        setNotifications(prevNotifications => [newNotification, ...prevNotifications]);
        
        return true;
      }
      
      // In production, call API
      await userService.followUser(userId);
      return true;
    } catch (error) {
      console.error('Follow user error:', error);
      setError(error.message || 'Failed to follow user');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Unfollow a user
  const unfollowUser = async (userId) => {
    if (!isAuthenticated || !currentUser) {
      throw new Error('You must be logged in to unfollow a user');
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      // In development, update locally
      if (process.env.NODE_ENV === 'development') {
        // Update current user's following
        const updatedCurrentUser = {
          ...currentUser,
          following: currentUser.following.filter(id => id !== userId)
        };
        
        // Update target user's followers
        const updatedSuggestedUsers = suggestedUsers.map(user => {
          if (user.id === userId) {
            return {
              ...user,
              followers: user.followers.filter(id => id !== currentUser.id)
            };
          }
          return user;
        });
        
        // Update localStorage
        localStorage.setItem('social-user', JSON.stringify(updatedCurrentUser));
        
        setSuggestedUsers(updatedSuggestedUsers);
        
        return true;
      }
      
      // In production, call API
      await userService.unfollowUser(userId);
      return true;
    } catch (error) {
      console.error('Unfollow user error:', error);
      setError(error.message || 'Failed to unfollow user');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Get user followers
  const getUserFollowers = async (userId) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // In development, return mock data
      if (process.env.NODE_ENV === 'development') {
        const user = suggestedUsers.find(user => user.id === userId);
        
        if (user) {
          return user.followers.map(followerId => {
            const follower = suggestedUsers.find(user => user.id === followerId);
            return follower || null;
          }).filter(Boolean);
        }
        
        return [];
      }
      
      // In production, call API
      const followers = await userService.getUserFollowers(userId);
      return followers;
    } catch (error) {
      console.error('Get user followers error:', error);
      setError(error.message || 'Failed to get user followers');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Get user following
  const getUserFollowing = async (userId) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // In development, return mock data
      if (process.env.NODE_ENV === 'development') {
        const user = suggestedUsers.find(user => user.id === userId);
        
        if (user) {
          return user.following.map(followingId => {
            const following = suggestedUsers.find(user => user.id === followingId);
            return following || null;
          }).filter(Boolean);
        }
        
        return [];
      }
      
      // In production, call API
      const following = await userService.getUserFollowing(userId);
      return following;
    } catch (error) {
      console.error('Get user following error:', error);
      setError(error.message || 'Failed to get user following');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Get notifications
  const getNotifications = () => {
    return notifications;
  };
  
  // Mark notification as read
  const markNotificationAsRead = async (notificationId) => {
    if (!isAuthenticated || !currentUser) {
      throw new Error('You must be logged in to mark a notification as read');
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      // In development, update locally
      if (process.env.NODE_ENV === 'development') {
        const updatedNotifications = notifications.map(notification => {
          if (notification.id === notificationId) {
            return {
              ...notification,
              read: true
            };
          }
          return notification;
        });
        
        setNotifications(updatedNotifications);
        return true;
      }
      
      // In production, call API
      // await notificationService.markAsRead(notificationId);
      return true;
    } catch (error) {
      console.error('Mark notification as read error:', error);
      setError(error.message || 'Failed to mark notification as read');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Mark all notifications as read
  const markAllNotificationsAsRead = async () => {
    if (!isAuthenticated || !currentUser) {
      throw new Error('You must be logged in to mark all notifications as read');
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      // In development, update locally
      if (process.env.NODE_ENV === 'development') {
        const updatedNotifications = notifications.map(notification => ({
          ...notification,
          read: true
        }));
        
        setNotifications(updatedNotifications);
        return true;
      }
      
      // In production, call API
      // await notificationService.markAllAsRead();
      return true;
    } catch (error) {
      console.error('Mark all notifications as read error:', error);
      setError(error.message || 'Failed to mark all notifications as read');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Check if user is following another user
  const isFollowing = (userId) => {
    if (!isAuthenticated || !currentUser) {
      return false;
    }
    
    return currentUser.following.includes(userId);
  };
  
  // Context value
  const value = {
    suggestedUsers,
    notifications,
    isLoading,
    error,
    getSuggestedUsers,
    followUser,
    unfollowUser,
    getUserFollowers,
    getUserFollowing,
    getNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    isFollowing
  };
  
  return (
    <SocialContext.Provider value={value}>
      {children}
    </SocialContext.Provider>
  );
};

