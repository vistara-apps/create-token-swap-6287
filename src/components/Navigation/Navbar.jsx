import React from 'react';
import { useUserContext } from '../../contexts/UserContext';
import { Home, Bell, User, Search, Menu } from 'lucide-react';

const Navbar = ({ onToggleSidebar }) => {
  const { currentUser, isAuthenticated } = useUserContext();
  
  return (
    <nav className="glass-effect border-b border-gray-800 fixed bottom-0 left-0 right-0 md:hidden z-10">
      <div className="container mx-auto px-4 py-2">
        <div className="flex items-center justify-between">
          <a
            href="/"
            className="p-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-full transition-colors"
          >
            <Home className="w-6 h-6" />
          </a>
          
          <a
            href="/explore"
            className="p-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-full transition-colors"
          >
            <Search className="w-6 h-6" />
          </a>
          
          <a
            href="/notifications"
            className="p-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-full transition-colors"
          >
            <Bell className="w-6 h-6" />
          </a>
          
          {isAuthenticated ? (
            <a
              href={`/profile/${currentUser.username}`}
              className="p-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-full transition-colors"
            >
              <User className="w-6 h-6" />
            </a>
          ) : (
            <a
              href="/login"
              className="p-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-full transition-colors"
            >
              <User className="w-6 h-6" />
            </a>
          )}
          
          <button
            onClick={onToggleSidebar}
            className="p-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-full transition-colors md:hidden"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

