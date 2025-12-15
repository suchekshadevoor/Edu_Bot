import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import { View, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  view: View;
  setView: (view: View) => void;
  user: User;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, view, setView, user, onLogout }) => {
  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <Sidebar currentView={view} setView={setView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} onLogout={onLogout} setView={setView}/>
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background dark:bg-dark-background p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
