import React, { useState } from 'react';
import { useUserContext } from '../../contexts/UserContext';
import { Calendar, MapPin, Link as LinkIcon, Edit } from 'lucide-react';
import FollowButton from './FollowButton';
import ProfileEditor from '../Auth/ProfileEditor';

const ProfileHeader = ({ user }) => {
  const { currentUser } = useUserContext();
  const [showEditor, setShowEditor] = useState(false);
  
  const isOwnProfile = currentUser && currentUser.id === user.id;
  
  const joinDate = new Date().toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  });

  return (
    <>
      <div className="glass-effect rounded-2xl overflow-hidden">
        {/* Cover Photo */}
        <div className="h-32 bg-gradient-to-r from-blue-600 to-purple-600"></div>
        
        {/* Profile Info */}
        <div className="p-6 relative">
          {/* Profile Picture */}
          <div className="absolute -top-12 left-6 border-4 border-gray-900 rounded-full">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-24 h-24 rounded-full object-cover"
            />
          </div>
          
          {/* Action Buttons */}
          <div className="flex justify-end mb-12">
            {isOwnProfile ? (
              <button
                onClick={() => setShowEditor(true)}
                className="px-4 py-2 rounded-full border border-gray-600 text-white hover:bg-gray-700 transition-colors flex items-center space-x-2"
              >
                <Edit className="w-4 h-4" />
                <span>Edit Profile</span>
              </button>
            ) : (
              <FollowButton userId={user.id} />
            )}
          </div>
          
          {/* User Info */}
          <div>
            <h1 className="text-xl font-bold text-white">{user.name}</h1>
            <p className="text-gray-400">@{user.username}</p>
            
            {user.bio && (
              <p className="text-white mt-3">{user.bio}</p>
            )}
            
            <div className="flex flex-wrap gap-4 mt-4 text-gray-400 text-sm">
              {user.location && (
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>{user.location}</span>
                </div>
              )}
              
              {user.website && (
                <div className="flex items-center space-x-1">
                  <LinkIcon className="w-4 h-4" />
                  <a
                    href={user.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline"
                  >
                    {user.website.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              )}
              
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>Joined {joinDate}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Profile Editor Modal */}
      {showEditor && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="max-w-md w-full">
            <ProfileEditor onClose={() => setShowEditor(false)} />
          </div>
        </div>
      )}
    </>
  );
};

export default ProfileHeader;

