import React, { useState, useEffect } from 'react';
// FIX: Corrected import paths for components.
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';

export type Language = 'en' | 'ar';

const App: React.FC = () => {
  // Simulate login state. In a real app, this would be managed by an auth context.
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);
  const toggleLanguage = () => setLanguage(prev => prev === 'en' ? 'ar' : 'en');
  
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {isLoggedIn ? (
        <Dashboard onLogout={handleLogout} language={language} toggleLanguage={toggleLanguage} />
      ) : (
        <LandingPage onLogin={handleLogin} language={language} toggleLanguage={toggleLanguage} />
      )}
    </div>
  );
};

export default App;