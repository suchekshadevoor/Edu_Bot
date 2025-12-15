import React, { useState, useMemo, useEffect } from 'react';
import Card from './shared/Card';
import Button from './shared/Button';
import { MOCK_NOTES } from '../constants';
import { Note, User, DownloadedNoteInfo } from '../types';
import { generateNote } from '../services/geminiService';
import { SearchIcon, BookmarkIcon, BrainIcon, LoaderIcon, QuizIcon, DownloadIcon, CheckCircleIcon, SpeakerOnIcon, SpeakerOffIcon } from './Icons';

interface NotesViewProps {
  onStartQuiz: (topic: string) => void;
  user: User;
  noteToOpenId: string | null;
  onNoteOpened: () => void;
}

const NotesView: React.FC<NotesViewProps> = ({ onStartQuiz, user, noteToOpenId, onNoteOpened }) => {
  const [notes, setNotes] = useState<Note[]>(MOCK_NOTES);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStandard, setSelectedStandard] = useState('all');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedNote, setSelectedNote] = useState<Note | null>(notes.length > 0 ? notes[0] : null);
  const [downloadedNotes, setDownloadedNotes] = useState<DownloadedNoteInfo[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [downloadingNoteId, setDownloadingNoteId] = useState<string | null>(null);

  // State for note generation
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationTopic, setGenerationTopic] = useState('');
  const [generationStandard, setGenerationStandard] = useState('10');
  const [generationSubject, setGenerationSubject] = useState('Science');
  const [generationError, setGenerationError] = useState<string | null>(null);

  const downloadedNotesKey = `downloadedNotesInfo_${user.id}`;

  useEffect(() => {
    try {
      const storedNotes = localStorage.getItem(downloadedNotesKey);
      if (storedNotes) {
        setDownloadedNotes(JSON.parse(storedNotes));
      }
    } catch (error) {
      console.error("Failed to parse downloaded notes from localStorage", error);
    }
  }, [downloadedNotesKey]);

  useEffect(() => {
    if (noteToOpenId) {
      const noteToOpen = notes.find(n => n.id === noteToOpenId);
      if (noteToOpen) {
        setSelectedNote(noteToOpen);
      }
      onNoteOpened(); // Reset the trigger state
    }
  }, [noteToOpenId, notes, onNoteOpened]);

  useEffect(() => {
    localStorage.setItem(downloadedNotesKey, JSON.stringify(downloadedNotes));
  }, [downloadedNotes, downloadedNotesKey]);

  // Cleanup handled in stopSpeech and mount effect
  // Also stop speech when a new note is selected is handled by the dependency on selectedNote in the main effect below.


  const { standards, subjects } = useMemo(() => {
    const uniqueStandards = [...new Set(notes.map(note => note.standard))].sort((a, b) => a - b);
    const uniqueSubjects = [...new Set(notes.map(note => note.subject))];
    return { standards: uniqueStandards, subjects: uniqueSubjects };
  }, [notes]);

  const filteredNotes = useMemo(() => {
    let currentNotes = notes;

    if (selectedStandard !== 'all') {
      currentNotes = currentNotes.filter(note => note.standard === parseInt(selectedStandard));
    }

    if (selectedSubject !== 'all') {
      currentNotes = currentNotes.filter(note => note.subject === selectedSubject);
    }

    if (searchTerm) {
      currentNotes = currentNotes.filter(note =>
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.topic.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return currentNotes;
  }, [searchTerm, selectedStandard, selectedSubject, notes]);

  useEffect(() => {
    if (selectedNote && !filteredNotes.find(n => n.id === selectedNote.id)) {
      setSelectedNote(filteredNotes.length > 0 ? filteredNotes[0] : null);
    }
    else if (!selectedNote && filteredNotes.length > 0) {
      setSelectedNote(filteredNotes[0]);
    }
  }, [filteredNotes, selectedNote]);


  const handleGenerateNote = async () => {
    if (!generationTopic || !generationStandard || !generationSubject) {
      setGenerationError("Please fill in all fields to generate a note.");
      return;
    }
    setGenerationError(null);
    setIsGenerating(true);

    try {
      const generatedContent = await generateNote(generationTopic, generationStandard, generationSubject);
      const newNote: Note = {
        id: `gen-${Date.now()}`,
        title: generatedContent.title,
        content: generatedContent.content,
        topic: generationTopic,
        standard: parseInt(generationStandard),
        subject: generationSubject,
      };
      setNotes(prevNotes => [newNote, ...prevNotes]);
      setSelectedNote(newNote);
      setGenerationTopic('');
    } catch (error: any) {
      setGenerationError(error.message || "An unexpected error occurred.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadNote = (note: Note) => {
    if (!note || downloadingNoteId === note.id) return;

    setDownloadingNoteId(note.id);

    setTimeout(() => {
      const noteContentForFile = `# ${note.title}\n\n**Standard:** ${note.standard}\n**Subject:** ${note.subject}\n**Topic:** ${note.topic}\n\n---\n\n${note.content}`;
      const blob = new Blob([noteContentForFile], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      const fileName = `${note.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.md`;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      const newDownloadInfo: DownloadedNoteInfo = {
        id: note.id,
        title: note.title,
        subject: note.subject,
        standard: note.standard,
        downloadedAt: Date.now(),
      };

      setDownloadedNotes(prev => [...prev.filter(n => n.id !== note.id), newDownloadInfo]);
      setDownloadingNoteId(null);
    }, 500);
  };

  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  // State for tracking which logic is currently active (local or online)
  const [isPlayingOnline, setIsPlayingOnline] = useState(false);

  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
    };

    loadVoices();

    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    return () => {
      stopSpeech();
    };
  }, []);

  // Cleanup speech when the selected note changes
  useEffect(() => {
    stopSpeech();
  }, [selectedNote]);


  const stopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsSpeaking(false);
    setIsPlayingOnline(false);
  };

  // Helper to strip markdown for better speech
  const stripMarkdown = (text: string) => {
    return text
      .replace(/#{1,6} /g, '') // Remove headers
      .replace(/\*\*/g, '')    // Remove bold
      .replace(/\*/g, '')      // Remove italics
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Remove links
      .replace(/`/g, '')       // Remove code blocks
      .replace(/\n\n/g, '. ')  // Replace paragraph breaks with full stop
      .replace(/\n/g, ' ');    // Replace line breaks with space
  };

  const detectLanguage = (text: string) => {
    const kannadaRegex = /[\u0C80-\u0CFF]/;
    const hindiRegex = /[\u0900-\u097F]/;
    if (kannadaRegex.test(text)) return 'kn-IN';
    if (hindiRegex.test(text)) return 'hi-IN';
    return 'en-US';
  };

  const playOnlineTTS = (text: string, lang: string) => {
    // Stop any existing playback first
    stopSpeech();

    // We set this true immediately to show feedback, but might revert if error
    setIsSpeaking(true);
    setIsPlayingOnline(true);

    const cleanText = stripMarkdown(text).substring(0, 200); // 200 char limit for free API

    const audio = new Audio();
    const encodedText = encodeURIComponent(cleanText);
    // Use 'tw-ob' client which is often more permissive, and include ttsspeed
    audio.src = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&q=${encodedText}&tl=${lang}&ttsspeed=1`;

    audio.onended = () => {
      setIsSpeaking(false);
      setIsPlayingOnline(false);
    };

    audio.onerror = (e) => {
      console.error("Online TTS error", e);
      setIsSpeaking(false);
      setIsPlayingOnline(false);

      const isIndian = lang.includes('kn') || lang.includes('hi');
      let msg = "Could not play audio. Please check your internet connection.";
      if (isIndian) {
        msg = "Online voice failed. To hear this note, please install the 'Kannada' or 'Hindi' language pack in your device settings (Settings > Time & Language > Speech).";
      }
      alert(msg);
    };

    audioRef.current = audio;

    audio.play().catch(error => {
      console.error("Playback prevented", error);
      setIsSpeaking(false);
      setIsPlayingOnline(false);
    });
  };

  const handleToggleSpeech = () => {
    if (!selectedNote) return;

    if (isSpeaking) {
      stopSpeech();
      try {
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        if (audioRef.current) audioRef.current.pause();
      } catch (e) { }
      return;
    }

    const cleanText = stripMarkdown(selectedNote.content);
    const detectedLang = detectLanguage(selectedNote.content);

    // If we detected a specific Indian language, we prefer that
    let targetLang = detectedLang;

    // Fallback logic if detection gave English but subject says otherwise 
    // (useful if content is short or transliterated, though unlikely to help TTS much)
    if (targetLang === 'en-US') {
      if (selectedNote.subject === 'Kannada' || selectedNote.subject.includes('Kannada')) {
        targetLang = 'kn-IN';
      } else if (selectedNote.subject === 'Hindi' || selectedNote.subject.includes('Hindi')) {
        targetLang = 'hi-IN';
      }
    }

    const targetOnlineOne = targetLang.startsWith('kn') ? 'kn' : targetLang.startsWith('hi') ? 'hi' : 'en';

    console.log(`Starting TTS. Detected: ${detectedLang}, Target: ${targetLang}, OnlineCode: ${targetOnlineOne}`);

    // Attempt 1: Local Speech Synthesis
    if ('speechSynthesis' in window) {
      let currentVoices = voices;
      if (currentVoices.length === 0) {
        currentVoices = window.speechSynthesis.getVoices();
        setVoices(currentVoices);
      }

      // Try to find a voice
      const exactVoice = currentVoices.find(v => v.lang === targetLang);
      const partialVoice = currentVoices.find(v => v.lang.startsWith(targetLang.split('-')[0]));

      // Some devices have voices named "Kannada" but lang code might differ or be generic
      const nameVoice = currentVoices.find(v =>
        v.name.toLowerCase().includes(targetOnlineOne === 'kn' ? 'kannada' : targetOnlineOne === 'hi' ? 'hindi' : 'english')
      );

      const voiceToUse = exactVoice || partialVoice || nameVoice;

      if (voiceToUse) {
        console.log("Using local voice:", voiceToUse.name);
        speakLocal(cleanText, targetLang, voiceToUse);
        return;
      }

      // If no specific voice found, TRY generic local first. 
      // Windows/Chrome often handles "unknown" voices if the lang is set correctly.
      console.log("No specific voice found, trying generic local first:", targetLang);
      speakLocal(cleanText, targetLang, undefined);

      // Note: We cannot easily detect if 'speakLocal' failed silently here without complex timeout logic.
      // But 'onerror' in speakLocal will catch some errors and trigger online fallback.
    } else {
      // No synthesis API, use online
      console.log("No SpeechSynthesis API, using online.");
      playOnlineTTS(selectedNote.content, targetOnlineOne);
    }
  };

  const speakLocal = (text: string, lang: string, voice?: SpeechSynthesisVoice) => {
    // stopSpeech(); // Avoid recursion or clearing refs too early?
    // Actually we should just cancel synthesis here.
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    if (voice) utterance.voice = voice;
    utterance.lang = lang;

    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
    };

    utterance.onerror = (e) => {
      console.error("Local TTS error", e);
      setIsSpeaking(false);
      // Fallback
      if (e.elapsedTime < 100) {
        const targetOnline = lang.startsWith('kn') ? 'kn' : lang.startsWith('hi') ? 'hi' : 'en';
        playOnlineTTS(text, targetOnline);
      }
    };

    window.speechSynthesis.speak(utterance);
    // setIsSpeaking(true); // Handled in onstart
  };

  // Mobile responsive logic
  const [showMobileDetail, setShowMobileDetail] = useState(false);

  useEffect(() => {
    if (selectedNote) {
      setShowMobileDetail(true);
    }
  }, [selectedNote]);

  const handleBackToList = () => {
    setShowMobileDetail(false);
    // Optional: deselect note if you want to reset state completely, 
    // but keeping it selected is fine for keeping state when returning.
  };

  // New Icon import needed for back button: ArrowLeftIcon (make sure to import it at top)
  // We'll trust the user imports it or we add it to the import list in a separate edit if needed.
  // Actually, let's update the import in a separate block or assume it's there. 
  // Wait, I can't update imports in the same ReplaceFileContent call easily if lines are far apart.
  // I will assume `Icons.tsx` exports it, but I need to import it in `NotesView.tsx`.
  // I'll assume the import is added in a subsequent chunk or I'll do a MultiReplace.

  const isDownloaded = (noteId: string) => downloadedNotes.some(n => n.id === noteId);

  return (
    <div className="flex flex-col md:flex-row h-full gap-6 relative">
      <div className={`w-full md:w-1/3 flex-shrink-0 flex flex-col transition-all duration-300 ${showMobileDetail ? 'hidden md:flex' : 'flex'}`}>
        <Card className="mb-6">
          <h3 className="text-lg font-semibold mb-3 flex items-center">
            <BrainIcon className="w-5 h-5 mr-2 text-primary dark:text-primary-light" />
            Generate New Note
          </h3>
          <div className="space-y-3">
            <div>
              <label htmlFor="gen-topic" className="text-sm font-medium text-gray-700 dark:text-gray-300">Topic</label>
              <input
                id="gen-topic"
                type="text"
                value={generationTopic}
                onChange={(e) => setGenerationTopic(e.target.value)}
                placeholder="e.g., Photosynthesis"
                className="w-full mt-1 pl-3 pr-3 py-2 border rounded-lg bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <label htmlFor="gen-std" className="text-sm font-medium text-gray-700 dark:text-gray-300">Standard</label>
                <select
                  id="gen-std"
                  value={generationStandard}
                  onChange={(e) => setGenerationStandard(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border rounded-lg bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {Array.from({ length: 10 }, (_, i) => i + 1).map(std => <option key={std} value={std}>{std}</option>)}
                </select>
              </div>
              <div className="flex-1">
                <label htmlFor="gen-subject" className="text-sm font-medium text-gray-700 dark:text-gray-300">Subject</label>
                <input
                  id="gen-subject"
                  type="text"
                  value={generationSubject}
                  onChange={(e) => setGenerationSubject(e.target.value)}
                  placeholder="e.g., Science"
                  className="w-full mt-1 pl-3 pr-3 py-2 border rounded-lg bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
            <Button onClick={handleGenerateNote} disabled={isGenerating} className="w-full">
              {isGenerating ? <><LoaderIcon className="w-5 h-5 animate-spin mr-2" /> Generating...</> : 'Generate Note'}
            </Button>
            {generationError && <p className="text-red-500 text-xs text-center mt-2">{generationError}</p>}
          </div>
        </Card>

        <Card className="flex-1 flex flex-col">
          <h2 className="text-2xl font-bold mb-4">Your Notes</h2>
          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Search notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          <div className="flex gap-2 mb-4">
            <select
              value={selectedStandard}
              onChange={(e) => setSelectedStandard(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Standards</option>
              {standards.map(std => <option key={std} value={std}>Standard {std}</option>)}
            </select>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Subjects</option>
              {subjects.map(sub => <option key={sub} value={sub}>{sub}</option>)}
            </select>
          </div>
          <ul className="overflow-y-auto flex-1 space-y-2">
            {filteredNotes.length > 0 ? filteredNotes.map(note => (
              <li
                key={note.id}
                onClick={() => setSelectedNote(note)}
                className={`p-3 rounded-lg cursor-pointer transition-colors flex justify-between items-center ${selectedNote?.id === note.id
                  ? 'bg-primary/20 text-primary dark:text-primary-light'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700/50'
                  }`}
              >
                <div>
                  <h3 className="font-semibold">{note.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Std {note.standard} - {note.subject}</p>
                </div>

                <div className="flex-shrink-0 ml-2">
                  {downloadingNoteId === note.id ? (
                    <LoaderIcon className="w-5 h-5 text-gray-500 animate-spin" />
                  ) : isDownloaded(note.id) ? (
                    <CheckCircleIcon className="w-5 h-5 text-green-500" />
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownloadNote(note);
                      }}
                      className="p-1 rounded-full text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-primary"
                      aria-label={`Download note: ${note.title}`}
                    >
                      <DownloadIcon className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </li>
            )) : <p className="text-gray-500 text-center mt-4">No notes found.</p>}
          </ul>
        </Card>
      </div>

      <div className={`flex-1 transition-all duration-300 ${showMobileDetail ? 'flex' : 'hidden md:flex'}`}>
        <Card className="h-full w-full">
          {selectedNote ? (
            <div className="prose dark:prose-invert max-w-none h-full flex flex-col">
              <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-4">
                <div className="w-full">
                  <div className="flex items-center gap-2 mb-1">
                    {/* Mobile Back Button */}
                    <button
                      onClick={handleBackToList}
                      className="md:hidden p-1 -ml-2 text-gray-600 dark:text-gray-300"
                      aria-label="Back to Notes"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    </button>
                    <h1 className="text-2xl sm:text-3xl font-bold mb-0">{selectedNote.title}</h1>
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm sm:text-base">Standard {selectedNote.standard} / {selectedNote.subject} / {selectedNote.topic}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
                  <Button variant="secondary" size="sm" onClick={handleToggleSpeech}>
                    {isSpeaking ? <SpeakerOffIcon className="w-4 h-4 mr-2" /> : <SpeakerOnIcon className="w-4 h-4 mr-2" />}
                    {isSpeaking ? 'Stop' : 'Listen'}
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => onStartQuiz(selectedNote.topic)}>
                    <QuizIcon className="w-4 h-4 mr-2" />
                    Quiz
                  </Button>
                  {downloadingNoteId === selectedNote.id ? (
                    <Button variant="secondary" size="sm" disabled>
                      <LoaderIcon className="w-4 h-4 mr-2 animate-spin" />
                      Wait
                    </Button>
                  ) : isDownloaded(selectedNote.id) ? (
                    <Button variant="secondary" size="sm" disabled>
                      <CheckCircleIcon className="w-4 h-4 mr-2" />
                      Saved
                    </Button>
                  ) : (
                    <Button variant="secondary" size="sm" onClick={() => handleDownloadNote(selectedNote)}>
                      <DownloadIcon className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                  )}
                </div>
              </div>
              <div className="overflow-y-auto flex-1 whitespace-pre-wrap">
                <p>{selectedNote.content}</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
              {notes.length > 0 ? 'Select a note to view its content.' : 'Generate a new note to get started!'}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default NotesView;