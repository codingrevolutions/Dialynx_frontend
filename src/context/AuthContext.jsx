'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../lib/api.js';
import { useRouter } from 'next/navigation';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [postAuthCallback, setPostAuthCallback] = useState(null);

  const router = useRouter();

  // Load token and fetch user on boot
  useEffect(() => {
    async function loadUser() {
      if (typeof window !== 'undefined') {
        const storedToken = localStorage.getItem('dialynx_token');
        if (storedToken) {
          setToken(storedToken);
          try {
            const res = await api.getCurrentUser();
            setUser(res.data);
          } catch (err) {
            console.error('Session expired or invalid', err);
            // Clear invalid session
            localStorage.removeItem('dialynx_token');
            setToken(null);
            setUser(null);
          }
        }
      }
      setLoading(false);
    }
    loadUser();
  }, []);

  // Expose Auth modal controller
  const openLogin = (callback = null) => {
    setPostAuthCallback(() => callback);
    setIsAuthModalOpen(true);
  };

  const closeLogin = () => {
    setIsAuthModalOpen(false);
    setPostAuthCallback(null);
  };

  const logout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('dialynx_token');
    }
    setToken(null);
    setUser(null);
    router.push('/');
  };

  const sendOtp = async (phone) => {
    try {
      const res = await api.sendOtp(phone);
      return res;
    } catch (err) {
      console.error('Send OTP failed', err);
      throw err;
    }
  };

  const verifyOtp = async (phone, code) => {
    try {
      const res = await api.verifyOtp(phone, code);
      if (res.success && res.token) {
        if (typeof window !== 'undefined') {
          localStorage.setItem('dialynx_token', res.token);
        }
        setToken(res.token);
        setUser(res.user);
        setIsAuthModalOpen(false);

        // Run post login callback if registered
        if (postAuthCallback) {
          postAuthCallback(res.user);
          setPostAuthCallback(null);
        }
      }
      return res;
    } catch (err) {
      console.error('Verify OTP failed', err);
      throw err;
    }
  };

  const value = {
    user,
    token,
    loading,
    isAuthModalOpen,
    openLogin,
    closeLogin,
    logout,
    sendOtp,
    verifyOtp,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
