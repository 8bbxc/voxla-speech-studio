import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, Pause, Square, Volume2, Mic, MicOff, Upload,
  Sparkles, Languages, Check, Copy,
  Eye, Settings, AlertCircle, BookOpen, Scaling
} from 'lucide-react';
import './App.css';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  BRAND SVG ICONS (Developer Socials)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const GithubIcon = ({ className = "w-4 h-4", style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 24 24" className={className} style={{ display: 'inline-block', verticalAlign: 'middle', ...style }} fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const InstagramIcon = ({ className = "w-4 h-4", style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 24 24" className={className} style={{ display: 'inline-block', verticalAlign: 'middle', ...style }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const WhatsappIcon = ({ className = "w-4 h-4", style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 24 24" className={className} style={{ display: 'inline-block', verticalAlign: 'middle', ...style }} fill="currentColor">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.488 1.966 14.022 1.01 11.5 1.01c-5.448 0-9.882 4.372-9.886 9.8.001 1.905.516 3.766 1.493 5.434l-.988 3.61 3.791-.986z" />
  </svg>
);

const FolderGitIcon = ({ className = "w-4 h-4", style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 24 24" className={className} style={{ display: 'inline-block', verticalAlign: 'middle', ...style }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
    <circle cx="12" cy="13" r="2"></circle>
    <path d="M12 15v3"></path>
    <path d="M12 9v2"></path>
  </svg>
);

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  PRESETS DATABASE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

interface PresetText {
  id: string;
  label: string;
  lang: string;
  flag: string;
  text: string;
}

const PRESET_TEXTS: PresetText[] = [
  {
    id: 'arabic',
    label: 'العربية الفصحى',
    lang: 'ar',
    flag: '🇸🇦',
    text: 'إنَّ اللغةَ العربيةَ هي إحدى أكثرِ اللغاتِ انتشاراً في العالم، وتتميزُ بجمالِ خطوطِها وبلاغةِ مفرداتِها وسعةِ معانيها. إنها لغةُ الأدبِ والشعرِ والفلسفةِ التي حملتْ إرثاً حضارياً عظيماً عبرَ القرونِ والأجيال.'
  },
  {
    id: 'english',
    label: 'English Tech',
    lang: 'en',
    flag: '🇺🇸',
    text: 'Welcome to Vocalique. This is a premium text-to-speech studio designed to demonstrate the power of browser-based voice synthesis. You can customize the speaking speed, pitch, and voice narrator, and watch as each word is highlighted in real time.'
  },
  {
    id: 'french',
    label: 'Poésie Française',
    lang: 'fr',
    flag: '🇫🇷',
    text: "La vie est une fleur dont l'amour est le miel. C'est le temps que tu as perdu pour ta rose qui rend ta rose si importante. Écoutez la douce mélodie des mots et laissez-vous emporter par la beauté de la langue française."
  },
  {
    id: 'spanish',
    label: 'Español Poético',
    lang: 'es',
    flag: '🇪🇸',
    text: 'El español es un idioma vibrante, lleno de música y pasión. Desde los versos de Federico García Lorca hasta la prosa mágica de Gabriel García Márquez, cada palabra cuenta una historia y pinta un cuadro en la imaginación.'
  }
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  WAVEFORM COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const Waveform = ({ isSpeaking }: { isSpeaking: boolean }) => {
  const [heights, setHeights] = useState<number[]>(Array(28).fill(12));

  useEffect(() => {
    let interval: any;
    if (isSpeaking) {
      interval = setInterval(() => {
        setHeights(Array(28).fill(0).map(() => Math.floor(Math.random() * 75) + 15));
      }, 70);
    } else {
      setHeights(Array(28).fill(12));
    }
    return () => clearInterval(interval);
  }, [isSpeaking]);

  return (
    <div className="waveform-container py-3 bg-black/30 rounded-xl border border-white/5 mb-4 px-4">
      {heights.map((h, i) => (
        <div
          key={i}
          className={`wave-bar ${isSpeaking ? 'speaking' : ''}`}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
};

export default function App() {
  // ── Text States ──
  const [text, setText] = useState<string>(PRESET_TEXTS[1].text);
  const [isEditing, setIsEditing] = useState<boolean>(true);
  
  // ── Speech Synthesis States ──
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>('');
  const [rate, setRate] = useState<number>(1);
  const [pitch, setPitch] = useState<number>(1);
  const [volume, setVolume] = useState<number>(1);
  
  // ── Playback Status ──
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [currentWordIdx, setCurrentWordIdx] = useState<number>(-1);
  const [currentWordLen, setCurrentWordLen] = useState<number>(0);
  
  // ── Dictation (Speech to Text) States ──
  const [isDictating, setIsDictating] = useState<boolean>(false);
  
  // ── Customization & Accessibility ──
  const [isDyslexiaMode, setIsDyslexiaMode] = useState<boolean>(false);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'extra-large'>('normal');
  const [copied, setCopied] = useState<boolean>(false);
  const [focusMode, setFocusMode] = useState<boolean>(false);

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // ── Load available system voices ──
  const loadVoices = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const allVoices = window.speechSynthesis.getVoices();
      setVoices(allVoices);
      
      // Default voice selection logic (prioritize English or local)
      if (allVoices.length > 0) {
        const defaultVoice = allVoices.find(v => v.default) || allVoices.find(v => v.lang.startsWith('en')) || allVoices[0];
        setSelectedVoiceName(defaultVoice.name);
      }
    }
  }, []);

  useEffect(() => {
    loadVoices();
    if (typeof window !== 'undefined' && window.speechSynthesis && window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, [loadVoices]);

  // ── Word Boundary Parsing Helper ──
  const getWordLength = (inputText: string, startIndex: number) => {
    let i = startIndex;
    const stopChars = [' ', '\n', '\t', '.', ',', '!', '?', ';', ':', '"', '\'', '(', ')', '[', ']', '{', '}', '-', '_', '،', '؛', '؟'];
    while (i < inputText.length && !stopChars.includes(inputText[i])) {
      i++;
    }
    return Math.max(1, i - startIndex);
  };

  // ── Speech Playback Control ──
  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setIsPaused(false);
      setCurrentWordIdx(-1);
      setCurrentWordLen(0);
    }
  }, []);

  const playSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (isPaused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
        setIsPlaying(true);
        return;
      }

      // Cancel current speaking first
      window.speechSynthesis.cancel();

      if (!text.trim()) return;

      const utterance = new SpeechSynthesisUtterance(text);
      const voiceObj = voices.find(v => v.name === selectedVoiceName);
      if (voiceObj) utterance.voice = voiceObj;
      
      utterance.rate = rate;
      utterance.pitch = pitch;
      utterance.volume = volume;

      utterance.onstart = () => {
        setIsPlaying(true);
        setIsPaused(false);
        setIsEditing(false); // Switch to read view during playback for word-by-word highlights
      };

      utterance.onboundary = (event) => {
        if (event.name === 'word') {
          const charIdx = event.charIndex;
          setCurrentWordIdx(charIdx);
          const len = getWordLength(text, charIdx);
          setCurrentWordLen(len);
        }
      };

      utterance.onend = () => {
        setIsPlaying(false);
        setIsPaused(false);
        setCurrentWordIdx(-1);
        setCurrentWordLen(0);
      };

      utterance.onerror = (e) => {
        console.error('SpeechSynthesisUtterance error:', e);
        setIsPlaying(false);
        setIsPaused(false);
        setCurrentWordIdx(-1);
        setCurrentWordLen(0);
      };

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    }
  }, [text, selectedVoiceName, rate, pitch, volume, voices, isPaused]);

  const pauseSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && isPlaying) {
      window.speechSynthesis.pause();
      setIsPaused(true);
      setIsPlaying(false);
    }
  }, [isPlaying]);

  // ── Speech Recognition (Voice Dictation) ──
  const startDictation = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice Dictation is not supported in this browser. Please use Google Chrome, Edge, or Safari.");
      return;
    }

    stopSpeech();
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    // Use selected voice language if possible
    const currentVoiceObj = voices.find(v => v.name === selectedVoiceName);
    recognition.lang = currentVoiceObj ? currentVoiceObj.lang : 'en-US';

    recognition.onstart = () => {
      setIsDictating(true);
    };

    recognition.onerror = (e: any) => {
      console.error('Speech recognition error:', e);
      setIsDictating(false);
      alert(`Dictation error: ${e.error}`);
    };

    recognition.onend = () => {
      setIsDictating(false);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setText(prev => prev + (prev ? ' ' : '') + transcript);
    };

    recognition.start();
  };

  const stopDictation = () => {
    setIsDictating(false);
  };

  // ── File Drag and Drop Importer ──
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setText(event.target.result as string);
          stopSpeech();
        }
      };
      reader.readAsText(file);
    }
  };

  // ── Apply Text Presets ──
  const handlePresetSelect = (preset: PresetText) => {
    stopSpeech();
    setText(preset.text);
    setIsEditing(true);

    // Auto-detect best matching voice on system
    const matchedVoice = voices.find(v => v.lang.startsWith(preset.lang));
    if (matchedVoice) {
      setSelectedVoiceName(matchedVoice.name);
    }
  };

  // ── Copy Text to Clipboard ──
  const copyText = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ── Highlighted text markup rendering ──
  const renderHighlightedText = () => {
    if (currentWordIdx === -1 || currentWordIdx >= text.length) {
      return <span>{text}</span>;
    }

    const before = text.substring(0, currentWordIdx);
    const word = text.substring(currentWordIdx, currentWordIdx + currentWordLen);
    const after = text.substring(currentWordIdx + currentWordLen);

    return (
      <>
        <span>{before}</span>
        <span className="word-highlight">{word}</span>
        <span>{after}</span>
      </>
    );
  };

  // ── Calculated text statistics ──
  const getStats = () => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    // Average reading speed: 150 words per minute
    const readTime = Math.ceil(words / 150);
    return { words, chars, readTime };
  };

  const { words, chars, readTime } = getStats();

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0A0908' }}>
      {/* ═══ Background Mesh ═══ */}
      <div className="bg-gradient-mesh" />

      {/* ═══ NAVBAR ═══ */}
      <header className="navbar-glass sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-0.5">
              <span className="text-[8px] font-black uppercase tracking-[0.15em] bg-[#D4AF37] text-black px-2 py-1 rounded-md">Day 02</span>
            </div>
            <h1 className="text-lg font-bold tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              VOCAL<span style={{ color: '#D4AF37' }}>IQUE</span>
            </h1>
            <span className="hidden lg:inline text-[11px] font-medium text-[#A3A099] border-l border-white/10 pl-3 ml-1">Premium Speech Studio</span>
          </div>

          {/* Developer Links */}
          <div className="hidden lg:flex items-center gap-4 text-xs font-semibold text-[#A3A099]">
            <a href="https://github.com/8bbxc" target="_blank" rel="noopener noreferrer" className="hover:text-[#F4F3EF] flex items-center gap-1.5 transition-colors">
              <GithubIcon className="w-4 h-4" />
              <span>GitHub: @8bbxc</span>
            </a>
            <span className="w-1 h-1 rounded-full bg-white/10" />
            <a href="https://github.com/8bbxc/vitastudio-cv-builder" target="_blank" rel="noopener noreferrer" className="hover:text-[#F4F3EF] flex items-center gap-1.5 transition-colors">
              <FolderGitIcon className="w-4 h-4" />
              <span>Repository</span>
            </a>
            <span className="w-1 h-1 rounded-full bg-white/10" />
            <a href="https://instagram.com/eng.yazan46" target="_blank" rel="noopener noreferrer" className="hover:text-[#D62976] flex items-center gap-1.5 transition-colors">
              <InstagramIcon className="w-4 h-4" />
              <span>@eng.yazan46</span>
            </a>
            <span className="w-1 h-1 rounded-full bg-white/10" />
            <a href="https://wa.me/970568203031" target="_blank" rel="noopener noreferrer" className="hover:text-[#25D366] flex items-center gap-1.5 transition-colors">
              <WhatsappIcon className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* ═══ MAIN WORKSPACE ═══ */}
      <main className="flex-1 max-w-[1600px] mx-auto w-full px-6 py-8 relative z-10">
        <div className="studio-grid">
          
          {/* ═══════════════════════════════════
              LEFT COLUMN: THE TEXT COCKPIT
          ═══════════════════════════════════ */}
          <div className="flex flex-col gap-5">
            {/* Document Header Controls */}
            <div className="flex justify-between items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
              <div className="flex items-center gap-2">
                <button
                  className={`btn-secondary py-1.5 px-3 rounded-lg text-xs ${isEditing ? 'active' : ''}`}
                  onClick={() => { setIsEditing(true); stopSpeech(); }}
                >
                  <Settings size={12} /> Editor
                </button>
                <button
                  className={`btn-secondary py-1.5 px-3 rounded-lg text-xs ${!isEditing ? 'active' : ''}`}
                  onClick={() => setIsEditing(false)}
                >
                  <Eye size={12} /> Reader View
                </button>
              </div>

              <div className="flex items-center gap-2">
                {/* File Upload */}
                <label className="btn-icon cursor-pointer" style={{ width: 32, height: 32 }} title="Load Text File">
                  <Upload size={14} />
                  <input type="file" accept=".txt" onChange={handleFileUpload} className="hidden" />
                </label>
                {/* Copy Button */}
                <button className="btn-icon" style={{ width: 32, height: 32 }} onClick={copyText} title="Copy text">
                  {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                </button>
                {/* Voice Dictation (Speech to Text) */}
                <button
                  className={`btn-icon ${isDictating ? 'bg-red-500/20 border-red-500 text-red-500 pulse-glow-amber' : ''}`}
                  style={{ width: 32, height: 32 }}
                  onClick={isDictating ? stopDictation : startDictation}
                  title={isDictating ? "Stop Dictating" : "Voice Dictation (Speech to Text)"}
                >
                  {isDictating ? <MicOff size={14} /> : <Mic size={14} />}
                </button>
              </div>
            </div>

            {/* The Text Engine (Editor vs Highlighted Reader) */}
            <div className="relative">
              <AnimatePresence mode="wait">
                {isEditing ? (
                  <motion.div
                    key="editor"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.15 }}
                  >
                    <textarea
                      value={text}
                      onChange={(e) => { setText(e.target.value); stopSpeech(); }}
                      className={`speech-paper w-full resize-none ${isDyslexiaMode ? 'dyslexia-font' : ''}`}
                      style={{ fontSize: fontSize === 'large' ? '1.5rem' : fontSize === 'extra-large' ? '1.75rem' : '1.25rem' }}
                      placeholder="أدخل النص هنا لقراءته بصوت مسموع، أو اضغط زر الميكروفون للإملاء الصوتي..."
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="reader"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.15 }}
                  >
                    <div
                      className={`speech-paper w-full ${isDyslexiaMode ? 'dyslexia-font' : ''}`}
                      style={{ fontSize: fontSize === 'large' ? '1.5rem' : fontSize === 'extra-large' ? '1.75rem' : '1.25rem' }}
                    >
                      {text ? renderHighlightedText() : <span className="text-white/30 italic">No text provided. Go back to Editor to write something.</span>}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Statistics & Presets */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 text-xs text-[#A3A099]">
              {/* Stats */}
              <div className="flex items-center gap-4">
                <span>Words: <strong className="text-white">{words}</strong></span>
                <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
                <span>Characters: <strong className="text-white">{chars}</strong></span>
                <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
                <span>Read Time: <strong className="text-white">~{readTime} min</strong></span>
              </div>

              {/* Presets */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-white/30">Presets:</span>
                {PRESET_TEXTS.map((preset) => (
                  <button
                    key={preset.id}
                    className="chip active:scale-95"
                    onClick={() => handlePresetSelect(preset)}
                  >
                    <span>{preset.flag}</span>
                    <span>{preset.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ═══════════════════════════════════
              RIGHT COLUMN: VOCAL SYNTH CONSOLE
          ═══════════════════════════════════ */}
          <div className="glass-card p-6 flex flex-col justify-between border-white/10 bg-white/5">
            <div>
              {/* Voice Status & Waveform */}
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-[#D4AF37]" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-white">Vocal Console</h2>
                </div>
                <div className="flex items-center gap-1.5 text-xs">
                  <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-500' : isPaused ? 'bg-amber-500' : 'bg-white/20'}`} />
                  <span className="text-white/60 font-semibold">{isPlaying ? 'Synthesizing' : isPaused ? 'Paused' : 'Standby'}</span>
                </div>
              </div>

              <Waveform isSpeaking={isPlaying && !isPaused} />

              {/* Console Settings */}
              <div className="flex flex-col gap-5 mt-6">
                
                {/* Voice Selection */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-white/50 flex items-center gap-1.5">
                    <Languages size={13} /> Voice Narrator
                  </label>
                  {voices.length > 0 ? (
                    <select
                      value={selectedVoiceName}
                      onChange={(e) => setSelectedVoiceName(e.target.value)}
                      className="form-select"
                    >
                      {voices.map((voice) => (
                        <option key={voice.name} value={voice.name}>
                          {voice.name} ({voice.lang})
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div className="text-xs text-amber-500/80 bg-amber-500/10 border border-amber-500/20 p-2.5 rounded-lg flex items-center gap-2">
                      <AlertCircle size={14} /> Loading system voices...
                    </div>
                  )}
                </div>

                {/* Rate (Speed) Slider */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-semibold uppercase tracking-wider text-white/50">Speaking Speed</label>
                    <span className="text-white font-bold">{rate}x</span>
                  </div>
                  <input
                    type="range"
                    min={0.5} max={2.0} step={0.1}
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="form-range"
                  />
                </div>

                {/* Pitch Slider */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-semibold uppercase tracking-wider text-white/50">Vocal Pitch</label>
                    <span className="text-white font-bold">{pitch}</span>
                  </div>
                  <input
                    type="range"
                    min={0.5} max={2.0} step={0.1}
                    value={pitch}
                    onChange={(e) => setPitch(Number(e.target.value))}
                    className="form-range"
                  />
                </div>

                {/* Volume Slider */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-semibold uppercase tracking-wider text-white/50 flex items-center gap-1">
                      <Volume2 size={13} /> Volume Level
                    </label>
                    <span className="text-white font-bold">{Math.round(volume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0.0} max={1.0} step={0.1}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="form-range"
                  />
                </div>

              </div>
            </div>

            {/* Playback Actions & Style Toggles */}
            <div className="mt-8 pt-6 border-t border-white/5 flex flex-col gap-5">
              
              {/* Playback Buttons */}
              <div className="grid grid-cols-3 gap-3">
                <button
                  className="btn-secondary py-3 flex justify-center items-center"
                  onClick={stopSpeech}
                  disabled={!isPlaying && !isPaused}
                  title="Stop Synthesizer"
                >
                  <Square size={16} /> <span className="hidden sm:inline ml-1.5 font-bold">Stop</span>
                </button>
                {isPlaying && !isPaused ? (
                  <button
                    className="btn-secondary py-3 flex justify-center items-center active"
                    onClick={pauseSpeech}
                    title="Pause Synthesizer"
                  >
                    <Pause size={16} /> <span className="hidden sm:inline ml-1.5 font-bold">Pause</span>
                  </button>
                ) : (
                  <button
                    className="btn-primary py-3 flex justify-center items-center"
                    onClick={playSpeech}
                    disabled={!text.trim()}
                    title="Start Synthesizer"
                  >
                    <Play size={16} /> <span className="hidden sm:inline ml-1.5 font-bold">Speak</span>
                  </button>
                )}
                <button
                  className={`btn-secondary py-3 flex justify-center items-center ${focusMode ? 'active' : ''}`}
                  onClick={() => setFocusMode(prev => !prev)}
                  title="Cinema Focus Mode"
                >
                  <BookOpen size={16} /> <span className="hidden sm:inline ml-1.5 font-bold">Focus</span>
                </button>
              </div>

              {/* Style Preferences */}
              <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-white/60 flex items-center gap-1.5">
                    <BookOpen size={13} /> Dyslexia Mode
                  </span>
                  <button
                    className={`btn-secondary py-1 px-2.5 rounded-lg text-[10px] uppercase font-bold tracking-wider ${isDyslexiaMode ? 'active' : ''}`}
                    onClick={() => setIsDyslexiaMode(prev => !prev)}
                  >
                    {isDyslexiaMode ? 'ON' : 'OFF'}
                  </button>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-white/60 flex items-center gap-1.5">
                    <Scaling size={13} /> Text Size
                  </span>
                  <div className="flex gap-1.5">
                    {['normal', 'large', 'extra-large'].map((sz) => (
                      <button
                        key={sz}
                        className={`btn-secondary py-0.5 px-2 rounded-lg text-[10px] uppercase font-bold tracking-wider ${fontSize === sz ? 'active' : ''}`}
                        onClick={() => setFontSize(sz as any)}
                      >
                        {sz === 'normal' ? 'AA' : sz === 'large' ? 'AA+' : 'AA++'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* ═══ Focus Mode dim overlay ═══ */}
      {focusMode && (
        <div className="focus-overlay" onClick={() => setFocusMode(false)}>
          <div className="max-w-4xl w-full flex flex-col gap-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center text-white/60 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <BookOpen size={18} className="text-[#D4AF37]" />
                <span className="font-semibold text-sm">Focus Reader Mode</span>
              </div>
              <button className="btn-secondary py-1 px-3 text-xs" onClick={() => setFocusMode(false)}>
                Exit Focus
              </button>
            </div>
            <div
              className={`speech-paper w-full min-h-[400px] border-white/10 bg-black/85 ${isDyslexiaMode ? 'dyslexia-font' : ''}`}
              style={{ fontSize: fontSize === 'large' ? '1.5rem' : fontSize === 'extra-large' ? '1.75rem' : '1.25rem' }}
            >
              {text ? renderHighlightedText() : <span className="text-white/30 italic">No text provided. Exit focus mode and write something in the editor.</span>}
            </div>
            
            {/* Minimal controls inside focus overlay */}
            <div className="flex justify-center gap-4">
              <button className="btn-secondary py-2 px-5" onClick={stopSpeech} disabled={!isPlaying && !isPaused}>
                <Square size={14} /> Stop
              </button>
              {isPlaying && !isPaused ? (
                <button className="btn-secondary py-2 px-5 active" onClick={pauseSpeech}>
                  <Pause size={14} /> Pause
                </button>
              ) : (
                <button className="btn-primary py-2 px-6" onClick={playSpeech} disabled={!text.trim()}>
                  <Play size={14} /> Speak
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ═══ FOOTER ═══ */}
      <footer className="border-t border-white/10 bg-black/40 py-6 mt-auto">
        <div className="max-w-[1600px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col gap-1 items-center md:items-start">
            <div className="text-sm font-bold text-white">
              VOCAL<span style={{ color: '#D4AF37' }}>IQUE</span>
            </div>
            <div className="text-xs text-[#A3A099]">
              &copy; {new Date().getFullYear()} <strong className="text-white font-semibold">Eng. Yazan Saadeh</strong> — All Rights Reserved.
            </div>
          </div>

          {/* Contact & Repository Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
            <a href="https://github.com/8bbxc" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[#A3A099] hover:text-[#F4F3EF] transition-all bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-full font-semibold border border-white/5">
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub: @8bbxc</span>
            </a>
            <a href="https://github.com/8bbxc/vitastudio-cv-builder" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[#A3A099] hover:text-[#F4F3EF] transition-all bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-full font-semibold border border-white/5">
              <FolderGitIcon className="w-3.5 h-3.5" />
              <span>Repository</span>
            </a>
            <a href="https://instagram.com/eng.yazan46" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[#A3A099] hover:text-[#D62976] transition-all bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-full font-semibold border border-white/5">
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>Instagram: @eng.yazan46</span>
            </a>
            <a href="https://wa.me/970568203031" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[#A3A099] hover:text-[#25D366] transition-all bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-full font-semibold border border-white/5">
              <WhatsappIcon className="w-3.5 h-3.5" />
              <span>WhatsApp: +970 568 203 031</span>
            </a>
          </div>

          <div className="flex items-center gap-3 text-[10px] text-[#A3A099] font-semibold">
            <span>React + TS</span>
            <span className="w-1 h-1 rounded-full bg-white/10" />
            <span>Vanilla CSS</span>
            <span className="w-1 h-1 rounded-full bg-white/10" />
            <span>Web Speech API</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
