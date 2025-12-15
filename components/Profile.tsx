import React, { useState, useEffect } from 'react';
import { User, DownloadedNoteInfo, ChatSession } from '../types';
import Card from './shared/Card';
import Button from './shared/Button';
import { NotesIcon, QuizIcon, LogoutIcon, ChatIcon, BookOpenIcon } from './Icons';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  // FIX: Added onOpenNote to the props interface to allow opening a note from the history.
  onOpenNote: (noteId: string) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout, onOpenNote }) => {
    const [downloadHistory, setDownloadHistory] = useState<DownloadedNoteInfo[]>([]);
    const [quizzesTaken, setQuizzesTaken] = useState(0);
    const [averageScore, setAverageScore] = useState(0);
    const [chatSessions, setChatSessions] = useState(0);

    useEffect(() => {
        // Load Download History
        const downloadedNotesKey = `downloadedNotesInfo_${user.id}`;
        try {
            const storedHistory = localStorage.getItem(downloadedNotesKey);
            if (storedHistory) {
                const parsedHistory = JSON.parse(storedHistory) as DownloadedNoteInfo[];
                parsedHistory.sort((a, b) => b.downloadedAt - a.downloadedAt);
                setDownloadHistory(parsedHistory);
            }
        } catch (error) {
            console.error("Failed to parse download history from localStorage", error);
        }

        // Load Quiz History and calculate stats
        const quizHistoryKey = `quizHistory_${user.id}`;
        try {
            const storedQuizHistory = localStorage.getItem(quizHistoryKey);
            if (storedQuizHistory) {
                const quizHistory = JSON.parse(storedQuizHistory);
                setQuizzesTaken(quizHistory.length);
                if (quizHistory.length > 0) {
                    const totalScore = quizHistory.reduce((acc: number, curr: any) => acc + curr.score, 0);
                    setAverageScore(Math.round(totalScore / quizHistory.length));
                }
            }
        } catch (error) {
            console.error("Failed to parse quiz history", error);
        }
        
        // Load Chat History
        const chatHistoryKey = `chatHistory_${user.id}`;
        try {
            const storedChatHistory = localStorage.getItem(chatHistoryKey);
            if(storedChatHistory) {
                const chatHistory = JSON.parse(storedChatHistory) as ChatSession[];
                // Filter out empty new chats
                setChatSessions(chatHistory.filter(s => s.messages.length > 0).length);
            }
        } catch (error) {
            console.error("Failed to parse chat history", error);
        }

    }, [user.id]);

    const getInitials = (name: string) => {
        return name.charAt(0).toUpperCase();
    };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center space-x-6">
        <div className="w-24 h-24 bg-gradient-to-tr from-cyan-400 to-blue-600 rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-4xl">{getInitials(user.name)}</span>
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">{user.name}</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{user.email}</p>
        </div>
      </div>
      
      <Card>
        <h2 className="text-xl font-semibold mb-4">Your Activity</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <StatCard icon={<NotesIcon className="w-8 h-8 text-purple-500" />} label="Notes Downloaded" value={downloadHistory.length} />
            <StatCard icon={<QuizIcon className="w-8 h-8 text-green-500" />} label="Quizzes Taken" value={quizzesTaken} />
            <StatCard icon={<QuizIcon className="w-8 h-8 text-blue-500" />} label="Average Score" value={`${averageScore}%`} />
            <StatCard icon={<ChatIcon className="w-8 h-8 text-orange-500" />} label="AI Chats Started" value={chatSessions} />
        </div>
      </Card>
      
      <Card>
        <h2 className="text-xl font-semibold mb-4">Download History</h2>
        <div className="max-h-60 overflow-y-auto pr-2">
            {downloadHistory.length > 0 ? (
                <ul className="space-y-3">
                    {downloadHistory.map(note => (
                        <li 
                            key={note.id} 
                            onClick={() => onOpenNote(note.id)}
                            className="group flex justify-between items-center p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 cursor-pointer hover:bg-primary/10 transition-colors"
                        >
                            <div>
                                <p className="font-semibold">{note.title}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Std {note.standard} - {note.subject}</p>
                            </div>
                            <div className="flex items-center space-x-4">
                                <p className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">{new Date(note.downloadedAt).toLocaleDateString()}</p>
                                <BookOpenIcon className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-gray-500 text-center py-4">You haven't downloaded any notes yet. Visit the Notes section to start!</p>
            )}
        </div>
      </Card>

      <Card>
        <h2 className="text-xl font-semibold mb-4">Account Settings</h2>
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                <input type="text" value={user.name} disabled className="mt-1 w-full p-2 border rounded bg-gray-100 dark:bg-gray-700 opacity-70" />
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                <input type="email" value={user.email} disabled className="mt-1 w-full p-2 border rounded bg-gray-100 dark:bg-gray-700 opacity-70" />
            </div>
        </div>
      </Card>

       <div className="text-center">
          <Button onClick={onLogout} className="bg-red-500 hover:bg-red-600 focus:ring-red-500 text-white">
            <LogoutIcon className="w-5 h-5 mr-2" />
            Logout
          </Button>
        </div>
    </div>
  );
};


const StatCard: React.FC<{icon: React.ReactNode, label: string, value: string | number}> = ({ icon, label, value}) => (
    <div className="p-4 bg-gray-100 dark:bg-gray-700/50 rounded-lg">
        <div className="flex justify-center mb-2">{icon}</div>
        <p className="text-3xl font-bold">{value}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
    </div>
);


export default Profile;