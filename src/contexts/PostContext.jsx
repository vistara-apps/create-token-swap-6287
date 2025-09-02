import React, { createContext, useState, useContext, useEffect } from 'react';
import { useUserContext } from './UserContext';
import postService from '../services/postService';

// Create context
const PostContext = createContext();

// Custom hook to use the context
export const usePostContext = () => useContext(PostContext);

export const PostProvider = ({ children }) => {
  const { currentUser, isAuthenticated } = useUserContext();
  
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Initialize with mock posts for development
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      // Load posts from localStorage if available
      const storedPosts = localStorage.getItem('social-posts');
      
      if (storedPosts) {
        setPosts(JSON.parse(storedPosts));
      } else {
        // Create mock posts
        const mockPosts = [
          {
            id: '1',
            content: 'Just launched my new website! Check it out at example.com',
            mediaUrl: null,
            userId: '1',
            author: {
              id: '1',
              name: 'John Doe',
              username: 'johndoe',
              avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john'
            },
            createdAt: new Date(Date.now() - 3600000).toISOString(),
            likes: [],
            comments: []
          },
          {
            id: '2',
            content: 'Beautiful sunset today!',
            mediaUrl: 'https://images.unsplash.com/photo-1566045638022-8e52487a7bf0?w=800&auto=format&fit=crop',
            userId: '2',
            author: {
              id: '2',
              name: 'Jane Doe',
              username: 'janedoe',
              avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jane'
            },
            createdAt: new Date(Date.now() - 7200000).toISOString(),
            likes: ['1'],
            comments: [
              {
                id: '101',
                text: 'Amazing view!',
                userId: '1',
                author: {
                  id: '1',
                  name: 'John Doe',
                  username: 'johndoe',
                  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john'
                },
                createdAt: new Date(Date.now() - 3600000).toISOString()
              }
            ]
          },
          {
            id: '3',
            content: 'Just finished reading an amazing book on artificial intelligence. Highly recommend!',
            mediaUrl: null,
            userId: '3',
            author: {
              id: '3',
              name: 'Sarah Smith',
              username: 'sarahsmith',
              avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah'
            },
            createdAt: new Date(Date.now() - 10800000).toISOString(),
            likes: ['1', '2'],
            comments: []
          }
        ];
        
        setPosts(mockPosts);
        localStorage.setItem('social-posts', JSON.stringify(mockPosts));
      }
    }
  }, []);
  
  // Save posts to localStorage when they change
  useEffect(() => {
    if (process.env.NODE_ENV === 'development' && posts.length > 0) {
      localStorage.setItem('social-posts', JSON.stringify(posts));
    }
  }, [posts]);
  
  // Get feed posts
  const getFeedPosts = () => {
    return posts;
  };
  
  // Get user posts
  const getUserPosts = (userId) => {
    return posts.filter(post => post.userId === userId);
  };
  
  // Get post by ID
  const getPostById = (postId) => {
    return posts.find(post => post.id === postId);
  };
  
  // Create a new post
  const createPost = async (postData) => {
    if (!isAuthenticated || !currentUser) {
      throw new Error('You must be logged in to create a post');
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      // In development, create a mock post
      if (process.env.NODE_ENV === 'development') {
        const newPost = {
          id: Date.now().toString(),
          content: postData.content,
          mediaUrl: postData.mediaUrl || null,
          userId: currentUser.id,
          author: {
            id: currentUser.id,
            name: currentUser.name,
            username: currentUser.username,
            avatar: currentUser.avatar
          },
          createdAt: new Date().toISOString(),
          likes: [],
          comments: []
        };
        
        setPosts(prevPosts => [newPost, ...prevPosts]);
        return newPost;
      }
      
      // In production, call API
      const newPost = await postService.createPost(postData);
      setPosts(prevPosts => [newPost, ...prevPosts]);
      return newPost;
    } catch (error) {
      console.error('Create post error:', error);
      setError(error.message || 'Failed to create post');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Update a post
  const updatePost = async (postId, postData) => {
    if (!isAuthenticated || !currentUser) {
      throw new Error('You must be logged in to update a post');
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      // In development, update the post locally
      if (process.env.NODE_ENV === 'development') {
        const updatedPosts = posts.map(post => {
          if (post.id === postId) {
            return {
              ...post,
              content: postData.content,
              mediaUrl: postData.mediaUrl || post.mediaUrl,
              updatedAt: new Date().toISOString()
            };
          }
          return post;
        });
        
        setPosts(updatedPosts);
        return updatedPosts.find(post => post.id === postId);
      }
      
      // In production, call API
      const updatedPost = await postService.updatePost(postId, postData);
      
      setPosts(prevPosts => 
        prevPosts.map(post => post.id === postId ? updatedPost : post)
      );
      
      return updatedPost;
    } catch (error) {
      console.error('Update post error:', error);
      setError(error.message || 'Failed to update post');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Delete a post
  const deletePost = async (postId) => {
    if (!isAuthenticated || !currentUser) {
      throw new Error('You must be logged in to delete a post');
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      // In development, delete the post locally
      if (process.env.NODE_ENV === 'development') {
        setPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
        return true;
      }
      
      // In production, call API
      await postService.deletePost(postId);
      
      setPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
      
      return true;
    } catch (error) {
      console.error('Delete post error:', error);
      setError(error.message || 'Failed to delete post');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Like a post
  const likePost = async (postId) => {
    if (!isAuthenticated || !currentUser) {
      throw new Error('You must be logged in to like a post');
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      // In development, toggle like locally
      if (process.env.NODE_ENV === 'development') {
        const updatedPosts = posts.map(post => {
          if (post.id === postId) {
            const isLiked = post.likes.includes(currentUser.id);
            
            if (isLiked) {
              // Unlike
              return {
                ...post,
                likes: post.likes.filter(id => id !== currentUser.id)
              };
            } else {
              // Like
              return {
                ...post,
                likes: [...post.likes, currentUser.id]
              };
            }
          }
          return post;
        });
        
        setPosts(updatedPosts);
        return updatedPosts.find(post => post.id === postId);
      }
      
      // In production, call API
      const post = posts.find(p => p.id === postId);
      const isLiked = post.likes.includes(currentUser.id);
      
      let updatedPost;
      
      if (isLiked) {
        updatedPost = await postService.unlikePost(postId);
      } else {
        updatedPost = await postService.likePost(postId);
      }
      
      setPosts(prevPosts => 
        prevPosts.map(post => post.id === postId ? updatedPost : post)
      );
      
      return updatedPost;
    } catch (error) {
      console.error('Like post error:', error);
      setError(error.message || 'Failed to like post');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Add a comment to a post
  const addComment = async (postId, commentText) => {
    if (!isAuthenticated || !currentUser) {
      throw new Error('You must be logged in to comment');
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      // In development, add comment locally
      if (process.env.NODE_ENV === 'development') {
        const newComment = {
          id: Date.now().toString(),
          text: commentText,
          userId: currentUser.id,
          author: {
            id: currentUser.id,
            name: currentUser.name,
            username: currentUser.username,
            avatar: currentUser.avatar
          },
          createdAt: new Date().toISOString()
        };
        
        const updatedPosts = posts.map(post => {
          if (post.id === postId) {
            return {
              ...post,
              comments: [...post.comments, newComment]
            };
          }
          return post;
        });
        
        setPosts(updatedPosts);
        return newComment;
      }
      
      // In production, call API
      const commentData = { text: commentText };
      const newComment = await postService.addComment(postId, commentData);
      
      setPosts(prevPosts => 
        prevPosts.map(post => {
          if (post.id === postId) {
            return {
              ...post,
              comments: [...post.comments, newComment]
            };
          }
          return post;
        })
      );
      
      return newComment;
    } catch (error) {
      console.error('Add comment error:', error);
      setError(error.message || 'Failed to add comment');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Delete a comment
  const deleteComment = async (postId, commentId) => {
    if (!isAuthenticated || !currentUser) {
      throw new Error('You must be logged in to delete a comment');
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      // In development, delete comment locally
      if (process.env.NODE_ENV === 'development') {
        const updatedPosts = posts.map(post => {
          if (post.id === postId) {
            return {
              ...post,
              comments: post.comments.filter(comment => comment.id !== commentId)
            };
          }
          return post;
        });
        
        setPosts(updatedPosts);
        return true;
      }
      
      // In production, call API
      await postService.deleteComment(postId, commentId);
      
      setPosts(prevPosts => 
        prevPosts.map(post => {
          if (post.id === postId) {
            return {
              ...post,
              comments: post.comments.filter(comment => comment.id !== commentId)
            };
          }
          return post;
        })
      );
      
      return true;
    } catch (error) {
      console.error('Delete comment error:', error);
      setError(error.message || 'Failed to delete comment');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Context value
  const value = {
    posts,
    isLoading,
    error,
    getFeedPosts,
    getUserPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
    likePost,
    addComment,
    deleteComment
  };
  
  return (
    <PostContext.Provider value={value}>
      {children}
    </PostContext.Provider>
  );
};

