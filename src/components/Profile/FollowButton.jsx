import React, { useState, useEffect } from 'react';
import { useUserContext } from '../../contexts/UserContext';
import { useSocialContext } from '../../contexts/SocialContext';
import { UserPlus, UserMinus } from 'lucide-react';

const FollowButton = ({ userId }) => {
  const { currentUser, isAuthenticated } = useUserContext();
  const { followUser, unfollowUser } = useSocialContext();
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (currentUser && currentUser.following) {
      setIsFollowing(currentUser.following.includes(userId));
    }
  }, [currentUser, userId]);

  const handleFollowToggle = async () => {
    if (!isAuthenticated) {
      // Redirect to login or show login modal
      return;
    }
    
    setIsLoading(true);
    
    try {
      if (isFollowing) {
        await unfollowUser(userId);
      } else {
        await followUser(userId);
      }
      
      setIsFollowing(!isFollowing);
    } catch (error) {
      console.error('Error toggling follow:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated || (currentUser && currentUser.id === userId)) {
    return null;
  }

  return (
    <button
      onClick={handleFollowToggle}
      disabled={isLoading}
      className={`px-4 py-2 rounded-full flex items-center space-x-2 transition-colors ${
        isFollowing
          ? 'bg-gray-700 hover:bg-red-900 text-white border border-gray-600'
          : 'bg-blue-600 hover:bg-blue-700 text-white'
      }`}
    >
      {isLoading ? (
        <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
      ) : isFollowing ? (
        <UserMinus className="w-4 h-4" />
      ) : (
        <UserPlus className="w-4 h-4" />
      )}
      <span>{isFollowing ? 'Unfollow' : 'Follow'}</span>
    </button>
  );
};

export default FollowButton;

