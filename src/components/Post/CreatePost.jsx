import React, { useState } from 'react';
import { useUserContext } from '../../contexts/UserContext';
import { usePostContext } from '../../contexts/PostContext';
import { Image, X, Smile, MapPin } from 'lucide-react';
import MediaUpload from './MediaUpload';

const CreatePost = ({ onPostCreated }) => {
  const { currentUser, isAuthenticated } = useUserContext();
  const { createPost } = usePostContext();
  
  const [content, setContent] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [showMediaUpload, setShowMediaUpload] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const handleContentChange = (e) => {
    setContent(e.target.value);
  };
  
  const handleMediaUploadComplete = (url) => {
    setMediaUrl(url);
    setShowMediaUpload(false);
  };
  
  const handleRemoveMedia = () => {
    setMediaUrl('');
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      setError('You must be logged in to create a post');
      return;
    }
    
    if (!content.trim() && !mediaUrl) {
      setError('Post cannot be empty');
      return;
    }
    
    setIsLoading(true);
    setError('');
    
    try {
      // Create the post
      const newPost = createPost({
        content: content.trim(),
        mediaUrl: mediaUrl || null,
        location: null
      });
      
      // Reset form
      setContent('');
      setMediaUrl('');
      
      // Notify parent component
      if (onPostCreated) {
        onPostCreated(newPost);
      }
    } catch (err) {
      setError('Failed to create post. Please try again.');
      console.error('Error creating post:', err);
    } finally {
      setIsLoading(false);
    }
  };
  
  if (!isAuthenticated) {
    return (
      <div className="glass-effect rounded-xl p-6 text-center">
        <p className="text-gray-400">
          Please <a href="/login" className="text-blue-400 hover:underline">login</a> to create a post
        </p>
      </div>
    );
  }

  return (
    <div className="glass-effect rounded-xl p-6">
      <form onSubmit={handleSubmit}>
        {error && (
          <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-100 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}
        
        <div className="flex space-x-4">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          
          <div className="flex-1">
            <textarea
              value={content}
              onChange={handleContentChange}
              placeholder="What's happening?"
              className="w-full bg-transparent text-white resize-none focus:outline-none min-h-[80px]"
              maxLength={280}
            />
            
            {mediaUrl && (
              <div className="relative mt-2 rounded-xl overflow-hidden">
                <img
                  src={mediaUrl}
                  alt="Post media"
                  className="w-full h-auto max-h-80 object-cover rounded-xl"
                />
                <button
                  type="button"
                  onClick={handleRemoveMedia}
                  className="absolute top-2 right-2 p-1 bg-gray-900 bg-opacity-75 rounded-full text-white hover:bg-red-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}
            
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-700">
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={() => setShowMediaUpload(true)}
                  className="p-2 text-blue-400 hover:bg-gray-700 rounded-full transition-colors"
                >
                  <Image className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  className="p-2 text-blue-400 hover:bg-gray-700 rounded-full transition-colors"
                >
                  <Smile className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  className="p-2 text-blue-400 hover:bg-gray-700 rounded-full transition-colors"
                >
                  <MapPin className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex items-center space-x-4">
                {content.length > 0 && (
                  <span className={`text-sm ${
                    content.length > 260 ? 'text-yellow-500' : 'text-gray-400'
                  }`}>
                    {content.length}/280
                  </span>
                )}
                
                <button
                  type="submit"
                  disabled={isLoading || (!content.trim() && !mediaUrl)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors ${
                    isLoading || (!content.trim() && !mediaUrl)
                      ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {isLoading ? 'Posting...' : 'Post'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
      
      {/* Media Upload Modal */}
      {showMediaUpload && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="max-w-md w-full">
            <MediaUpload
              onComplete={handleMediaUploadComplete}
              onCancel={() => setShowMediaUpload(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatePost;

