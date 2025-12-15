import React from 'react';
import { View } from '../types';
import { DashboardIcon, NotesIcon, QuizIcon, ChatIcon, GraduationCapIcon, UserCircleIcon } from './Icons';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center space-x-3 p-3 w-full rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-primary/20 text-primary dark:text-primary-light font-semibold'
        : 'hover:bg-gray-200 dark:hover:bg-gray-700'
    }`}
  >
    {icon}
    <span className="hidden md:inline">{label}</span>
  </button>
);

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const navItems: { view: View; label: string; icon: React.ReactNode }[] = [
    { view: 'dashboard', label: 'Dashboard', icon: <DashboardIcon className="w-6 h-6" /> },
    { view: 'notes', label: 'Notes', icon: <NotesIcon className="w-6 h-6" /> },
    { view: 'quiz', label: 'Quizzer', icon: <QuizIcon className="w-6 h-6" /> },
    { view: 'chatbot', label: 'AI Tutor', icon: <ChatIcon className="w-6 h-6" /> },
    { view: 'profile', label: 'Profile', icon: <UserCircleIcon className="w-6 h-6" /> },
  ];

  return (
    <aside className="w-16 md:w-64 bg-white dark:bg-gray-800 p-2 md:p-4 flex flex-col border-r border-gray-200 dark:border-gray-700">
      <div className="flex items-center space-x-3 mb-8 p-2">
        <GraduationCapIcon className="w-8 h-8 text-primary dark:text-primary-light" />
        <span className="hidden md:inline text-2xl font-bold">EduBot</span>
      </div>
      <nav className="flex flex-col space-y-2">
        {navItems.map(item => (
          <NavItem
            key={item.view}
            icon={item.icon}
            label={item.label}
            isActive={currentView === item.view}
            onClick={() => setView(item.view)}
          />
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
