import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChatMessage, LanguageCode, LANGUAGES, User, ChatSession } from '../types';
import { streamChatResponse } from '../services/geminiService';
import Button from './shared/Button';
import { SendIcon, PaperclipIcon, LoaderIcon, UserIcon, BotIcon, ThumbUpIcon, ThumbDownIcon, MicrophoneIcon, SpeakerOnIcon, SpeakerOffIcon, GlobeIcon, PlusIcon, TrashIcon, CameraIcon } from './Icons';
// import { GenerateContentResponse } from '@google/genai';

// Add type definitions for the Web Speech API
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  onresult: (event: any) => void;
  onend: (event: Event) => void;
  onerror: (event: any) => void;
  onstart: (event: Event) => void;
}
declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);
  useEffect(() => { ref.current = value; });
  return ref.current;
}

interface ChatbotProps {
  user: User;
}

const Chatbot: React.FC<ChatbotProps> = ({ user }) => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [language, setLanguage] = useState<LanguageCode>('en-US');
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const prevIsListening = usePrevious(isListening);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);

  // Ref to store the text that was already in the input when speech started
  const baseInputRef = useRef<string>('');

  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const retryCountRef = useRef(0); // Track retries for no-speech

  const chatHistoryKey = `chatHistory_${user.id}`;

  const activeSession = sessions.find(s => s.id === activeSessionId);
  const messages = activeSession?.messages || [];

  // Load sessions from localStorage
  useEffect(() => {
    try {
      const storedSessions = localStorage.getItem(chatHistoryKey);
      if (storedSessions) {
        const parsedSessions = JSON.parse(storedSessions) as ChatSession[];
        setSessions(parsedSessions);
        if (parsedSessions.length > 0) {
          setActiveSessionId(parsedSessions[0].id);
        } else {
          startNewChat();
        }
      } else {
        startNewChat();
      }
    } catch (e) {
      console.error("Failed to load chat history:", e);
      startNewChat();
    }
  }, [chatHistoryKey]);

  // Save sessions to localStorage
  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem(chatHistoryKey, JSON.stringify(sessions));
    }
  }, [sessions, chatHistoryKey]);

  // Initialize Voices
  useEffect(() => {
    const updateVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      setAvailableVoices(voices);
    };

    updateVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  const startNewChat = () => {
    const newSession: ChatSession = {
      id: `session-${Date.now()}`,
      title: 'New Chat',
      messages: [],
      createdAt: Date.now(),
    };
    setSessions(prev => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
  };

  const deleteSession = (sessionId: string) => {
    setSessions(prev => prev.filter(s => s.id !== sessionId));
    if (activeSessionId === sessionId) {
      const remainingSessions = sessions.filter(s => s.id !== sessionId);
      setActiveSessionId(remainingSessions.length > 0 ? remainingSessions[0].id : null);
      if (remainingSessions.length === 0) {
        startNewChat();
      }
    }
  };

  const updateMessages = (updater: (prevMessages: ChatMessage[]) => ChatMessage[]) => {
    setSessions(prevSessions =>
      prevSessions.map(session =>
        session.id === activeSessionId
          ? { ...session, messages: updater(session.messages) }
          : session
      )
    );
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    // Speech Recognition setup
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.error("Speech Recognition not supported in this browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => {
      console.log("Voice recognition started");
      setIsListening(true);
      setError(null);
      retryCountRef.current = 0; // Reset retries on success start
    };

    recognition.onresult = (event) => {
      console.log("Voice recognition result received", event.results);
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        transcript += event.results[i][0].transcript;
      }

      console.log("Transcript:", transcript);
      if (transcript) {
        setInput(`${baseInputRef.current} ${transcript}`.trim());
      }
    };

    recognition.onend = () => {
      console.log("Voice recognition ended");
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);

      if (event.error === 'no-speech') {
        if (retryCountRef.current < 2) {
          console.log(`No speech detected, retrying... (${retryCountRef.current + 1}/2)`);
          retryCountRef.current += 1;
          try {
            // Small delay to prevent tight loops
            setTimeout(() => recognition.start(), 100);
          } catch (e) {
            console.error("Retry failed:", e);
            setIsListening(false);
          }
          return; // Don't stop listening
        }
        setError("No speech detected. Please check your microphone.");
      } else if (event.error === 'not-allowed') {
        setError("Microphone access denied. Please allow permission.");
      } else {
        setError(`Voice Error: ${event.error}`);
      }
      setIsListening(false);
    };
    recognitionRef.current = recognition;
  }, []);

  useEffect(() => {
    if (recognitionRef.current) recognitionRef.current.lang = language;
  }, [language]);

  const startCamera = () => {
    setIsCameraOpen(true);
  };

  const stopCamera = () => {
    setIsCameraOpen(false);
  };

  useEffect(() => {
    let stream: MediaStream | null = null;

    const initCamera = async () => {
      if (isCameraOpen) {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (err) {
          console.error("Error accessing camera:", err);
          setError("Could not access camera. Please allow permissions.");
          setIsCameraOpen(false);
        }
      } else {
        // Cleanup when camera closes
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
          streamRef.current = null;
        }
      }
    };

    initCamera();

    return () => {
      // Cleanup on unmount or before re-running
      if (streamRef.current && !isCameraOpen) { // Only stop if closing, or strictly on unmount
        // Actually, if we just toggle isCameraOpen, the effect runs again.
        // We rely on the 'else' block above for normal close.
        // This return cleanup is safety for component unmount.
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [isCameraOpen]);

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setImagePreview(dataUrl);

        // Convert base64 to File object
        fetch(dataUrl)
          .then(res => res.blob())
          .then(blob => {
            const file = new File([blob], "camera_capture.jpg", { type: "image/jpeg" });
            setImageFile(file);
          });

        stopCamera();
      }
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const speakMessage = (text: string, messageId: string) => {
    // Toggle logic: stop if already speaking this message
    if (speakingMessageId === messageId) {
      window.speechSynthesis.cancel();
      setSpeakingMessageId(null);
      return;
    }

    window.speechSynthesis.cancel(); // Stop any other speech

    // Simple Language Detection to override interface language if content is clearly different
    const kannadaRegex = /[\u0C80-\u0CFF]/;
    const hindiRegex = /[\u0900-\u097F]/;
    let targetLang = language; // Default to selected interface language

    if (kannadaRegex.test(text)) targetLang = 'kn-IN';
    else if (hindiRegex.test(text)) targetLang = 'hi-IN';

    // Create utterance
    const utterance = new SpeechSynthesisUtterance(text);

    // Attempt to find a voice that matches the target language
    const targetLangPrefix = targetLang.split('-')[0];

    // Prefer exact match, then prefix match
    const specificVoice = availableVoices.find(v => v.lang === targetLang);
    const generalVoice = availableVoices.find(v => v.lang.startsWith(targetLangPrefix));

    if (specificVoice) {
      utterance.voice = specificVoice;
    } else if (generalVoice) {
      utterance.voice = generalVoice;
    }
    // If no matching voice found, it will use the default voice but we still set lang

    utterance.lang = targetLang;

    utterance.onstart = () => setSpeakingMessageId(messageId);
    utterance.onend = () => setSpeakingMessageId(null);
    utterance.onerror = (e) => {
      console.error("TTS Error", e);
      setSpeakingMessageId(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  const getLocalResponse = (text: string): string | null => {
    const lower = text.toLowerCase().trim();
    if (['hi', 'hello', 'hey', 'greetings', 'namaste'].some(w => lower === w || lower.startsWith(w + ' '))) {
      return "Hello! I am EduBot. How can I help you with your studies today?";
    }
    if (lower.includes('who are you') || lower.includes('what are you')) {
      return "I am an AI Tutor designed to help students learn Science, Math, and more!";
    }
    if (lower.includes('thank') || lower.includes('thanks')) {
      return "You're welcome! Happy learning.";
    }
    if (lower.includes('bye') || lower.includes('goodbye')) {
      return "Goodbye! Keep studying hard!";
    }
    return null;
  };

  const handleSendMessage = useCallback(async () => {
    const trimmedInput = input.trim();
    if ((!trimmedInput && !imageFile) || !activeSessionId) return;

    if (isListening) recognitionRef.current?.stop();
    setIsLoading(true);
    setError(null);

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: trimmedInput,
      image: imagePreview || undefined,
    };

    updateMessages(prev => [...prev, userMessage]);

    if (messages.length === 0 && trimmedInput) {
      setSessions(prev => prev.map(s => s.id === activeSessionId ? { ...s, title: trimmedInput.substring(0, 30) } : s));
    }

    setInput('');
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";

    // 1. Try Local Response first (Save API quota! & Works Offline)
    if (!imageFile) {
      const localReply = getLocalResponse(trimmedInput);
      if (localReply) {
        // Simulate short delay for natural feel
        setTimeout(() => {
          updateMessages(prev => [...prev, { id: (Date.now() + 1).toString(), sender: 'ai', text: localReply }]);
          setIsLoading(false);
        }, 600);
        return;
      }
    }

    const history = messages.map(msg => {
      const parts: any[] = [];
      if (msg.text) parts.push({ text: msg.text });
      if (msg.image) {
        try {
          const [meta, base64Data] = msg.image.split(',');
          const mimeType = meta.match(/data:(.*);base64/)?.[1];
          if (mimeType && base64Data) {
            parts.push({ inlineData: { mimeType, data: base64Data } });
          }
        } catch (e) { console.error("Error parsing image data from history:", e); }
      }
      return { role: msg.sender === 'user' ? 'user' : 'model', parts };
    });

    let imageBase64: string | undefined, imageType: string | undefined;
    if (imageFile) {
      const result = await new Promise<{ base64: string; type: string }>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve({ base64: (reader.result as string).split(',')[1], type: imageFile.type });
        reader.readAsDataURL(imageFile);
      });
      imageBase64 = result.base64;
      imageType = result.type;
    }

    try {
      const stream = await streamChatResponse(history, trimmedInput, language, imageBase64, imageType);

      let aiResponseText = '';
      const aiMessageId = (Date.now() + 1).toString();
      updateMessages(prev => [...prev, { id: aiMessageId, sender: 'ai', text: '' }]);

      for await (const chunk of stream) {
        // In the new SDK, text is a method, not a property. 
        // We cast to any or the correct type EnhancedGenerateContentResponse to avoid build errors if types aren't fully resolved.
        const textChunk = typeof (chunk as any).text === 'function' ? (chunk as any).text() : (chunk as any).text;
        if (textChunk) {
          aiResponseText += textChunk;
          setSessions(prev => prev.map(s => s.id === activeSessionId ? { ...s, messages: s.messages.map(m => m.id === aiMessageId ? { ...m, text: aiResponseText } : m) } : s));
        }
      }
      // Automatic TTS removed
      // Automatic TTS removed
    } catch (err: any) {
      let errorText = 'Sorry, I encountered an error. Please try again.';

      // Handle Rate Limit / Quota Exceeded / Network Error specific to Chat
      if (err.message?.includes('429') || err.message?.includes('Quota') || err.message?.includes('Failed to fetch')) {
        errorText = "⚠️ **API Limit Reached**\n\nI'm currently unable to access my brain due to high traffic (Quota Exceeded).\n\nPlease try again later, or use the **Practice Quiz** feature which works offline!";
        setError(null); // Be silent about the technical error, we handled it nicely in the chat.
      } else {
        setError(err.message || 'An error occurred.'); // Keep technical error for other unknown issues
      }

      updateMessages(prev => [...prev, { id: (Date.now() + 1).toString(), sender: 'ai', text: errorText }]);
    } finally {
      setIsLoading(false);
    }
  }, [input, imageFile, imagePreview, activeSessionId, messages, isListening, language, availableVoices]);

  useEffect(() => {
    if (prevIsListening && !isListening && input.trim()) {
      handleSendMessage();
    }
  }, [isListening, prevIsListening, input, handleSendMessage]);

  const handleToggleListening = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      // Don't clear input, just set the base ref
      baseInputRef.current = input;
      setError(null);
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error("Failed to start recognition:", e);
      }
    }
  };

  // Mobile Sidebar logic
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Import MenuIcon (SVG inline merely for safe replacement if import fails, but ideally imported)
  const MenuIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
  );

  return (
    <div className="flex h-full bg-white dark:bg-gray-800 rounded-xl shadow-lg relative overflow-hidden">
      {/* Camera Modal */}
      {isCameraOpen && (
        <div className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center">
          <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
          <canvas ref={canvasRef} className="hidden" />
          <div className="absolute bottom-8 flex gap-4">
            <Button variant="secondary" onClick={stopCamera}>Cancel</Button>
            <button
              onClick={captureImage}
              className="w-16 h-16 bg-white rounded-full border-4 border-gray-300 shadow-lg hover:bg-gray-100 transition-colors flex items-center justify-center"
              aria-label="Capture Photo"
            >
              <div className="w-12 h-12 bg-red-500 rounded-full"></div>
            </button>
          </div>
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* History Sidebar */}
      <div className={`
          absolute inset-y-0 left-0 z-30 w-64 bg-white dark:bg-gray-800 border-r dark:border-gray-700 flex flex-col transition-transform duration-300 transform 
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:relative md:translate-x-0
      `}>
        {/* ... existing sidebar ... */}
        <div className="p-4 border-b dark:border-gray-700 flex justify-between items-center">
          <Button onClick={startNewChat} className="flex-1">
            <PlusIcon className="w-5 h-5 mr-2" /> New Chat
          </Button>
          <button onClick={() => setIsSidebarOpen(false)} className="ml-2 md:hidden p-2 text-gray-500">
            &times;
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {sessions.map(session => (
            <div
              key={session.id}
              onClick={() => { setActiveSessionId(session.id); setIsSidebarOpen(false); }}
              className={`group flex justify-between items-center p-2 rounded-lg cursor-pointer ${activeSessionId === session.id ? 'bg-primary/20 text-primary dark:text-primary-light' : 'hover:bg-gray-100 dark:hover:bg-gray-700/50'}`}
            >
              <span className="truncate text-sm">{session.title}</span>
              <button onClick={(e) => { e.stopPropagation(); deleteSession(session.id); }} className="p-1 rounded-full opacity-0 group-hover:opacity-100 hover:bg-red-500/20 text-red-500">
                <TrashIcon className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* ... existing header ... */}
        <div className="flex justify-between items-center p-4 border-b dark:border-gray-700">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 -ml-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
            <div>
              <h2 className="text-xl font-bold">AI Tutor</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 hidden sm:block">Ask me anything about your studies!</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <GlobeIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 dark:text-gray-400 pointer-events-none" />
              <select value={language} onChange={(e) => setLanguage(e.target.value as LanguageCode)} className="pl-10 pr-4 py-2 border dark:border-gray-600 rounded-full bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary appearance-none text-sm max-w-[120px] sm:max-w-none truncate">
                {LANGUAGES.map(lang => <option key={lang.code} value={lang.code}>{lang.nativeName}</option>)}
              </select>
            </div>
            {/* Removed Global TTS Toggle */}
          </div>
        </div>
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'ai' && <BotIcon className="w-8 h-8 flex-shrink-0" />}
              <div className={`max-w-md lg:max-w-2xl p-3 rounded-xl ${msg.sender === 'user' ? 'bg-primary text-white rounded-br-none' : 'bg-gray-200 dark:bg-gray-700 rounded-bl-none'}`}>
                {msg.image && (
                  <div className="mb-2">
                    {msg.image.startsWith('data:image') ? (
                      <img src={msg.image} alt="user upload" className="rounded-lg max-h-48" />
                    ) : (
                      <div className="flex items-center gap-2 p-2 bg-white/10 rounded-lg">
                        <PaperclipIcon className="w-5 h-5" />
                        <span className="text-sm opacity-90">Attached File</span>
                      </div>
                    )}
                  </div>
                )}
                <p className="whitespace-pre-wrap">{msg.text}</p>
                {msg.sender === 'ai' && msg.text && (
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      className="p-1 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                      onClick={() => speakMessage(msg.text, msg.id)}
                      title={speakingMessageId === msg.id ? "Stop Reading" : "Read Aloud"}
                      aria-label="Read Aloud"
                    >
                      {speakingMessageId === msg.id ? <SpeakerOffIcon className="w-4 h-4" /> : <SpeakerOnIcon className="w-4 h-4" />}
                    </button>
                    <button className="p-1 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600"><ThumbUpIcon className="w-4 h-4" /></button>
                    <button className="p-1 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600"><ThumbDownIcon className="w-4 h-4" /></button>
                  </div>
                )}
              </div>
              {msg.sender === 'user' && <UserIcon className="w-8 h-8 flex-shrink-0" />}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-end gap-2 justify-start">
              <BotIcon className="w-8 h-8 flex-shrink-0" />
              <div className="max-w-md lg:max-w-2xl p-3 rounded-xl bg-gray-200 dark:bg-gray-700 rounded-bl-none">
                <div className="flex items-center space-x-1">
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></span>
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:0.2s]"></span>
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:0.4s]"></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        {error && <p className="text-red-500 text-sm px-4 text-center pb-2">{error}</p>}
        <div className="p-4 border-t dark:border-gray-700">
          {imagePreview && (
            <div className="relative w-24 h-24 mb-2 border rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              {imageFile?.type.startsWith('image/') ? (
                <img src={imagePreview} alt="preview" className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center p-2 text-center">
                  <PaperclipIcon className="w-8 h-8 text-gray-500 mb-1" />
                  <span className="text-xs text-gray-500 truncate w-20 px-1">{imageFile?.name}</span>
                  <span className="text-[10px] text-gray-400 uppercase">{imageFile?.type.split('/')[1]}</span>
                </div>
              )}
              <button onClick={() => { setImageFile(null); setImagePreview(null); if (fileInputRef.current) fileInputRef.current.value = ""; }} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold text-sm z-10">&times;</button>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => fileInputRef.current?.click()}><PaperclipIcon className="w-5 h-5" /></Button>
            <Button variant="ghost" size="icon" onClick={startCamera}><CameraIcon className="w-5 h-5" /></Button>
            {/* Allow images, PDFs, and text files */}
            <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} accept="image/*,application/pdf,text/*" />
            <Button variant="ghost" size="icon" onClick={handleToggleListening}><MicrophoneIcon className={`w-5 h-5 transition-colors ${isListening ? 'text-red-500 animate-pulse-fast' : 'text-gray-500'}`} /></Button>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => {
                if (isListening) {
                  recognitionRef.current?.stop();
                  setIsListening(false);
                }
                setInput(e.target.value);
                e.target.style.height = 'auto'; // Reset height
                e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`; // Grow up to 120px
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (!isLoading) handleSendMessage();
                }
              }}
              placeholder={isListening ? "Listening..." : "Type a message..."}
              className="flex-1 px-4 py-2 border rounded-xl bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary resize-none overflow-hidden min-h-[42px]"
              disabled={isLoading}
              rows={1}
            />
            <Button size="icon" onClick={handleSendMessage} disabled={isLoading || (!input.trim() && !imageFile)}>{isLoading ? <LoaderIcon className="w-5 h-5 animate-spin" /> : <SendIcon className="w-5 h-5" />}</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;