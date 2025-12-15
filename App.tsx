import React, { useState, useEffect, useCallback } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import NotesView from './components/NotesView';
import Quizzer from './components/Quizzer';
import Chatbot from './components/Chatbot';
import Login from './components/Login';
import Profile from './components/Profile';
import { ThemeContext } from './hooks/useTheme';
import { View, Theme, User } from './types';

import ApiKeyModal from './components/ApiKeyModal';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const [view, setView] = useState<View>('dashboard');
  const [initialQuizTopic, setInitialQuizTopic] = useState('');
  const [user, setUser] = useState<User | null>(null);
  const [noteToOpenId, setNoteToOpenId] = useState<string | null>(null);
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);

  useEffect(() => {
    // Check for API Key on mount
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY || localStorage.getItem('gemini_api_key');
    if (!apiKey) {
      setShowApiKeyModal(true);
    }
  }, []);

  useEffect(() => {
    // Theme initialization
    const storedTheme = localStorage.getItem('theme') as Theme | null;
    if (storedTheme) {
      setTheme(storedTheme);
    } else {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }

    // User session initialization
    try {
      const storedUser = localStorage.getItem('eduBotUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('eduBotUser');
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem('eduBotUser', JSON.stringify(loggedInUser));
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('eduBotUser');
    setView('dashboard');
  };

  const handleStartQuizFromNote = (topic: string) => {
    setInitialQuizTopic(topic);
    setView('quiz');
  };

  const handleOpenNoteFromHistory = (noteId: string) => {
    setNoteToOpenId(noteId);
    setView('notes');
  };

  const handleNoteOpened = () => {
    setNoteToOpenId(null);
  };

  const handleQuizFinished = () => {
    setInitialQuizTopic('');
  };

  const renderView = useCallback(() => {
    if (!user) return null; // Should not be reached if user is not logged in

    switch (view) {
      case 'dashboard':
        return <Dashboard setView={setView} user={user} />;
      case 'notes':
        return <NotesView onStartQuiz={handleStartQuizFromNote} user={user} noteToOpenId={noteToOpenId} onNoteOpened={handleNoteOpened} />;
      case 'quiz':
        return <Quizzer initialTopic={initialQuizTopic} onQuizFinished={handleQuizFinished} user={user} />;
      case 'chatbot':
        return <Chatbot user={user} />;
      case 'profile':
        return <Profile user={user} onLogout={handleLogout} onOpenNote={handleOpenNoteFromHistory} />;
      default:
        return <Dashboard setView={setView} user={user} />;
    }
  }, [view, initialQuizTopic, user, noteToOpenId]);

  if (!user) {
    return (
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <div className="dark">
          <Login onLogin={handleLogin} />
        </div>
      </ThemeContext.Provider>
    );
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <Layout view={view} setView={setView} user={user} onLogout={handleLogout}>
        {renderView()}
      </Layout>
      {showApiKeyModal && (
        <ApiKeyModal
          onSave={(key) => {
            localStorage.setItem('gemini_api_key', key);
            setShowApiKeyModal(false);
            window.location.reload(); // Reload to ensure services pick up the new key if needed (though we handle it dynamically, a reload is safer for state reset)
          }}
        />
      )}
    </ThemeContext.Provider>
  );
};

export default App;