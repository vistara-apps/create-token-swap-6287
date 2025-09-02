import React from 'react';
import CommentForm from './CommentForm';
import { useUserContext } from '../../contexts/UserContext';
import { usePostContext } from '../../contexts/PostContext';
import { Trash2 } from 'lucide-react';

const CommentSection = ({ postId, comments = [] }) => {
  const { currentUser } = useUserContext();
  const { deleteComment } = usePostContext();
  
  const handleDeleteComment = (commentId) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      deleteComment(postId, commentId);
    }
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
    <div>
      <CommentForm postId={postId} />
      
      <div className="mt-4 space-y-4">
        {comments.length > 0 ? (
          comments.map(comment => (
            <div key={comment.id} className="flex space-x-3">
              <img
                src={comment.author.avatar}
                alt={comment.author.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              
              <div className="flex-1">
                <div className="bg-gray-800 rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <span className="font-medium text-white">{comment.author.name}</span>
                      <span className="text-gray-400 text-sm">@{comment.author.username}</span>
                    </div>
                    
                    <span className="text-gray-400 text-xs">{formatDate(comment.createdAt)}</span>
                  </div>
                  
                  <p className="text-white mt-1">{comment.text}</p>
                </div>
                
                {currentUser && comment.userId === currentUser.id && (
                  <button
                    onClick={() => handleDeleteComment(comment.id)}
                    className="text-gray-400 hover:text-red-500 text-xs mt-1 ml-2 flex items-center space-x-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Delete</span>
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-4">
            <p className="text-gray-400">No comments yet</p>
            <p className="text-gray-500 text-sm mt-1">Be the first to comment!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentSection;

