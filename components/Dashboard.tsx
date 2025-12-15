import React from 'react';
import { View, User } from '../types';
import Card from './shared/Card';
import { NotesIcon, QuizIcon, ChatIcon, ArrowRightIcon } from './Icons';

interface DashboardProps {
  setView: (view: View) => void;
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ setView, user }) => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Welcome Back, {user.name.split(' ')[0]}!</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Ready to dive back into your studies?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <FeatureCard
          title="AI Tutor"
          description="Ask any doubt, get instant answers, and solve problems with your personal AI assistant."
          icon={<ChatIcon className="w-8 h-8 text-white" />}
          bgColor="bg-gradient-to-br from-blue-500 to-indigo-600"
          onClick={() => setView('chatbot')}
        />
        <FeatureCard
          title="Dynamic Quizzer"
          description="Test your knowledge with AI-generated quizzes on any topic and difficulty level."
          icon={<QuizIcon className="w-8 h-8 text-white" />}
          bgColor="bg-gradient-to-br from-green-500 to-teal-600"
          onClick={() => setView('quiz')}
        />
        <FeatureCard
          title="Smart Notes"
          description="Access curated notes, search for topics, and keep your learning organized."
          icon={<NotesIcon className="w-8 h-8 text-white" />}
          bgColor="bg-gradient-to-br from-purple-500 to-pink-600"
          onClick={() => setView('notes')}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold mb-4">Recent Topics</h2>
          <ul className="space-y-3">
            <RecentItem text="Big O Notation in Algorithms" />
            <RecentItem text="Newton's First Law of Motion" />
            <RecentItem text="Understanding Functional Groups in Chemistry" />
          </ul>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold mb-4">Recommended For You</h2>
          <ul className="space-y-3">
            <RecommendationItem text="Take a quiz on 'Calculus'" onClick={() => setView('quiz')} />
            <RecommendationItem text="Review your notes on 'Data Structures'" onClick={() => setView('notes')} />
            <RecommendationItem text="Ask the AI Tutor about 'Quantum Physics'" onClick={() => setView('chatbot')} />
          </ul>
        </Card>
      </div>
    </div>
  );
};

const FeatureCard: React.FC<{ title: string; description: string; icon: React.ReactNode; bgColor: string; onClick: () => void; }> = ({ title, description, icon, bgColor, onClick }) => (
  <div onClick={onClick} className={`p-6 rounded-xl text-white flex flex-col justify-between h-48 cursor-pointer transition-transform hover:scale-105 ${bgColor}`}>
    <div>
      <div className="mb-2">{icon}</div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-sm opacity-90 mt-1">{description}</p>
    </div>
  </div>
);

const RecentItem: React.FC<{ text: string }> = ({ text }) => (
  <li className="flex items-center justify-between p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700/50">
    <span>{text}</span>
    <ArrowRightIcon className="w-5 h-5 text-gray-400" />
  </li>
);

const RecommendationItem: React.FC<{ text: string; onClick: () => void }> = ({ text, onClick }) => (
  <li onClick={onClick} className="flex items-center justify-between p-2 rounded-md cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700/50">
    <span className="text-primary dark:text-primary-light">{text}</span>
    <button className="text-xs font-semibold text-primary dark:text-primary-light">Start</button>
  </li>
);

export default Dashboard;
