import React, { useState, useEffect } from 'react';
import LoginSignup from './pages/LoginSignup';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { ThemeProvider } from './ThemeContext';

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('aapdha_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [currentView, setCurrentView] = useState(() => {
    const saved = localStorage.getItem('aapdha_user');
    if (!saved) return 'login';
    const parsed = JSON.parse(saved);
    return parsed.role === 'admin' || window.location.hash === '#admin' ? 'admin' : 'dashboard';
  });

  useEffect(() => {
    const handleHashChange = () => {
      if (!user) return;
      if (window.location.hash === '#admin' && user.role === 'admin') {
        setCurrentView('admin');
      } else {
        setCurrentView('dashboard');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [user]);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('aapdha_user', JSON.stringify(userData));
    
    if (userData.role === 'admin') {
      window.location.hash = '#admin';
      setCurrentView('admin');
    } else {
      window.location.hash = '';
      setCurrentView('dashboard');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('aapdha_user');
    window.location.hash = '';
    setCurrentView('login');
  };

  return (
    <ThemeProvider>
      {!user ? (
        <LoginSignup onLoginSuccess={handleLoginSuccess} />
      ) : currentView === 'admin' && user.role === 'admin' ? (
        <AdminDashboard
          user={user}
          onLogout={handleLogout}
          onSwitchToUserView={() => {
            window.location.hash = '';
            setCurrentView('dashboard');
          }}
        />
      ) : (
        <UserDashboard
          user={user}
          onLogout={handleLogout}
        />
      )}
    </ThemeProvider>
  );
}
