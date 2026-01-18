
import React, { useState, useEffect } from 'react';
import { Splash } from './pages/Splash';
import { Auth } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { User } from './types';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  // Initial check for session (Mock)
  useEffect(() => {
    const savedUser = localStorage.getItem('lc_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleFinishSplash = () => {
    setLoading(false);
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('lc_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('lc_user');
  };

  if (loading) {
    return <Splash onFinish={handleFinishSplash} />;
  }

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 relative">
      {!user ? (
        <Auth onLogin={handleLogin} />
      ) : (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
    </div>
  );
};

export default App;
