import React, { useState } from 'react';
import { User } from '../types';
import Button from './shared/Button';
import Card from './shared/Card';
import { GraduationCapIcon, GoogleIcon, MailIcon, LockIcon, UserIcon as UserFormIcon } from './Icons';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleGoogleSignIn = () => {
    // Simulate Google Sign-In
    const mockUser: User = {
      id: 'user-google-123',
      name: 'Google User',
      email: 'user@google.com',
    };
    onLogin(mockUser);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate Email/Password Sign-In or Sign-Up
    if (!email || !password || (isSignUp && !name)) {
      alert('Please fill in all fields');
      return;
    }
    const mockUser: User = {
      id: `user-email-${Date.now()}`,
      name: isSignUp ? name : email.split('@')[0],
      email: email,
    };
    onLogin(mockUser);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-dark-background p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center items-center mb-6">
            <GraduationCapIcon className="w-12 h-12 text-primary dark:text-primary-light" />
            <h1 className="ml-3 text-4xl font-bold text-gray-800 dark:text-white">EduBot AI</h1>
        </div>
        <Card className="shadow-2xl">
          <div className="flex border-b dark:border-gray-700">
            <button
              onClick={() => setIsSignUp(false)}
              className={`flex-1 py-3 text-center font-semibold transition-colors ${!isSignUp ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsSignUp(true)}
              className={`flex-1 py-3 text-center font-semibold transition-colors ${isSignUp ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}
            >
              Sign Up
            </button>
          </div>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-center mb-2">{isSignUp ? 'Create an Account' : 'Welcome Back!'}</h2>
            <p className="text-center text-gray-500 dark:text-gray-400 mb-6">{isSignUp ? 'Get started with your learning journey.' : 'Sign in to continue.'}</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignUp && (
                <div className="relative">
                  <UserFormIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
              )}
              <div className="relative">
                <MailIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div className="relative">
                <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                {isSignUp ? 'Create Account' : 'Sign In'}
              </Button>
            </form>

            <div className="my-6 flex items-center">
              <div className="flex-grow border-t dark:border-gray-600"></div>
              <span className="mx-4 text-sm text-gray-500">OR</span>
              <div className="flex-grow border-t dark:border-gray-600"></div>
            </div>

            <Button onClick={handleGoogleSignIn} variant="secondary" className="w-full">
              <GoogleIcon className="w-5 h-5 mr-3" />
              Sign in with Google
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;
