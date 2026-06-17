import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, Pause, Square, Volume2, Mic, MicOff, Upload,
  Languages, Check, Copy, Eye, Settings, AlertCircle,
  BookOpen, Scaling, Activity, SlidersHorizontal, Hash,
  Clock, Sun, Moon, RefreshCw
} from 'lucide-react';
import './index.css';

interface SpeechRecognitionErrorEvent {
  error: string;
}

interface SpeechRecognitionResultEvent {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: () => void;
  onerror: (e: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
  onresult: (event: SpeechRecognitionResultEvent) => void;
  start: () => void;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  BRAND VECTOR LOGO (Voxla Icon)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const VoxlaLogo = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent-gold)' }}>
    <path d="M12 2v20M17 5v14M22 9v6M7 5v14M2 9v6" opacity="0.4" />
    <path d="M7 12h10M14 9l3 3-3 3" strokeWidth="2" />
  </svg>
);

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

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  UNIVERSAL TRANSLATION LANGUAGES (75 LANGS)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
interface TranslationLang {
  code: string;
  name: string;
  flag: string;
}

const TRANSLATION_LANGUAGES: TranslationLang[] = [
  { code: 'ar', name: 'العربية (Arabic)', flag: '🇸🇦' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español (Spanish)', flag: '🇪🇸' },
  { code: 'fr', name: 'Français (French)', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch (German)', flag: '🇩🇪' },
  { code: 'it', name: 'Italiano (Italian)', flag: '🇮🇹' },
  { code: 'tr', name: 'Türkçe (Turkish)', flag: '🇹🇷' },
  { code: 'ru', name: 'Русский (Russian)', flag: '🇷🇺' },
  { code: 'zh', name: '中文 (Chinese)', flag: '🇨🇳' },
  { code: 'ja', name: '日本語 (Japanese)', flag: '🇯🇵' },
  { code: 'ko', name: '한국어 (Korean)', flag: '🇰🇷' },
  { code: 'pt', name: 'Português (Portuguese)', flag: '🇵🇹' },
  { code: 'hi', name: 'हिन्दी (Hindi)', flag: '🇮🇳' },
  { code: 'ur', name: 'اردو (Urdu)', flag: '🇵🇰' },
  { code: 'he', name: 'עברית (Hebrew)', flag: '🇮🇱' },
  { code: 'fa', name: 'فارسی (Persian)', flag: '🇮🇷' },
  { code: 'nl', name: 'Nederlands (Dutch)', flag: '🇳🇱' },
  { code: 'pl', name: 'Polski (Polish)', flag: '🇵🇱' },
  { code: 'sv', name: 'Svenska (Swedish)', flag: '🇸🇪' },
  { code: 'no', name: 'Norsk (Norwegian)', flag: '🇳🇴' },
  { code: 'da', name: 'Dansk (Danish)', flag: '🇩🇰' },
  { code: 'fi', name: 'Suomi (Finnish)', flag: '🇫🇮' },
  { code: 'cs', name: 'Čeština (Czech)', flag: '🇨🇿' },
  { code: 'el', name: 'Ελληνικά (Greek)', flag: '🇬🇷' },
  { code: 'ro', name: 'Română (Romanian)', flag: '🇷🇴' },
  { code: 'hu', name: 'Magyar (Hungarian)', flag: '🇭🇺' },
  { code: 'uk', name: 'Українська (Ukrainian)', flag: '🇺🇦' },
  { code: 'th', name: 'ไทย (Thai)', flag: '🇹🇭' },
  { code: 'vi', name: 'Tiếng Việt (Vietnamese)', flag: '🇻🇳' },
  { code: 'id', name: 'Bahasa Indonesia (Indonesian)', flag: '🇮🇩' },
  { code: 'ms', name: 'Bahasa Melayu (Malay)', flag: '🇲🇾' },
  { code: 'bg', name: 'Български (Bulgarian)', flag: '🇧🇬' },
  { code: 'sk', name: 'Slovenčina (Slovak)', flag: '🇸🇰' },
  { code: 'ca', name: 'Català (Catalan)', flag: '🇪🇸' },
  { code: 'hr', name: 'Hrvatski (Croatian)', flag: '🇭🇷' },
  { code: 'sr', name: 'Српски (Serbian)', flag: '🇷🇸' },
  { code: 'lt', name: 'Lietuvių (Lithuanian)', flag: '🇱🇹' },
  { code: 'lv', name: 'Latviešu (Latvian)', flag: '🇱🇻' },
  { code: 'et', name: 'Eesti (Estonian)', flag: '🇪🇪' },
  { code: 'sl', name: 'Slovenščina (Slovenian)', flag: '🇸🇮' },
  { code: 'is', name: 'Íslenska (Icelandic)', flag: '🇮🇸' },
  { code: 'sq', name: 'Shqip (Albanian)', flag: '🇦🇱' },
  { code: 'mk', name: 'Македонски (Macedonian)', flag: '🇲🇰' },
  { code: 'hy', name: 'Հայերեն (Armenian)', flag: '🇦🇲' },
  { code: 'az', name: 'Azərbaycanca (Azerbaijani)', flag: '🇦🇿' },
  { code: 'ka', name: 'ქართული (Georgian)', flag: '🇬🇪' },
  { code: 'uz', name: 'Oʻzbekcha (Uzbek)', flag: '🇺🇿' },
  { code: 'kk', name: 'Қазақ тілі (Kazakh)', flag: '🇰🇿' },
  { code: 'ky', name: 'Кыргызча (Kyrgyz)', flag: '🇰🇬' },
  { code: 'tg', name: 'Тоҷикӣ (Tajik)', flag: '🇹🇯' },
  { code: 'mn', name: 'Монгол (Mongolian)', flag: '🇲🇳' },
  { code: 'af', name: 'Afrikaans', flag: '🇿🇦' },
  { code: 'sw', name: 'Kiswahili (Swahili)', flag: '🇰🇪' },
  { code: 'yo', name: 'Yorùbá (Yoruba)', flag: '🇳🇬' },
  { code: 'ig', name: 'Igbo', flag: '🇳🇬' },
  { code: 'ha', name: 'Hausa', flag: '🇳🇬' },
  { code: 'am', name: 'አማርኛ (Amharic)', flag: '🇪🇹' },
  { code: 'so', name: 'Soomaali (Somali)', flag: '🇸🇴' },
  { code: 'ne', name: 'नेपाली (Nepali)', flag: '🇳🇵' },
  { code: 'si', name: 'සිංහල (Sinhala)', flag: '🇱🇰' },
  { code: 'ta', name: 'தமிழ் (Tamil)', flag: 'தமிழ்' },
  { code: 'te', name: 'తెలుగు (Telugu)', flag: '🇮🇳' },
  { code: 'kn', name: 'ಕನ್ನಡ (Kannada)', flag: '🇮🇳' },
  { code: 'ml', name: 'മലയാളം (Malayalam)', flag: '🇮🇳' },
  { code: 'mr', name: 'मराठी (Marathi)', flag: '🇮🇳' },
  { code: 'gu', name: 'ગુજરાતી (Gujarati)', flag: '🇮🇳' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ (Punjabi)', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা (Bengali)', flag: '🇧🇩' },
  { code: 'km', name: 'ខ្មែរ (Khmer)', flag: '🇰🇭' },
  { code: 'lo', name: 'ລາວ (Lao)', flag: '🇱🇦' },
  { code: 'my', name: 'မြန်မာ (Burmese)', flag: '🇲🇲' },
  { code: 'tl', name: 'Tagalog (Filipino)', flag: '🇵🇭' },
  { code: 'gl', name: 'Galego (Galician)', flag: '🇪🇸' },
  { code: 'eu', name: 'Euskara (Basque)', flag: '🇪🇸' },
  { code: 'cy', name: 'Cymraeg (Welsh)', flag: '🇬🇧' }
];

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
    text: 'Welcome to Voxla. This is a premium text-to-speech studio designed to demonstrate the power of browser-based voice synthesis. You can customize the speaking speed, pitch, and voice narrator, and watch as each word is highlighted in real time.'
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

// Flags dictionary mapper for voice locales
const FLAG_MAP: Record<string, string> = {
  US: '🇺🇸', GB: '🇬🇧', AR: '🇸🇦', SA: '🇸🇦', AE: '🇦🇪', EG: '🇪🇬', FR: '🇫🇷', ES: '🇪🇸',
  DE: '🇩🇪', IT: '🇮🇹', IN: '🇮🇳', CN: '🇨🇳', JP: '🇯🇵', KR: '🇰🇷', RU: '🇷🇺', TR: '🇹🇷',
  BR: '🇧🇷', MX: '🇲🇽', CA: '🇨🇦', AU: '🇦🇺', NZ: '🇳🇿', IE: '🇮🇪', ZA: '🇿🇦', PK: '🇵🇰',
  IL: '🇮🇱', NL: '🇳🇱', PL: '🇵🇱', SE: '🇸🇪', NO: '🇳🇴', DK: '🇩🇰', FI: '🇫🇮', CZ: '🇨🇿',
  GR: '🇬🇷', RO: '🇷🇴', HU: '🇭🇺', UA: '🇺🇦', TH: '🇹🇭', VN: '🇻🇳', ID: '🇮🇩', MY: '🇲🇾'
};

const getCountryFlag = (locale: string) => {
  const parts = locale.split(/[-_]/);
  const country = parts[parts.length - 1].toUpperCase();
  return FLAG_MAP[country] || '🌐';
};

// Inferred Voice Gender Selector Helper
const inferGender = (name: string): string => {
  const femaleKeywords = ['zira', 'hoda', 'hazel', 'heera', 'susan', 'catherine', 'mary', 'laila', 'female', 'elena', 'katya', 'siri', 'samantha', 'tessa', 'moira', 'veena', 'karen', 'yuki', 'huihui', 'yaoyao', 'kanya', 'susan', 'zariyah', 'amina', 'fatima'];
  const maleKeywords = ['david', 'maged', 'tarif', 'male', 'george', 'google ar', 'google english', 'google arabic', 'mark', 'ravi', 'sean', 'stefan', 'tarik', 'microsoft tarif', 'filippo', 'pavel', 'naofumi'];
  
  const lower = name.toLowerCase();
  if (femaleKeywords.some(kw => lower.includes(kw))) return '♀️ Female';
  if (maleKeywords.some(kw => lower.includes(kw))) return '♂️ Male';
  return '👤 Neutral';
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  WAVEFORM COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const Waveform = ({ isSpeaking }: { isSpeaking: boolean }) => {
  const [heights, setHeights] = useState<number[]>(Array(36).fill(12));

  useEffect(() => {
    if (!isSpeaking) {
      return;
    }
    const interval = setInterval(() => {
      setHeights(Array(36).fill(0).map(() => Math.floor(Math.random() * 85) + 15));
    }, 70);
    return () => {
      clearInterval(interval);
      setTimeout(() => {
        setHeights(Array(36).fill(12));
      }, 0);
    };
  }, [isSpeaking]);

  return (
    <div className="waveform-bars">
      {heights.map((h, i) => (
        <div
          key={i}
          className={`wave-bar ${isSpeaking ? 'active' : ''}`}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
};

// ── Helper functions moved outside component to avoid hook dependency issues ──
const getWordLength = (inputText: string, startIndex: number): number => {
  let i = startIndex;
  const stopChars = [' ', '\n', '\t', '.', ',', '!', '?', ';', ':', '"', '\'', '(', ')', '[', ']', '{', '}', '-', '_', '،', '؛', '؟'];
  while (i < inputText.length && !stopChars.includes(inputText[i])) {
    i++;
  }
  return Math.max(1, i - startIndex);
};

const getChunks = (inputText: string): string[] => {
  const cleanText = inputText.trim();
  if (!cleanText) return [];

  // Split by sentence terminators
  const splitRegex = /[^.!?،؟;\n]+[.!?،؟;\n]*/g;
  const sentences = cleanText.match(splitRegex) || [cleanText];
  
  const finalChunks: string[] = [];
  
  sentences.forEach(sentence => {
    const words = sentence.split(/\s+/).filter(w => w.length > 0);
    if (words.length <= 22) {
      finalChunks.push(sentence.trim());
    } else {
      // If block has no punctuation or is too long, subdivide into 18-word chunks
      for (let i = 0; i < words.length; i += 18) {
        const chunkWords = words.slice(i, i + 18);
        finalChunks.push(chunkWords.join(' '));
      }
    }
  });

  return finalChunks.filter(c => c.length > 0);
};

const applyArabicOptimization = (inputText: string, optimizeArabic: boolean): string => {
  if (!optimizeArabic) return inputText;
  
  let t = inputText;
  t = t.replace(/\bبدي\b/g, "بِدِّى");
  t = t.replace(/\bشو\b/g, "شُو");
  t = t.replace(/\bعشان\b/g, "عَشَان");
  t = t.replace(/\bمش\b/g, "مِش");
  t = t.replace(/\bليش\b/g, "لِيش");
  t = t.replace(/\bهيك\b/g, "هِيْك");
  t = t.replace(/\bوين\b/g, "وِين");
  t = t.replace(/\bشلون\b/g, "شْلُون");
  t = t.replace(/\bكتير\b/g, "كْتِير");
  t = t.replace(/\bهاد\b/g, "هَاد");
  t = t.replace(/\bهادا\b/g, "هَادَا");
  t = t.replace(/\bهادي\b/g, "هَادِي");
  t = t.replace(/\bيعني\b/g, "يَعْنِي");
  t = t.replace(/\bشوفت\b/g, "شُوفِت");
  t = t.replace(/\bكيف\b/g, "كِيف");
  t = t.replace(/\bأنا\b/g, "أَنَا");
  t = t.replace(/\bإلي\b/g, "إِلِي");
  t = t.replace(/\bإلك\b/g, "إِلَك");
  t = t.replace(/\bفي\b/g, "فِي");
  t = t.replace(/\bعلى\b/g, "عَلَى");
  
  return t;
};

export default function App() {
  // ── Text States ──
  const [text, setText] = useState<string>(PRESET_TEXTS[1].text);
  const [isEditing, setIsEditing] = useState<boolean>(true);
  
  // ── Theme State ──
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('voxla-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });
  
  // ── Speech Synthesis States ──
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>('');
  const [rate, setRate] = useState<number>(1);
  const [pitch, setPitch] = useState<number>(1);
  const [volume, setVolume] = useState<number>(1);
  const [voiceTone, setVoiceTone] = useState<'balanced' | 'formal' | 'warm' | 'energetic'>('balanced');
  
  // ── Active Language Selector Tab ──
  const [activeLangTab, setActiveLangTab] = useState<string>('en');
  
  // ── Translation States ──
  const [isTranslating, setIsTranslating] = useState<boolean>(false);
  const [translateTargetCode, setTranslateTargetCode] = useState<string>('ar');
  
  // ── Advanced Arabic Phonetic Optimizer Toggle ──
  const [optimizeArabic, setOptimizeArabic] = useState<boolean>(false);
  
  // ── Playback Status ──
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [currentWordIdx, setCurrentWordIdx] = useState<number>(-1);
  const [currentWordLen, setCurrentWordLen] = useState<number>(0);
  
  const [activeChunkIdx, setActiveChunkIdx] = useState<number>(-1);
  const [totalChunksCount, setTotalChunksCount] = useState<number>(0);
  
  // ── Dictation (Speech to Text) States ──
  const [isDictating, setIsDictating] = useState<boolean>(false);
  
  // ── Customization & Accessibility ──
  const [isDyslexiaMode, setIsDyslexiaMode] = useState<boolean>(false);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'extra-large'>('normal');
  const [copied, setCopied] = useState<boolean>(false);
  const [focusMode, setFocusMode] = useState<boolean>(false);

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  
  // ── Chunk-based Speech Sequencer Refs ──
  const activeChunkIdxRef = useRef<number>(-1);
  const chunksRef = useRef<string[]>([]);
  const isPlayingRef = useRef<boolean>(false);
  const isPausedRef = useRef<boolean>(false);

  // ── Sync Theme Effect ──
  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
    localStorage.setItem('voxla-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // ── Load available system voices ──
  const loadVoices = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const allVoices = window.speechSynthesis.getVoices();
      setVoices(allVoices);
      
      if (allVoices.length > 0) {
        const defaultVoice = allVoices.find(v => v.default) || allVoices.find(v => v.lang.startsWith('en')) || allVoices[0];
        if (!selectedVoiceName) {
          setSelectedVoiceName(defaultVoice.name);
          setActiveLangTab(defaultVoice.lang.split('-')[0].toLowerCase());
        }
      }
    }
  }, [selectedVoiceName]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadVoices();
    }, 0);
    if (typeof window !== 'undefined' && window.speechSynthesis && window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
    return () => {
      clearTimeout(timer);
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, [loadVoices]);



  const speakCurrentChunkRef = useRef<() => void>(() => {});

  const speakCurrentChunk = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!isPlayingRef.current) return;

    const idx = activeChunkIdxRef.current;
    const chunks = chunksRef.current;

    if (idx < 0 || idx >= chunks.length) {
      setIsPlaying(false);
      isPlayingRef.current = false;
      setIsPaused(false);
      isPausedRef.current = false;
      setCurrentWordIdx(-1);
      setCurrentWordLen(0);
      setActiveChunkIdx(-1);
      return;
    }

    setActiveChunkIdx(idx);

    let absoluteOffset = 0;
    for (let i = 0; i < idx; i++) {
      const chunkTextToFind = chunks[i];
      const foundIndex = text.indexOf(chunkTextToFind, absoluteOffset);
      if (foundIndex !== -1) {
        absoluteOffset = foundIndex + chunkTextToFind.length;
      } else {
        absoluteOffset += chunkTextToFind.length + 1;
      }
    }
    const currentChunkText = chunks[idx];
    const chunkStartIndex = text.indexOf(currentChunkText, absoluteOffset);
    const startOffset = chunkStartIndex !== -1 ? chunkStartIndex : absoluteOffset;

    const voiceObj = voices.find(v => v.name === selectedVoiceName);
    let spokenString = currentChunkText;
    if (voiceObj && voiceObj.lang.startsWith('ar')) {
      spokenString = applyArabicOptimization(spokenString, optimizeArabic);
    }

    const utterance = new SpeechSynthesisUtterance(spokenString);
    if (voiceObj) {
      utterance.voice = voiceObj;
      utterance.lang = voiceObj.lang;
    }

    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = volume;

    utterance.onstart = () => {
      setIsPlaying(true);
      isPlayingRef.current = true;
      setIsPaused(false);
      isPausedRef.current = false;
      setIsEditing(false);
    };

    utterance.onboundary = (event) => {
      if (event.name === 'word') {
        const absoluteCharIdx = startOffset + event.charIndex;
        setCurrentWordIdx(absoluteCharIdx);
        setCurrentWordLen(event.charLength || getWordLength(currentChunkText, event.charIndex));
      }
    };

    utterance.onend = () => {
      if (isPlayingRef.current && !isPausedRef.current) {
        activeChunkIdxRef.current += 1;
        speakCurrentChunkRef.current();
      }
    };

    utterance.onerror = (e) => {
      console.error('SpeechSynthesisUtterance error:', e);
      if (isPausedRef.current) return;
      activeChunkIdxRef.current += 1;
      speakCurrentChunkRef.current();
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [text, selectedVoiceName, rate, pitch, volume, voices, optimizeArabic]);

  useEffect(() => {
    speakCurrentChunkRef.current = speakCurrentChunk;
  }, [speakCurrentChunk]);

  // ── Speech Playback Control ──
  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      isPlayingRef.current = false;
      isPausedRef.current = false;
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setIsPaused(false);
      setCurrentWordIdx(-1);
      setCurrentWordLen(0);
      activeChunkIdxRef.current = -1;
      setActiveChunkIdx(-1);
    }
  }, []);

  const playSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (isPaused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
        isPausedRef.current = false;
        setIsPlaying(true);
        isPlayingRef.current = true;
        return;
      }

      window.speechSynthesis.cancel();

      if (!text.trim()) return;

      const sentences = getChunks(text);
      chunksRef.current = sentences;
      setTotalChunksCount(sentences.length);
      activeChunkIdxRef.current = 0;
      isPlayingRef.current = true;
      isPausedRef.current = false;
      setIsPlaying(true);
      setIsPaused(false);
      setIsEditing(false);

      speakCurrentChunk();
    }
  }, [text, isPaused, speakCurrentChunk]);

  const pauseSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && isPlayingRef.current) {
      isPausedRef.current = true;
      setIsPaused(true);
      setIsPlaying(false);
      window.speechSynthesis.pause();
    }
  }, []);

  // ── Language Detection Helper ──
  const detectLanguage = (inputText: string): string => {
    const arabicRegex = /[\u0600-\u06FF]/;
    const cyrillicRegex = /[\u0400-\u04FF]/;
    const cjkRegex = /[\u4e00-\u9fff]/;
    const hebrewRegex = /[\u0590-\u05FF]/;
    
    if (arabicRegex.test(inputText)) return 'ar';
    if (cyrillicRegex.test(inputText)) return 'ru';
    if (cjkRegex.test(inputText)) return 'zh';
    if (hebrewRegex.test(inputText)) return 'he';
    
    return 'en';
  };

  // ── Universal Translation (Polished MyMemory API) ──
  const translateText = async (targetLang: string) => {
    if (!text.trim()) return;
    
    const sourceLang = detectLanguage(text);
    const target = targetLang.toLowerCase();
    
    if (sourceLang === target) {
      alert("Text is already in the selected language!");
      return;
    }
    
    setIsTranslating(true);
    stopSpeech();
    
    try {
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang}|${target}`
      );
      const data = await response.json();
      if (data.responseStatus === 200) {
        setText(data.responseData.translatedText);
        setIsEditing(true);
        
        setActiveLangTab(target);
        const matchingVoices = voices.filter(v => v.lang.startsWith(target));
        if (matchingVoices.length > 0) {
          setSelectedVoiceName(matchingVoices[0].name);
        }
      } else {
        alert(`Translation failed: ${data.responseDetails || 'Unknown error'}`);
      }
    } catch (err) {
      console.error(err);
      alert("Translation failed. Please check your network connection.");
    } finally {
      setIsTranslating(false);
    }
  };

  // ── Tone of Voice presets ──
  const applyVoiceTone = (tone: 'balanced' | 'formal' | 'warm' | 'energetic') => {
    setVoiceTone(tone);
    switch (tone) {
      case 'balanced':
        setRate(1.0);
        setPitch(1.0);
        break;
      case 'formal':
        setRate(0.95);
        setPitch(0.9);
        break;
      case 'warm':
        setRate(0.8);
        setPitch(0.85);
        break;
      case 'energetic':
        setRate(1.15);
        setPitch(1.2);
        break;
    }
  };

  // ── Speech Recognition (Voice Dictation) ──
  const startDictation = () => {
    const SpeechRecognition = (window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    }).SpeechRecognition || (window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    }).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice Dictation is not supported in this browser. Please use Google Chrome, Edge, or Safari.");
      return;
    }

    stopSpeech();
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    const currentVoiceObj = voices.find(v => v.name === selectedVoiceName);
    recognition.lang = currentVoiceObj ? currentVoiceObj.lang : 'en-US';

    recognition.onstart = () => setIsDictating(true);
    recognition.onerror = (e: SpeechRecognitionErrorEvent) => {
      console.error('Speech recognition error:', e);
      setIsDictating(false);
      alert(`Dictation error: ${e.error}`);
    };
    recognition.onend = () => setIsDictating(false);
    recognition.onresult = (event: SpeechRecognitionResultEvent) => {
      const transcript = event.results[0][0].transcript;
      setText(prev => prev + (prev ? ' ' : '') + transcript);
    };

    recognition.start();
  };

  const stopDictation = () => setIsDictating(false);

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

    const matchedVoice = voices.find(v => v.lang.startsWith(preset.lang));
    if (matchedVoice) {
      setSelectedVoiceName(matchedVoice.name);
      setActiveLangTab(preset.lang);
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

  const getStats = () => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const readTime = Math.ceil(words / 150);
    return { words, chars, readTime };
  };

  const { words, chars, readTime } = getStats();
  
  // Custom font size mapper
  const textSizeClass = fontSize === 'large' ? 'text-2xl' : fontSize === 'extra-large' ? 'text-3xl' : 'text-xl';

  // Get active languages dynamically from system voices
  const uniqueVoiceLangs = Array.from(
    new Set(voices.map(v => v.lang.split(/[-_]/)[0].toLowerCase()))
  ).sort();

  // Filter voices based on selected active tab
  const filteredVoices = voices.filter(v => v.lang.split(/[-_]/)[0].toLowerCase() === activeLangTab);

  // Auto-detect lang mismatch offer
  const currentTextLang = detectLanguage(text);
  const selectedVoiceObj = voices.find(v => v.name === selectedVoiceName);
  const selectedVoiceLang = selectedVoiceObj ? selectedVoiceObj.lang.split(/[-_]/)[0].toLowerCase() : 'en';
  const showTranslateOffer = currentTextLang !== selectedVoiceLang && text.trim().length > 0;

  return (
    <div className="app-wrapper">
      {/* ═══ Premium Navbar ═══ */}
      <header className="navbar-premium py-4">
        <div className="max-w-[1600px] mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <VoxlaLogo />
            <div>
              <h1 className="text-xl font-bold tracking-widest uppercase" style={{ fontFamily: "var(--font-serif)" }}>
                Vox<span style={{ color: 'var(--accent-gold)' }}>la</span>
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">Speech & Translation Studio</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="btn-icon"
              title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Social Links Desktop */}
            <div className="hidden lg:flex items-center gap-5 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
              <a href="https://github.com/8bbxc/voxla-speech-studio" target="_blank" rel="noopener noreferrer" className="hover:text-black flex items-center gap-2 transition-colors">
                <GithubIcon className="w-4 h-4" /> Github
              </a>
              <a href="https://instagram.com/eng.yazan46" target="_blank" rel="noopener noreferrer" className="hover:text-black flex items-center gap-2 transition-colors">
                <InstagramIcon className="w-4 h-4" /> Instagram
              </a>
              <a href="https://wa.me/970568203031" target="_blank" rel="noopener noreferrer" className="hover:text-black flex items-center gap-2 transition-colors">
                <WhatsappIcon className="w-4 h-4" /> Whatsapp
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ═══ Main Content Dashboard ═══ */}
      <main className="main-content">
        
        {/* ── Left Column: Editor & Stats ── */}
        <section className="flex-1 flex flex-col gap-6">
          
          {/* Top Control Bar */}
          <div className="glass-panel py-3 px-5 flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center gap-2 bg-black/40 p-1 rounded-xl">
              <button
                className={`btn-glass !border-none !py-2 !px-4 ${isEditing ? 'active bg-white/10 shadow-sm' : 'text-gray-400 hover:text-black'}`}
                onClick={() => { setIsEditing(true); stopSpeech(); }}
              >
                <Settings size={14} /> <span className="ml-1">Editor</span>
              </button>
              <button
                className={`btn-glass !border-none !py-2 !px-4 ${!isEditing ? 'active bg-white/10 shadow-sm' : 'text-gray-400 hover:text-black'}`}
                onClick={() => setIsEditing(false)}
              >
                <Eye size={14} /> <span className="ml-1">Reader</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <label className="btn-icon" title="Import Text Document">
                <Upload size={16} />
                <input type="file" accept=".txt" onChange={handleFileUpload} className="hidden" />
              </label>
              <button className="btn-icon" onClick={copyText} title="Copy Content">
                {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
              </button>
              <button
                className={`btn-icon ${isDictating ? 'dictating' : ''}`}
                onClick={isDictating ? stopDictation : startDictation}
                title={isDictating ? "Stop Dictation" : "Start Voice Dictation"}
              >
                {isDictating ? <MicOff size={16} /> : <Mic size={16} />}
              </button>
            </div>
          </div>

          {/* The Document Area */}
          <div className="relative flex-1 flex flex-col">
            <AnimatePresence mode="wait">
              {isEditing ? (
                <motion.div
                  key="editor"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <textarea
                    value={text}
                    onChange={(e) => { setText(e.target.value); stopSpeech(); }}
                    className={`editor-container ${isDyslexiaMode ? 'dyslexia-mode' : ''} ${textSizeClass}`}
                    placeholder="Type or paste your text here to begin synthesis..."
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="reader"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <div className={`editor-container ${isDyslexiaMode ? 'dyslexia-mode' : ''} ${textSizeClass}`}>
                    {text ? renderHighlightedText() : <span className="text-gray-400 italic font-sans">The canvas is empty. Switch to Editor to write.</span>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Presets & Info Panel */}
          <div className="glass-panel p-5 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
            <div className="flex items-center gap-6 text-sm font-medium text-gray-400">
              <div className="flex items-center gap-2">
                <Hash size={14} className="text-gray-500" />
                <span><strong className="text-white">{words}</strong> words</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity size={14} className="text-gray-500" />
                <span><strong className="text-white">{chars}</strong> characters</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-gray-500" />
                <span><strong className="text-white">~{readTime}</strong> min read</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mr-2">Presets:</span>
              {PRESET_TEXTS.map((preset) => (
                <button
                  key={preset.id}
                  className="pill"
                  onClick={() => handlePresetSelect(preset)}
                >
                  <span>{preset.flag}</span>
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>
          </div>

        </section>

        {/* ── Right Column: Voxla Control Console ── */}
        <aside className="w-full lg:w-[400px] flex flex-col gap-6">
          
          {/* Universal Translation Engine */}
          <div className="glass-panel p-6 flex flex-col gap-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2">
              <Languages size={16} style={{ color: 'var(--accent-gold)' }} /> Universal Translator
            </h2>
            
            <div className="flex flex-col gap-3">
              <label className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                Translate Text To:
              </label>
              
              <div className="flex gap-2">
                <select
                  value={translateTargetCode}
                  onChange={(e) => setTranslateTargetCode(e.target.value)}
                  className="premium-select flex-1"
                >
                  {TRANSLATION_LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.flag} {l.name}
                    </option>
                  ))}
                </select>
                
                <button
                  onClick={() => translateText(translateTargetCode)}
                  disabled={isTranslating}
                  className="btn-gold !py-2 !px-4 text-xs font-bold uppercase flex items-center gap-2"
                >
                  {isTranslating ? <RefreshCw size={14} className="animate-spin" /> : "Translate"}
                </button>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 flex flex-col gap-6">
            {/* Console Header */}
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <h2 className="text-sm font-bold uppercase tracking-widest text-white flex items-center gap-2">
                <SlidersHorizontal size={16} style={{ color: 'var(--accent-gold)' }} /> Audio Engine
              </h2>
              <div className="flex items-center gap-2 text-xs">
                <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : isPaused ? 'bg-yellow-500' : 'bg-gray-600'}`} />
                <span className="text-gray-400 font-semibold">{isPlaying ? 'Active' : isPaused ? 'Paused' : 'Standby'}</span>
              </div>
            </div>

            <Waveform isSpeaking={isPlaying && !isPaused} />

            {/* Visual Long-Text Chunk Progress Tracker */}
            {isPlaying && totalChunksCount > 1 && (
              <div className="flex flex-col gap-1.5 p-3 bg-black/20 rounded-lg">
                <div className="flex justify-between items-center text-[10px] uppercase font-bold text-gray-400">
                  <span>Reading Progress</span>
                  <span>Sentence {activeChunkIdx + 1} of {totalChunksCount}</span>
                </div>
                <div className="playback-progress-bar">
                  <div
                    className="playback-progress-fill"
                    style={{ width: `${((activeChunkIdx + 1) / totalChunksCount) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* Narrator Voice Selection & Filters */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Select Narrator Language
                </label>
                
                <div className="lang-filter-bar">
                  {uniqueVoiceLangs.map((lang) => {
                    const langMatchObj = TRANSLATION_LANGUAGES.find(l => l.code === lang);
                    const label = langMatchObj ? `${langMatchObj.flag} ${lang.toUpperCase()}` : `🌐 ${lang.toUpperCase()}`;
                    return (
                      <button
                        key={lang}
                        onClick={() => {
                          stopSpeech();
                          setActiveLangTab(lang);
                          const matchingVoices = voices.filter(v => v.lang.startsWith(lang));
                          if (matchingVoices.length > 0) setSelectedVoiceName(matchingVoices[0].name);
                        }}
                        className={`lang-tab ${activeLangTab === lang ? 'active' : ''}`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Available Speakers
                </label>
                
                {filteredVoices.length > 0 ? (
                  <div className="narrator-grid">
                    {filteredVoices.map((voice) => {
                      const isSelected = selectedVoiceName === voice.name;
                      const gender = inferGender(voice.name);
                      return (
                        <div
                          key={voice.name}
                          onClick={() => {
                            stopSpeech();
                            setSelectedVoiceName(voice.name);
                          }}
                          className={`narrator-card ${isSelected ? 'active' : ''}`}
                        >
                          <div className="narrator-name" title={voice.name}>
                            {voice.name.replace(/(Google|Microsoft|Apple|Desktop)/gi, '').trim() || voice.name}
                          </div>
                          <div className="narrator-meta">
                            <span>{getCountryFlag(voice.lang)} {voice.lang.split(/[-_]/)[1] || voice.lang}</span>
                            <span className="narrator-gender">{gender}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-xs text-yellow-500/80 p-3 bg-yellow-500/10 rounded-lg flex items-center gap-2">
                    <AlertCircle size={14} /> No speakers found for this language.
                  </div>
                )}
                
                {showTranslateOffer && (
                  <button
                    onClick={() => translateText(selectedVoiceObj?.lang || '')}
                    disabled={isTranslating}
                    className="btn-gold w-full !text-xs !py-2 flex items-center justify-center gap-1.5 mt-2"
                  >
                    <Languages size={13} />
                    <span>{isTranslating ? "Translating..." : `Translate text to selected language (${selectedVoiceLang.toUpperCase()})`}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Arabic Dialect Optimizer Option */}
            {activeLangTab === 'ar' && (
              <div className="p-4 bg-[#BCA34A]/5 border border-[#BCA34A]/20 rounded-lg flex justify-between items-center">
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs font-bold text-[#BCA34A] uppercase tracking-wider">Arabic Dialect Optimizer</span>
                  <span className="text-[10px] text-gray-400 font-medium">محسّن العامية والمصطلحات المحلية</span>
                </div>
                <button
                  className={`w-12 h-6 rounded-full p-1 transition-colors ${optimizeArabic ? 'bg-[#BCA34A]' : 'bg-black/40 border border-white/10'}`}
                  onClick={() => setOptimizeArabic(!optimizeArabic)}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${optimizeArabic ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
              </div>
            )}

            {/* Controls sliders */}
            <div className="flex flex-col gap-6 mt-2">
              <div className="flex flex-col gap-3">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                  <Activity size={14} /> Voice Tone (نبرة الصوت)
                </label>
                <div className="grid grid-cols-2 gap-2 bg-black/40 p-1 rounded-lg">
                  {([
                    { id: 'balanced', label: 'Balanced', labelAr: 'متزن ⚖️' },
                    { id: 'formal', label: 'Formal', labelAr: 'رسمي 👔' },
                    { id: 'warm', label: 'Warm', labelAr: 'دافئ ☕' },
                    { id: 'energetic', label: 'Energetic', labelAr: 'حيوي ⚡' }
                  ] as const).map((t) => (
                    <button
                      key={t.id}
                      className={`py-1.5 px-2 rounded-md text-[11px] font-semibold transition-all ${voiceTone === t.id ? 'bg-white/10 text-white shadow-sm font-bold' : 'text-gray-500 hover:text-gray-300'}`}
                      onClick={() => applyVoiceTone(t.id)}
                    >
                      {t.labelAr}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold uppercase tracking-widest text-gray-400">Speed</label>
                  <span className="text-white font-mono bg-black/40 px-2 py-1 rounded">{rate.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min={0.5} max={2.0} step={0.1}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="premium-slider"
                />
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold uppercase tracking-widest text-gray-400">Pitch</label>
                  <span className="text-white font-mono bg-black/40 px-2 py-1 rounded">{pitch.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={0.5} max={2.0} step={0.1}
                  value={pitch}
                  onChange={(e) => setPitch(Number(e.target.value))}
                  className="premium-slider"
                />
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold uppercase tracking-widest text-gray-400 flex items-center gap-1.5">
                    <Volume2 size={14} /> Master Vol
                  </label>
                  <span className="text-white font-mono bg-black/40 px-2 py-1 rounded">{Math.round(volume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0.0} max={1.0} step={0.1}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="premium-slider"
                />
              </div>
            </div>

            {/* Playback Buttons */}
            <div className="grid grid-cols-2 gap-3 mt-4 pt-6 border-t border-white/5">
              <button
                className="btn-glass !py-3"
                onClick={stopSpeech}
                disabled={!isPlaying && !isPaused}
              >
                <Square size={16} /> <span>Stop</span>
              </button>
              {isPlaying && !isPaused ? (
                <button className="btn-gold" onClick={pauseSpeech}>
                  <Pause size={16} /> <span>Pause</span>
                </button>
              ) : (
                <button className="btn-gold" onClick={playSpeech} disabled={!text.trim()}>
                  <Play size={16} /> <span>Synthesize</span>
                </button>
              )}
            </div>
          </div>

          <div className="glass-panel p-6 flex flex-col gap-5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Display Preferences</h3>
            
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-300 flex items-center gap-2">
                <BookOpen size={16} className="text-gray-500" /> Focus Mode
              </span>
              <button
                className={`w-12 h-6 rounded-full p-1 transition-colors ${focusMode ? 'bg-[#BCA34A]' : 'bg-black/40 border border-white/10'}`}
                onClick={() => setFocusMode(!focusMode)}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${focusMode ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-300 flex items-center gap-2">
                <Activity size={16} className="text-gray-500" /> Dyslexia Mode
              </span>
              <button
                className={`w-12 h-6 rounded-full p-1 transition-colors ${isDyslexiaMode ? 'bg-[#BCA34A]' : 'bg-black/40 border border-white/10'}`}
                onClick={() => setIsDyslexiaMode(!isDyslexiaMode)}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${isDyslexiaMode ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex flex-col gap-3 mt-2">
              <span className="text-sm font-medium text-gray-300 flex items-center gap-2">
                <Scaling size={16} className="text-gray-500" /> Text Scale
              </span>
              <div className="grid grid-cols-3 gap-2 bg-black/40 p-1 rounded-lg">
                {(['normal', 'large', 'extra-large'] as const).map((sz) => (
                  <button
                    key={sz}
                    className={`py-2 rounded-md text-xs font-bold transition-all ${fontSize === sz ? 'bg-white/10 text-white shadow-sm' : 'text-gray-500 hover:text-black'}`}
                    onClick={() => setFontSize(sz)}
                  >
                    {sz === 'normal' ? 'Aa' : sz === 'large' ? 'Aa+' : 'Aa++'}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </aside>

      </main>

      {/* ═══ Focus Mode Overlay ═══ */}
      {focusMode && (
        <div className="focus-overlay-bg" onClick={() => setFocusMode(false)}>
          <div className="focus-content" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center">
                  <BookOpen size={16} className="text-yellow-600" />
                </div>
                <span className="text-lg font-medium text-gray-800">Distraction-Free Reader</span>
              </div>
              <button className="btn-glass !py-2 !px-4" onClick={() => setFocusMode(false)}>
                Exit Focus
              </button>
            </div>

            <div className={`editor-container ${isDyslexiaMode ? 'dyslexia-mode' : ''} ${textSizeClass} !min-h-[50vh] !border-none !bg-white !shadow-2xl`}>
              {text ? renderHighlightedText() : <span className="text-gray-400 italic font-sans">No content to read.</span>}
            </div>

            <div className="flex justify-center gap-4">
              <button className="btn-glass !px-6" onClick={stopSpeech} disabled={!isPlaying && !isPaused}>
                <Square size={16} /> Stop
              </button>
              {isPlaying && !isPaused ? (
                <button className="btn-glass !px-6 !border-yellow-600/50 !text-yellow-600" onClick={pauseSpeech}>
                  <Pause size={16} /> Pause
                </button>
              ) : (
                <button className="btn-gold !px-8" onClick={playSpeech} disabled={!text.trim()}>
                  <Play size={16} /> Speak
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ═══ Footer ═══ */}
      <footer className="border-t border-white/5 bg-white/80 py-6 mt-auto relative z-10">
        <div className="max-w-[1600px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs text-gray-500 font-medium">
            &copy; {new Date().getFullYear()} <strong className="text-gray-800 font-bold">Eng. Yazan Saadeh</strong>. Crafted for excellence.
          </div>
          <div className="flex items-center gap-4 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
            <span>React</span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span>TypeScript</span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span>Web Speech API</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
