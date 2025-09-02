import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './contexts/UserContext';
import { PostProvider } from './contexts/PostContext';
import { SocialProvider } from './contexts/SocialContext';
import Header from './components/Header';
import Navbar from './components/Navigation/Navbar';
import Sidebar from './components/Navigation/Sidebar';
import MainFeed from './components/Feed/MainFeed';
import ProfilePage from './components/Profile/ProfilePage';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import PostDetail from './components/Post/PostDetail';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };
  
  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <UserProvider>
      <PostProvider>
        <SocialProvider>
          <Router>
            <div className="min-h-screen bg-gray-900 text-white">
              <Header />
              
              <div className="flex">
                <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
                
                <main className="flex-1 container mx-auto px-4 py-8 mt-16 mb-20 md:mb-0">
                  <Routes>
                    <Route path="/" element={<MainFeed />} />
                    <Route path="/login" element={<Login onToggleForm={() => <Navigate to="/register" />} />} />
                    <Route path="/register" element={<Register onToggleForm={() => <Navigate to="/login" />} />} />
                    <Route path="/profile/:username" element={<ProfilePage username="johndoe" />} />
                    <Route path="/post/:postId" element={<PostDetail postId="123" onBack={() => <Navigate to="/" />} />} />
                    <Route path="*" element={<Navigate to="/" />} />
                  </Routes>
                </main>
              </div>
              
              <Navbar onToggleSidebar={toggleSidebar} />
            </div>
          </Router>
        </SocialProvider>
      </PostProvider>
    </UserProvider>
  );
}

export default App;

