import React, { useState } from 'react';
import { Lock, Eye, EyeOff, Shield, Mail } from 'lucide-react';
import { config } from '../config/environment';
import { useAuth } from '../context/AuthContext';
import './LoginScreen.css';

const LoginScreen = ({ onAuthSuccess, onShowRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { authenticateWithToken } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter email and password');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(config.getApiUrl('/api/auth/login'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        // Store token and mark authenticated via context
        authenticateWithToken(data.token, data.expiresIn);
        console.log('✅ Authentication successful, token stored');
        if (onAuthSuccess) onAuthSuccess();
      } else {
        setError(data.error || 'Authentication failed');
        setPassword('');
      }
    } catch (err) {
      console.error('Authentication error:', err);
      setError('Connection error. Please check if the server is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-screen">
      <div className="login-background">
        <div className="login-container">
          <div className="login-header">
            <Shield size={48} className="login-icon" />
            <h1>Sign in to popcornchik</h1>
            <p>Enter your credentials to access the torrent dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="password-input-container">
              <Mail size={20} className="input-icon" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="password-input"
                disabled={loading}
                autoFocus
              />
            </div>
            <div className="password-input-container">
              <Lock size={20} className="input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="password-input"
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="toggle-password"
                disabled={loading}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {error && (
              <div className="error-message">
                <span>{error}</span>
              </div>
            )}

            <button 
              type="submit" 
              className="login-button"
              disabled={loading || !email.trim() || !password.trim()}
            >
              {loading ? (
                <div className="loading-spinner" />
              ) : (
                <>
                  <Lock size={18} />
                  Log In
                </>
              )}
            </button>
          </form>

          <div className="login-footer">
            <p>
              New here?{' '}
              <button className="link-button" onClick={onShowRegister} disabled={loading}>
                Create an account
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
