import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [token, setToken] = useState(null);

  const clearAuth = useCallback(() => {
    localStorage.removeItem('popcornchik_authenticated');
    localStorage.removeItem('popcornchik_auth_timestamp');
    localStorage.removeItem('popcornchik_token');
    localStorage.removeItem('popcornchik_token_expires');
    setIsAuthenticated(false);
    setToken(null);
    console.log('🚪 Authentication cleared');
  }, []);

  const checkAuthStatus = useCallback(() => {
    try {
      const authStatus = localStorage.getItem('popcornchik_authenticated');
      const authTimestamp = localStorage.getItem('popcornchik_auth_timestamp');
      const storedToken = localStorage.getItem('popcornchik_token');
      
      if (authStatus === 'true' && authTimestamp) {
        // Check if authentication is still valid (optional: add expiration logic here)
        const timestamp = parseInt(authTimestamp);
        const now = Date.now();
        
        // Authentication expires after 30 days (optional)
        const EXPIRY_TIME = 30 * 24 * 60 * 60 * 1000; // 30 days in milliseconds
        
        if (storedToken && (now - timestamp < EXPIRY_TIME)) {
          setIsAuthenticated(true);
          setToken(storedToken);
          console.log('✅ Found valid authentication and token in localStorage');
        } else {
          // Clear expired authentication
          clearAuth();
          console.log('⏰ Authentication expired, cleared localStorage');
        }
      } else {
        console.log('❌ No valid authentication found in localStorage');
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
      clearAuth();
    } finally {
      setIsLoading(false);
    }
  }, [clearAuth]);

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  const authenticate = () => {
    setIsAuthenticated(true);
    console.log('✅ User authenticated successfully');
  };

  const authenticateWithToken = (newToken, expiresIn) => {
    try {
      if (newToken) {
        localStorage.setItem('popcornchik_token', newToken);
        if (expiresIn) {
          localStorage.setItem('popcornchik_token_expires', String(expiresIn));
        }
        localStorage.setItem('popcornchik_authenticated', 'true');
        localStorage.setItem('popcornchik_auth_timestamp', Date.now().toString());
        setToken(newToken);
        setIsAuthenticated(true);
        console.log('🔐 Stored JWT token and marked as authenticated');
      }
    } catch (e) {
      console.error('Failed to store token', e);
    }
  };

  const logout = () => {
    clearAuth();
    // Optionally redirect to login or refresh page
    window.location.reload();
  };

  const value = {
    isAuthenticated,
    isLoading,
    authenticate,
    authenticateWithToken,
    logout,
    clearAuth,
    token
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
