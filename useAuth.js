import { useState, useEffect } from 'react';

const AUTH_KEY = 'netflix_auth';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing auth in localStorage
    const storedAuth = localStorage.getItem(AUTH_KEY);
    if (storedAuth) {
      try {
        setUser(JSON.parse(storedAuth));
      } catch (error) {
        console.error('Error parsing stored auth:', error);
        localStorage.removeItem(AUTH_KEY);
      }
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock authentication - in a real app, this would call an API
    const userData = {
      email,
      id: Date.now().toString(),
      name: email.split('@')[0],
    };
    
    localStorage.setItem(AUTH_KEY, JSON.stringify(userData));
    setUser(userData);
    return Promise.resolve(userData);
  };

  const signup = (email, password) => {
    // Mock signup - in a real app, this would call an API
    const userData = {
      email,
      id: Date.now().toString(),
      name: email.split('@')[0],
    };
    
    localStorage.setItem(AUTH_KEY, JSON.stringify(userData));
    setUser(userData);
    return Promise.resolve(userData);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    setUser(null);
  };

  return {
    user,
    loading,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
  };
};
