import React, { useState } from 'react';
import { useUserContext } from '../../contexts/UserContext';
import { usePostContext } from '../../contexts/PostContext';
import { Send } from 'lucide-react';

const CommentForm = ({ postId }) => {
  const { currentUser, isAuthenticated } = useUserContext();
  const { addComment } = usePostContext();
  
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleCommentChange = (e) => {
    setComment(e.target.value);
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      // Redirect to login or show login modal
      return;
    }
    
    if (!comment.trim()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await addComment(postId, comment.trim());
      setComment('');
    } catch (error) {
      console.error('Error adding comment:', error);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  if (!isAuthenticated) {
    return (
      <div className="text-center py-2">
        <a href="/login" className="text-blue-400 hover:underline">
          Login to comment
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-start space-x-2">
      <img
        src={currentUser.avatar}
        alt={currentUser.name}
        className="w-8 h-8 rounded-full object-cover"
      />
      
      <div className="flex-1 bg-gray-800 rounded-lg overflow-hidden flex items-center">
        <input
          type="text"
          value={comment}
          onChange={handleCommentChange}
          placeholder="Write a comment..."
          className="flex-1 bg-transparent px-4 py-2 text-white focus:outline-none"
        />
        
        <button
          type="submit"
          disabled={isSubmitting || !comment.trim()}
          className={`p-2 ${
            isSubmitting || !comment.trim()
              ? 'text-gray-500 cursor-not-allowed'
              : 'text-blue-500 hover:text-blue-400'
          }`}
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </form>
  );
};

export default CommentForm;

