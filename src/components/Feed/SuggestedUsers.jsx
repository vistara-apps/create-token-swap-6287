import React from 'react';
import { Users } from 'lucide-react';
import { useUserContext } from '../../contexts/UserContext';
import { useSocialContext } from '../../contexts/SocialContext';
import FollowButton from '../Profile/FollowButton';

const SuggestedUsers = () => {
  const { isAuthenticated } = useUserContext();
  const { getSuggestedUsers } = useSocialContext();
  
  // Get suggested users from context
  const suggestedUsers = getSuggestedUsers(5);
  
  // Mock suggested users for demo
  const mockUsers = [
    {
      id: '101',
      username: 'janedoe',
      name: 'Jane Doe',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jane',
      followers: [],
      following: []
    },
    {
      id: '102',
      username: 'johndoe',
      name: 'John Doe',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
      followers: [],
      following: []
    },
    {
      id: '103',
      username: 'sarahsmith',
      name: 'Sarah Smith',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
      followers: [],
      following: []
    }
  ];
  
  // Use mock users if no suggested users are available
  const displayUsers = suggestedUsers.length > 0 ? suggestedUsers : mockUsers;
  
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="glass-effect rounded-xl p-4">
      <div className="flex items-center space-x-2 mb-4">
        <Users className="w-5 h-5 text-blue-400" />
        <h3 className="text-lg font-semibold text-white">Who to Follow</h3>
      </div>
      
      <div className="space-y-4">
        {displayUsers.map(user => (
          <div key={user.id} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <a href={`/profile/${user.username}`}>
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              </a>
              <div>
                <a
                  href={`/profile/${user.username}`}
                  className="font-medium text-white hover:underline"
                >
                  {user.name}
                </a>
                <p className="text-gray-400 text-sm">@{user.username}</p>
              </div>
            </div>
            
            <FollowButton userId={user.id} />
          </div>
        ))}
      </div>
      
      <a
        href="/explore/people"
        className="block text-center text-blue-400 hover:underline mt-4 text-sm"
      >
        Show more
      </a>
    </div>
  );
};

export default SuggestedUsers;

