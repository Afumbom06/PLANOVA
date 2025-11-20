import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { OnboardingScreens } from './components/OnboardingScreens';
import { AuthModule } from './components/AuthModule';
import { MainApp } from './components/MainApp';

type AppView = 'landing' | 'onboarding' | 'auth' | 'app';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    // Check localStorage for existing session
    const savedAuth = localStorage.getItem('isAuthenticated');
    const savedOnboarding = localStorage.getItem('hasSeenOnboarding');
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;

    if (savedAuth === 'true') {
      setIsAuthenticated(true);
      setCurrentView('app');
    }
    if (savedOnboarding === 'true') {
      setHasSeenOnboarding(true);
    }
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }

    // Register Service Worker for PWA
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker
          .register('/sw.js')
          .then((registration) => {
            console.log('ServiceWorker registered:', registration);
          })
          .catch((error) => {
            console.log('ServiceWorker registration failed:', error);
          });
      });
    }
  }, []);

  const handleGetStarted = () => {
    setCurrentView('onboarding');
  };

  const handleOnboardingComplete = () => {
    setHasSeenOnboarding(true);
    localStorage.setItem('hasSeenOnboarding', 'true');
    setCurrentView('auth');
  };

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
    setCurrentView('app');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
    setCurrentView('landing');
  };

  const handleNavigateToAuth = () => {
    setCurrentView('auth');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  return (
    <div className="min-h-screen">
      {currentView === 'landing' && (
        <LandingPage 
          onGetStarted={handleGetStarted}
          onNavigateToAuth={handleNavigateToAuth}
        />
      )}
      {currentView === 'onboarding' && (
        <OnboardingScreens onComplete={handleOnboardingComplete} />
      )}
      {currentView === 'auth' && (
        <AuthModule 
          onAuthSuccess={handleAuthSuccess}
          onBackToHome={handleBackToLanding}
        />
      )}
      {currentView === 'app' && (
        <MainApp 
          onLogout={handleLogout}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      )}
    </div>
  );
}
