import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import HomePage from './components/HomePage';
import TorrentPageNetflix from './components/TorrentPageNetflix';
import RecentPage from './components/RecentPage';
import SettingsPage from './components/SettingsPage';
import CacheManagementPage from './components/CacheManagementPage';
import SearchSourcesPage from './components/SearchSourcesPage';
import VideosPage from './components/VideosPage';
import BrowsePage from './components/BrowsePage';
import LoginScreen from './components/LoginScreen';
import RegisterScreen from './components/RegisterScreen';
import './App.css';

const AuthenticatedApp = () => {
  const { isAuthenticated, isLoading, authenticate } = useAuth();
  const [authView, setAuthView] = useState('login');

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
        color: '#ffffff'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid rgba(255, 255, 255, 0.2)',
            borderTop: '4px solid #e50914',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px'
          }}></div>
          <p>Loading popcornchik...</p>
        </div>
      </div>
    );
  }

  // // Show login screen if not authenticated
  // if (!isAuthenticated) {
  //   return authView === 'register' ? (
  //     <RegisterScreen onAuthSuccess={authenticate} onShowLogin={() => setAuthView('login')} />
  //   ) : (
  //     <LoginScreen onAuthSuccess={authenticate} onShowRegister={() => setAuthView('register')} />
  //   );
  // }

  // Show main app if authenticated
  return (
    <Router>
      <Routes>
        {/* Full-width Netflix-style page without sidebar */}
        <Route path="torrent/:torrentHash" element={<TorrentPageNetflix />} />
        
        {/* Main app with sidebar layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="torrent/:torrentHash" element={<TorrentPageNetflix />} />
          <Route path="recent" element={<RecentPage />} />
          <Route path="search" element={<SearchSourcesPage />} />
          <Route path="browse" element={<BrowsePage />} />
          <Route path="videos" element={<VideosPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="cache" element={<CacheManagementPage />} />
        </Route>
      </Routes>
    </Router>
  );
};

function App() {
  return (
    <AuthProvider>
      <AuthenticatedApp />
    </AuthProvider>
  );
}

export default App;
