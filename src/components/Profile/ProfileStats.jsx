import React, { useState } from 'react';
import { useUserContext } from '../../contexts/UserContext';
import { useSocialContext } from '../../contexts/SocialContext';

const ProfileStats = ({ user }) => {
  const { currentUser } = useUserContext();
  const { users } = useSocialContext();
  const [activeModal, setActiveModal] = useState(null);
  
  const postCount = 0; // In a real app, this would be fetched from the API
  const followerCount = user.followers?.length || 0;
  const followingCount = user.following?.length || 0;
  
  const handleOpenModal = (type) => {
    setActiveModal(type);
  };
  
  const handleCloseModal = () => {
    setActiveModal(null);
  };
  
  const getFollowerUsers = () => {
    // In a real app, this would fetch the actual user objects
    // For now, we'll return empty arrays
    return [];
  };
  
  const getFollowingUsers = () => {
    // In a real app, this would fetch the actual user objects
    // For now, we'll return empty arrays
    return [];
  };

  return (
    <>
      <div className="flex justify-around mt-4 glass-effect rounded-xl p-4">
        <button
          onClick={() => handleOpenModal('posts')}
          className="text-center hover:bg-gray-800 px-4 py-2 rounded-lg transition-colors"
        >
          <div className="text-xl font-bold text-white">{postCount}</div>
          <div className="text-sm text-gray-400">Posts</div>
        </button>
        
        <button
          onClick={() => handleOpenModal('followers')}
          className="text-center hover:bg-gray-800 px-4 py-2 rounded-lg transition-colors"
        >
          <div className="text-xl font-bold text-white">{followerCount}</div>
          <div className="text-sm text-gray-400">Followers</div>
        </button>
        
        <button
          onClick={() => handleOpenModal('following')}
          className="text-center hover:bg-gray-800 px-4 py-2 rounded-lg transition-colors"
        >
          <div className="text-xl font-bold text-white">{followingCount}</div>
          <div className="text-sm text-gray-400">Following</div>
        </button>
      </div>
      
      {/* Followers/Following Modal */}
      {activeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="max-w-md w-full glass-effect rounded-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-white">
                {activeModal === 'followers' ? 'Followers' : activeModal === 'following' ? 'Following' : 'Posts'}
              </h2>
              <button
                onClick={handleCloseModal}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {activeModal === 'followers' && (
                followerCount > 0 ? (
                  getFollowerUsers().map(follower => (
                    <div key={follower.id} className="flex items-center justify-between py-3 border-b border-gray-700">
                      <div className="flex items-center space-x-3">
                        <img
                          src={follower.avatar}
                          alt={follower.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <div className="text-white font-medium">{follower.name}</div>
                          <div className="text-gray-400 text-sm">@{follower.username}</div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-400">No followers yet</p>
                  </div>
                )
              )}
              
              {activeModal === 'following' && (
                followingCount > 0 ? (
                  getFollowingUsers().map(following => (
                    <div key={following.id} className="flex items-center justify-between py-3 border-b border-gray-700">
                      <div className="flex items-center space-x-3">
                        <img
                          src={following.avatar}
                          alt={following.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <div className="text-white font-medium">{following.name}</div>
                          <div className="text-gray-400 text-sm">@{following.username}</div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-400">Not following anyone yet</p>
                  </div>
                )
              )}
              
              {activeModal === 'posts' && (
                <div className="text-center py-8">
                  <p className="text-gray-400">No posts yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProfileStats;

