import React from 'react';
import { useUserContext } from '../../contexts/UserContext';
import {
  Home,
  Bell,
  User,
  Search,
  Bookmark,
  Settings,
  LogOut,
  Users,
  X
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const { currentUser, isAuthenticated, logout } = useUserContext();
  
  const handleLogout = () => {
    logout();
    onClose();
  };
  
  const navItems = [
    {
      icon: <Home className="w-6 h-6" />,
      label: 'Home',
      href: '/'
    },
    {
      icon: <Search className="w-6 h-6" />,
      label: 'Explore',
      href: '/explore'
    },
    {
      icon: <Bell className="w-6 h-6" />,
      label: 'Notifications',
      href: '/notifications'
    },
    {
      icon: <Bookmark className="w-6 h-6" />,
      label: 'Bookmarks',
      href: '/bookmarks'
    },
    {
      icon: <User className="w-6 h-6" />,
      label: 'Profile',
      href: isAuthenticated ? `/profile/${currentUser.username}` : '/login'
    },
    {
      icon: <Settings className="w-6 h-6" />,
      label: 'Settings',
      href: '/settings'
    }
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={onClose}
        ></div>
      )}
      
      {/* Sidebar */}
      <div
        className={`fixed top-0 bottom-0 left-0 w-64 glass-effect z-30 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:static md:z-0`}
      >
        <div className="flex flex-col h-full p-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Users className="w-8 h-8 text-blue-400" />
              <h1 className="text-2xl font-bold text-white">SocialConnect</h1>
            </div>
            
            <button
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-white md:hidden"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <nav className="flex-1">
            <ul className="space-y-2">
              {navItems.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
                    onClick={onClose}
                  >
                    {item.icon}
                    <span className="font-medium">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          
          {isAuthenticated && (
            <div className="mt-auto pt-4 border-t border-gray-700">
              <button
                onClick={handleLogout}
                className="flex items-center space-x-3 px-4 py-3 rounded-lg text-red-400 hover:bg-gray-700 hover:text-red-300 transition-colors w-full"
              >
                <LogOut className="w-6 h-6" />
                <span className="font-medium">Logout</span>
              </button>
              
              <div className="flex items-center space-x-3 mt-4">
                <img
                  src={currentUser?.avatar}
                  alt={currentUser?.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium text-white">{currentUser?.name}</div>
                  <div className="text-gray-400 text-sm">@{currentUser?.username}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Sidebar;

