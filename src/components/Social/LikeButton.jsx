import React from 'react';
import { Heart } from 'lucide-react';
import { useUserContext } from '../../contexts/UserContext';
import { usePostContext } from '../../contexts/PostContext';

const LikeButton = ({ postId, likes = [], size = 'md' }) => {
  const { currentUser, isAuthenticated } = useUserContext();
  const { likePost } = usePostContext();
  
  const isLiked = currentUser && likes.includes(currentUser.id);
  
  const handleLikeToggle = () => {
    if (!isAuthenticated) {
      // Redirect to login or show login modal
      return;
    }
    
    likePost(postId);
  };
  
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };
  
  return (
    <button
      onClick={handleLikeToggle}
      className={`flex items-center space-x-1 ${
        isLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
      } transition-colors`}
    >
      <Heart className={`${sizeClasses[size]} ${isLiked ? 'fill-current' : ''}`} />
      {likes.length > 0 && (
        <span className="text-sm">{likes.length}</span>
      )}
    </button>
  );
};

export default LikeButton;

