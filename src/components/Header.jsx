import React, { useState } from 'react';
import { useUserContext } from '../contexts/UserContext';
import { Users, Home, Bell, LogOut, User, Settings } from 'lucide-react';

const Header = () => {
  const { currentUser, isAuthenticated, logout } = useUserContext();
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
  };

  return (
    <header className="glass-effect border-b border-gray-800 sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Users className="w-8 h-8 text-blue-400" />
            <h1 className="text-2xl font-bold text-white">SocialConnect</h1>
          </div>
          
          {isAuthenticated ? (
            <div className="flex items-center space-x-6">
              <nav className="hidden md:flex items-center space-x-6">
                <a href="/" className="text-gray-300 hover:text-white transition-colors">
                  <Home className="w-6 h-6" />
                </a>
                <a href="/notifications" className="text-gray-300 hover:text-white transition-colors">
                  <Bell className="w-6 h-6" />
                </a>
                <a href={`/profile/${currentUser.username}`} className="text-gray-300 hover:text-white transition-colors">
                  <User className="w-6 h-6" />
                </a>
              </nav>
              
              <div className="relative">
                <button
                  onClick={toggleDropdown}
                  className="flex items-center space-x-2 focus:outline-none"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-blue-500"
                  />
                </button>
                
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 glass-effect rounded-lg shadow-lg py-1 z-20">
                    <div className="px-4 py-2 border-b border-gray-700">
                      <p className="text-white font-medium">{currentUser.name}</p>
                      <p className="text-gray-400 text-sm">@{currentUser.username}</p>
                    </div>
                    <a
                      href={`/profile/${currentUser.username}`}
                      className="block px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white"
                      onClick={() => setShowDropdown(false)}
                    >
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4" />
                        <span>Profile</span>
                      </div>
                    </a>
                    <a
                      href="/settings"
                      className="block px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white"
                      onClick={() => setShowDropdown(false)}
                    >
                      <div className="flex items-center space-x-2">
                        <Settings className="w-4 h-4" />
                        <span>Settings</span>
                      </div>
                    </a>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white"
                    >
                      <div className="flex items-center space-x-2">
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <a
                href="/login"
                className="px-4 py-2 rounded-lg text-white hover:bg-gray-700 transition-colors"
              >
                Login
              </a>
              <a
                href="/register"
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Sign Up
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

