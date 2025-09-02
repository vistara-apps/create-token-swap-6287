import React, { useState, useEffect } from 'react';
import { useUserContext } from '../../contexts/UserContext';
import { usePostContext } from '../../contexts/PostContext';
import CreatePost from '../Post/CreatePost';
import PostCard from '../Post/PostCard';
import FeedFilters from './FeedFilters';
import TrendingSection from './TrendingSection';
import SuggestedUsers from './SuggestedUsers';

const MainFeed = () => {
  const { isAuthenticated } = useUserContext();
  const { getFeedPosts, isLoading: postsLoading } = usePostContext();
  
  const [posts, setPosts] = useState([]);
  const [activeFilter, setActiveFilter] = useState('latest');
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const fetchPosts = () => {
      setIsLoading(true);
      try {
        const feedPosts = getFeedPosts();
        
        // Apply filters
        let filteredPosts = [...feedPosts];
        
        if (activeFilter === 'latest') {
          filteredPosts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        } else if (activeFilter === 'popular') {
          filteredPosts.sort((a, b) => b.likes.length - a.likes.length);
        } else if (activeFilter === 'media') {
          filteredPosts = filteredPosts.filter(post => post.mediaUrl);
        }
        
        setPosts(filteredPosts);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchPosts();
  }, [getFeedPosts, activeFilter, postsLoading]);
  
  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };
  
  const handlePostCreated = (newPost) => {
    // The post is already added to the context, but we'll refresh the feed
    const feedPosts = getFeedPosts();
    setPosts(feedPosts);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {isAuthenticated && (
        <div className="mb-6">
          <CreatePost onPostCreated={handlePostCreated} />
        </div>
      )}
      
      <div className="mb-6">
        <FeedFilters activeFilter={activeFilter} onFilterChange={handleFilterChange} />
      </div>
      
      <div className="flex space-x-6">
        <div className="flex-1">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : posts.length > 0 ? (
            <div className="space-y-4">
              {posts.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="glass-effect rounded-xl p-6 text-center">
              <h2 className="text-xl font-bold text-white mb-2">No Posts Yet</h2>
              <p className="text-gray-400">
                {isAuthenticated
                  ? "Start by creating your first post or following other users!"
                  : "Sign up and start connecting with others!"}
              </p>
            </div>
          )}
        </div>
        
        <div className="hidden md:block w-80 space-y-6">
          <TrendingSection />
          <SuggestedUsers />
        </div>
      </div>
    </div>
  );
};

export default MainFeed;

