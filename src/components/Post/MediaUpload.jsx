import React, { useState } from 'react';
import { Upload, X } from 'lucide-react';

const MediaUpload = ({ onComplete, onCancel }) => {
  const [mediaUrl, setMediaUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState('');

  const handleUrlChange = (e) => {
    setMediaUrl(e.target.value);
    setError('');
    
    // Update preview if URL is valid
    if (isValidUrl(e.target.value)) {
      setPreview(e.target.value);
    } else {
      setPreview('');
    }
  };

  const isValidUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch (e) {
      return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!mediaUrl.trim()) {
      setError('Please enter a media URL');
      return;
    }
    
    if (!isValidUrl(mediaUrl)) {
      setError('Please enter a valid URL');
      return;
    }
    
    setIsLoading(true);
    
    // In a real app, this would upload the file to a server
    // For now, we'll just simulate a delay and return the URL
    setTimeout(() => {
      onComplete(mediaUrl);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="glass-effect rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white">Add Media</h2>
        <button
          onClick={onCancel}
          className="text-gray-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      
      {error && (
        <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-100 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-300 mb-2" htmlFor="mediaUrl">
            Image URL
          </label>
          <input
            id="mediaUrl"
            type="text"
            value={mediaUrl}
            onChange={handleUrlChange}
            placeholder="https://example.com/image.jpg"
            className="w-full bg-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        {preview && (
          <div className="mb-4 rounded-xl overflow-hidden">
            <img
              src={preview}
              alt="Preview"
              className="w-full h-auto max-h-60 object-cover"
              onError={() => {
                setError('Invalid image URL');
                setPreview('');
              }}
            />
          </div>
        )}
        
        <div className="flex justify-center mb-4">
          <div className="glass-effect rounded-xl p-6 w-full text-center">
            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-300 mb-1">Drag and drop your image here</p>
            <p className="text-gray-500 text-sm">
              (In a real app, this would support file uploads)
            </p>
          </div>
        </div>
        
        <div className="flex space-x-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-3 rounded-lg font-medium bg-gray-700 hover:bg-gray-600 text-white transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading || !mediaUrl.trim()}
            className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
              isLoading || !mediaUrl.trim()
                ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {isLoading ? 'Adding...' : 'Add Media'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MediaUpload;

