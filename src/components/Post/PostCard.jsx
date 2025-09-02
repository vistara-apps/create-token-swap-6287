import React, { useState } from 'react';
import { useUserContext } from '../../contexts/UserContext';
import { usePostContext } from '../../contexts/PostContext';
import { Heart, MessageCircle, Share2, MoreHorizontal, Trash2 } from 'lucide-react';
import CommentSection from '../Social/CommentSection';

const PostCard = ({ post }) => {
  const { currentUser } = useUserContext();
  const { likePost, deletePost } = usePostContext();
  
  const [showComments, setShowComments] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  
  const isLiked = post.likes.includes(currentUser?.id);
  const isOwnPost = currentUser?.id === post.userId;
  
  const handleLikeToggle = () => {
    likePost(post.id);
  };
  
  const handleCommentToggle = () => {
    setShowComments(!showComments);
  };
  
  const handleShare = () => {
    // In a real app, this would open a share dialog
    alert('Share functionality would be implemented here');
  };
  
  const handleDeletePost = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      deletePost(post.id);
    }
    setShowOptions(false);
  };
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) {
      return `${diffInSeconds}s`;
    }
    
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m`;
    }
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
      return `${diffInHours}h`;
    }
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) {
      return `${diffInDays}d`;
    }
    
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="glass-effect rounded-xl p-4">
      <div className="flex justify-between">
        <div className="flex space-x-3">
          <a href={`/profile/${post.author.username}`}>
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-10 h-10 rounded-full object-cover"
            />
          </a>
          
          <div>
            <div className="flex items-center space-x-1">
              <a
                href={`/profile/${post.author.username}`}
                className="font-medium text-white hover:underline"
              >
                {post.author.name}
              </a>
              <span className="text-gray-400">@{post.author.username}</span>
              <span className="text-gray-400">·</span>
              <span className="text-gray-400">{formatDate(post.createdAt)}</span>
            </div>
            
            <div className="mt-2 text-white">{post.content}</div>
            
            {post.mediaUrl && (
              <div className="mt-3 rounded-xl overflow-hidden">
                <img
                  src={post.mediaUrl}
                  alt="Post media"
                  className="w-full h-auto max-h-96 object-cover"
                />
              </div>
            )}
            
            <div className="flex items-center mt-4 space-x-6">
              <button
                onClick={handleLikeToggle}
                className={`flex items-center space-x-1 text-sm ${
                  isLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                <span>{post.likes.length > 0 ? post.likes.length : ''}</span>
              </button>
              
              <button
                onClick={handleCommentToggle}
                className="flex items-center space-x-1 text-sm text-gray-400 hover:text-blue-500"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{post.comments.length > 0 ? post.comments.length : ''}</span>
              </button>
              
              <button
                onClick={handleShare}
                className="flex items-center space-x-1 text-sm text-gray-400 hover:text-green-500"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <button
            onClick={() => setShowOptions(!showOptions)}
            className="p-1 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-colors"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>
          
          {showOptions && (
            <div className="absolute right-0 mt-1 w-48 glass-effect rounded-lg shadow-lg py-1 z-10">
              {isOwnPost && (
                <button
                  onClick={handleDeletePost}
                  className="flex items-center space-x-2 w-full text-left px-4 py-2 text-red-400 hover:bg-gray-700"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete Post</span>
                </button>
              )}
              {!isOwnPost && (
                <button
                  onClick={() => setShowOptions(false)}
                  className="flex items-center space-x-2 w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-700"
                >
                  <span>Report Post</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Comments Section */}
      {showComments && (
        <div className="mt-4 pt-4 border-t border-gray-700">
          <CommentSection postId={post.id} comments={post.comments} />
        </div>
      )}
    </div>
  );
};

export default PostCard;

