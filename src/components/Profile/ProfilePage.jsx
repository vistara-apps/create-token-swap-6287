import React, { useState, useEffect } from 'react';
import { useUserContext } from '../../contexts/UserContext';
import { usePostContext } from '../../contexts/PostContext';
import ProfileHeader from './ProfileHeader';
import ProfileStats from './ProfileStats';
import PostCard from '../Post/PostCard';

const ProfilePage = ({ username }) => {
  const { currentUser } = useUserContext();
  const { getUserPosts } = usePostContext();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('posts');

  useEffect(() => {
    const fetchUserData = async () => {
      setIsLoading(true);
      try {
        // In a real app, this would fetch user data from an API
        // For now, we'll simulate it with the current user
        if (currentUser && currentUser.username === username) {
          setUser(currentUser);
          const userPosts = getUserPosts(currentUser.id);
          setPosts(userPosts);
        } else {
          // Mock user data for demo
          const mockUser = {
            id: '2',
            username,
            name: username.charAt(0).toUpperCase() + username.slice(1),
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
            bio: `This is ${username}'s profile`,
            followers: [],
            following: []
          };
          setUser(mockUser);
          setPosts([]);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (username) {
      fetchUserData();
    }
  }, [username, currentUser, getUserPosts]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-white mb-2">User Not Found</h2>
        <p className="text-gray-400">The user you're looking for doesn't exist or has been removed.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <ProfileHeader user={user} />
      <ProfileStats user={user} />
      
      {/* Tabs */}
      <div className="flex mb-6 glass-effect rounded-lg p-1 mt-6">
        <button
          onClick={() => setActiveTab('posts')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'posts'
              ? 'bg-white text-gray-900'
              : 'text-gray-300 hover:text-white'
          }`}
        >
          Posts
        </button>
        <button
          onClick={() => setActiveTab('media')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'media'
              ? 'bg-white text-gray-900'
              : 'text-gray-300 hover:text-white'
          }`}
        >
          Media
        </button>
        <button
          onClick={() => setActiveTab('likes')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'likes'
              ? 'bg-white text-gray-900'
              : 'text-gray-300 hover:text-white'
          }`}
        >
          Likes
        </button>
      </div>
      
      {/* Content based on active tab */}
      {activeTab === 'posts' && (
        <div className="space-y-4">
          {posts.length > 0 ? (
            posts.map(post => (
              <PostCard key={post.id} post={post} />
            ))
          ) : (
            <div className="glass-effect rounded-lg p-6 text-center">
              <p className="text-gray-400">No posts yet</p>
              {currentUser && currentUser.id === user.id && (
                <p className="text-gray-500 mt-2">
                  Share your first post with the world!
                </p>
              )}
            </div>
          )}
        </div>
      )}
      
      {activeTab === 'media' && (
        <div className="glass-effect rounded-lg p-6 text-center">
          <p className="text-gray-400">Media posts will appear here</p>
        </div>
      )}
      
      {activeTab === 'likes' && (
        <div className="glass-effect rounded-lg p-6 text-center">
          <p className="text-gray-400">Liked posts will appear here</p>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;

