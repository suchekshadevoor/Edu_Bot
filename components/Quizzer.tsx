import React, { useState, useEffect, useRef } from 'react';
import { QuizQuestion, QuizResult, User } from '../types';
import { generateQuiz, getQuizFeedback } from '../services/geminiService';
import { generateMockQuiz } from '../services/fallbackService';
import Button from './shared/Button';
import Card from './shared/Card';
import { CheckCircleIcon, XCircleIcon, ClockIcon, BrainIcon } from './Icons';

type QuizState = 'config' | 'loading' | 'active' | 'results';

interface QuizzerProps {
  initialTopic?: string;
  onQuizFinished?: () => void;
  user: User;
}

const Quizzer: React.FC<QuizzerProps> = ({ initialTopic = '', onQuizFinished, user }) => {
  const [quizState, setQuizState] = useState<QuizState>('config');
  const [topic, setTopic] = useState(initialTopic);
  const [difficulty, setDifficulty] = useState('medium');
  const [quizLanguage, setQuizLanguage] = useState('English');
  const [numQuestions, setNumQuestions] = useState(5);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<QuizResult | null>(null);
  const [feedback, setFeedback] = useState<string>('');
  const [feedbackLoading, setFeedbackLoading] = useState(false);

  const timerRef = useRef<number | null>(null);
  const [time, setTime] = useState(0);

  const handleStartQuiz = async () => {
    if (!topic) {
      setError('Please enter a topic.');
      return;
    }
    setError(null);
    setQuizState('loading');
    try {
      // Small delay to simulate network/processing if instantaneous
      await new Promise(r => setTimeout(r, 500));

      const quizQuestions = await generateQuiz(topic, difficulty, numQuestions, quizLanguage);
      if (quizQuestions.length === 0) throw new Error("AI returned no questions.");

      setQuestions(quizQuestions);
      startQuizSession(quizQuestions);

    } catch (err: any) {
      console.error("Quiz generation failed:", err);

      // Check for Rate Limit or Network Error
      if (err.message.includes('429') || err.message.includes('Quota') || err.message.includes('Failed to fetch')) {
        const fallbackQuestions = generateMockQuiz(topic, numQuestions);
        setQuestions(fallbackQuestions);
        startQuizSession(fallbackQuestions);

        // Show non-intrusive alert or set error state that clears after a bit?
        // Using a persistent error message is safer for transparency
        setError("Notice: API Limit reached. Using Practice Mode (Offline questions).");
        // Don't return, we want to proceed with active state
      } else {
        setError(err.message || 'An unknown error occurred.');
        setQuizState('config');
      }
    }
  };

  const startQuizSession = (qs: QuizQuestion[]) => {
    setUserAnswers(new Array(qs.length).fill(null));
    setCurrentQuestionIndex(0);
    setTime(0);
    setQuizState('active');
  };

  useEffect(() => {
    if (quizState === 'active') {
      timerRef.current = window.setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [quizState]);

  const handleAnswerSelect = (answer: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        handleFinishQuiz(newAnswers);
      }
    }, 500);
  };

  const handleFinishQuiz = async (finalAnswers: string[]) => {
    if (timerRef.current) clearInterval(timerRef.current);

    let correctCount = 0;
    questions.forEach((q, index) => {
      if (finalAnswers[index] === q.correctAnswer) {
        correctCount++;
      }
    });

    const quizResults: QuizResult = {
      score: (correctCount / questions.length) * 100,
      correctAnswers: correctCount,
      totalQuestions: questions.length,
      timeTaken: time,
      userAnswers: finalAnswers,
      questions,
    };
    setResults(quizResults);
    setQuizState('results');

    // Save quiz results to localStorage
    const quizHistoryKey = `quizHistory_${user.id}`;
    try {
      const storedHistory = localStorage.getItem(quizHistoryKey);
      const history = storedHistory ? JSON.parse(storedHistory) : [];
      history.push({ ...quizResults, topic, date: Date.now() });
      localStorage.setItem(quizHistoryKey, JSON.stringify(history));
    } catch (error) {
      console.error("Failed to save quiz history", error);
    }

    // Fetch feedback
    setFeedbackLoading(true);
    const wrongAnswers = questions
      .map((q, i) => ({ q, userAnswer: finalAnswers[i] }))
      .filter(item => item.userAnswer !== item.q.correctAnswer)
      .map(item => ({ question: item.q.question, userAnswer: item.userAnswer, correctAnswer: item.q.correctAnswer }));

    if (wrongAnswers.length > 0) {
      try {
        const aiFeedback = await getQuizFeedback(topic, wrongAnswers);
        setFeedback(aiFeedback);
      } catch (err: any) {
        setFeedback("Could not load feedback at this time.");
      }
    } else {
      setFeedback("Excellent work! You got everything correct. Keep up the great work!");
    }
    setFeedbackLoading(false);
  };

  const resetQuiz = () => {
    setQuizState('config');
    setTopic('');
    setQuestions([]);
    setResults(null);
    setError(null);
    setFeedback('');
    onQuizFinished?.();
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (quizState === 'config' || quizState === 'loading') {
    return (
      <Card className="max-w-xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-6">Create Your Quiz</h2>
        <div className="space-y-4">
          <div>
            <label htmlFor="topic" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Topic</label>
            <input type="text" id="topic" value={topic} onChange={e => setTopic(e.target.value)} placeholder="e.g., Quantum Physics" className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary bg-white dark:bg-gray-700" />
          </div>
          <div>
            <label htmlFor="difficulty" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Difficulty</label>
            <select id="difficulty" value={difficulty} onChange={e => setDifficulty(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-primary focus:border-primary rounded-md bg-white dark:bg-gray-700">
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
          <div>
            <label htmlFor="language" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Language</label>
            <select id="language" value={quizLanguage} onChange={e => setQuizLanguage(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-primary focus:border-primary rounded-md bg-white dark:bg-gray-700">
              <option value="English">English</option>
              <option value="Kannada">Kannada</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>
          <div>
            <label htmlFor="numQuestions" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Number of Questions: {numQuestions}</label>
            <input type="range" id="numQuestions" min="3" max="10" value={numQuestions} onChange={e => setNumQuestions(parseInt(e.target.value))} className="mt-1 w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-600" />
          </div>
        </div>
        {error && <p className="text-red-500 text-sm mt-4">{error}</p>}
        <Button onClick={handleStartQuiz} disabled={quizState === 'loading'} className="w-full mt-6">
          {quizState === 'loading' ? 'Generating Quiz...' : 'Start Quiz'}
        </Button>
      </Card>
    );
  }

  if (quizState === 'active' && questions.length > 0) {
    const currentQuestion = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

    return (
      <Card className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm font-medium">Question {currentQuestionIndex + 1} of {questions.length}</p>
          <div className="flex items-center space-x-2 text-sm">
            <ClockIcon className="w-5 h-5" />
            <span>{formatTime(time)}</span>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 mb-6">
          <div className="bg-primary h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
        </div>
        <h3 className="text-xl font-semibold mb-6">{currentQuestion.question}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(option)}
              className="p-4 border rounded-lg text-left transition-colors duration-200 hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600"
            >
              {option}
            </button>
          ))}
        </div>
      </Card>
    );
  }

  if (quizState === 'results' && results) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <h2 className="text-3xl font-bold text-center mb-4">Quiz Results</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-3xl font-bold text-primary dark:text-primary-light">{results.score.toFixed(0)}%</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Score</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-green-500">{results.correctAnswers}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Correct</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-red-500">{results.totalQuestions - results.correctAnswers}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Incorrect</p>
            </div>
            <div>
              <p className="text-3xl font-bold">{formatTime(results.timeTaken)}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Time</p>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-xl font-semibold mb-4 flex items-center"><BrainIcon className="w-6 h-6 mr-2 text-primary dark:text-primary-light" /> AI Feedback</h3>
          {feedbackLoading ? (
            <p>Generating feedback...</p>
          ) : (
            <div className="prose dark:prose-invert max-w-none text-sm">{feedback}</div>
          )}
        </Card>

        <Card>
          <h3 className="text-xl font-semibold mb-4">Review Your Answers</h3>
          <div className="space-y-4">
            {results.questions.map((q, index) => (
              <div key={index} className="p-4 rounded-lg border dark:border-gray-700">
                <p className="font-semibold">{index + 1}. {q.question}</p>
                <p className={`mt-2 flex items-center text-sm ${results.userAnswers[index] === q.correctAnswer ? 'text-green-600' : 'text-red-600'}`}>
                  {results.userAnswers[index] === q.correctAnswer ? <CheckCircleIcon className="w-5 h-5 mr-2" /> : <XCircleIcon className="w-5 h-5 mr-2" />}
                  Your answer: {results.userAnswers[index]}
                </p>
                {results.userAnswers[index] !== q.correctAnswer && (
                  <p className="mt-1 flex items-center text-sm text-green-600">
                    <CheckCircleIcon className="w-5 h-5 mr-2" />
                    Correct answer: {q.correctAnswer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </Card>
        <div className="text-center">
          <Button onClick={resetQuiz}>Take Another Quiz</Button>
        </div>
      </div>
    );
  }

  return null;
};

export default Quizzer;