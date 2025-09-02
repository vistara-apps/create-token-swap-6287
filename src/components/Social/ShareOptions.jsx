import React, { useState } from 'react';
import { Share2, Link2, Twitter, Facebook, Copy, Check } from 'lucide-react';

const ShareOptions = ({ postId, onClose }) => {
  const [copied, setCopied] = useState(false);
  
  // In a real app, this would be a real URL
  const postUrl = `https://socialconnect.com/post/${postId}`;
  
  const handleCopyLink = () => {
    navigator.clipboard.writeText(postUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  
  const handleShareTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(postUrl)}`, '_blank');
  };
  
  const handleShareFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`, '_blank');
  };

  return (
    <div className="glass-effect rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white">Share Post</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white"
        >
          ✕
        </button>
      </div>
      
      <div className="flex flex-col space-y-4">
        <button
          onClick={handleCopyLink}
          className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700 transition-colors"
        >
          {copied ? (
            <Check className="w-6 h-6 text-green-500" />
          ) : (
            <Copy className="w-6 h-6 text-blue-400" />
          )}
          <span className="text-white">{copied ? 'Copied!' : 'Copy Link'}</span>
        </button>
        
        <button
          onClick={handleShareTwitter}
          className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700 transition-colors"
        >
          <Twitter className="w-6 h-6 text-blue-400" />
          <span className="text-white">Share on Twitter</span>
        </button>
        
        <button
          onClick={handleShareFacebook}
          className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700 transition-colors"
        >
          <Facebook className="w-6 h-6 text-blue-600" />
          <span className="text-white">Share on Facebook</span>
        </button>
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-700">
        <div className="flex items-center space-x-2 bg-gray-800 rounded-lg p-3">
          <Link2 className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={postUrl}
            readOnly
            className="bg-transparent text-white flex-1 outline-none text-sm"
          />
        </div>
      </div>
    </div>
  );
};

export default ShareOptions;

