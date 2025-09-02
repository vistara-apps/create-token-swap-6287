import React, { useState, useEffect } from 'react';
import { useUserContext } from '../../contexts/UserContext';
import { usePostContext } from '../../contexts/PostContext';
import { ArrowLeft, Heart, MessageCircle, Share2, MoreHorizontal, Trash2 } from 'lucide-react';
import CommentSection from '../Social/CommentSection';

const PostDetail = ({ postId, onBack }) => {
  const { currentUser } = useUserContext();
  const { posts, likePost, deletePost } = usePostContext();
  
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showOptions, setShowOptions] = useState(false);
  
  useEffect(() => {
    const fetchPost = () => {
      setIsLoading(true);
      try {
        // Find the post in the context
        const foundPost = posts.find(p => p.id === postId);
        if (foundPost) {
          setPost(foundPost);
        }
      } catch (error) {
        console.error('Error fetching post:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchPost();
  }, [postId, posts]);
  
  const isLiked = post?.likes.includes(currentUser?.id);
  const isOwnPost = currentUser?.id === post?.userId;
  
  const handleLikeToggle = () => {
    likePost(post.id);
  };
  
  const handleShare = () => {
    // In a real app, this would open a share dialog
    alert('Share functionality would be implemented here');
  };
  
  const handleDeletePost = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      deletePost(post.id);
      if (onBack) onBack();
    }
    setShowOptions(false);
  };
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };
  
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  
  if (!post) {
    return (
      <div className="glass-effect rounded-xl p-6 text-center">
        <h2 className="text-xl font-bold text-white mb-2">Post Not Found</h2>
        <p className="text-gray-400">The post you're looking for doesn't exist or has been removed.</p>
        <button
          onClick={onBack}
          className="mt-4 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="glass-effect rounded-xl">
      {/* Header */}
      <div className="p-4 border-b border-gray-700 flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-2 rounded-full hover:bg-gray-700 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h2 className="text-xl font-bold text-white">Post</h2>
      </div>
      
      {/* Post Content */}
      <div className="p-4">
        <div className="flex justify-between">
          <div className="flex space-x-3">
            <a href={`/profile/${post.author.username}`}>
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-12 h-12 rounded-full object-cover"
              />
            </a>
            
            <div>
              <div className="flex flex-col">
                <a
                  href={`/profile/${post.author.username}`}
                  className="font-medium text-white hover:underline"
                >
                  {post.author.name}
                </a>
                <span className="text-gray-400">@{post.author.username}</span>
              </div>
              
              <div className="mt-4 text-white text-lg">{post.content}</div>
              
              {post.mediaUrl && (
                <div className="mt-4 rounded-xl overflow-hidden">
                  <img
                    src={post.mediaUrl}
                    alt="Post media"
                    className="w-full h-auto max-h-[500px] object-cover"
                  />
                </div>
              )}
              
              <div className="mt-4 text-gray-400 text-sm">
                {formatDate(post.createdAt)}
              </div>
              
              <div className="flex items-center mt-4 pt-4 border-t border-gray-700 space-x-10">
                <button
                  onClick={handleLikeToggle}
                  className={`flex items-center space-x-1 ${
                    isLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  <span>{post.likes.length > 0 ? post.likes.length : ''}</span>
                </button>
                
                <button
                  className="flex items-center space-x-1 text-gray-400 hover:text-blue-500"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{post.comments.length > 0 ? post.comments.length : ''}</span>
                </button>
                
                <button
                  onClick={handleShare}
                  className="flex items-center space-x-1 text-gray-400 hover:text-green-500"
                >
                  <Share2 className="w-5 h-5" />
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
      </div>
      
      {/* Comments Section */}
      <div className="p-4 border-t border-gray-700">
        <CommentSection postId={post.id} comments={post.comments} />
      </div>
    </div>
  );
};

export default PostDetail;

