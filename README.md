# Voxla 🎙️✨

**Voxla** is a premium, minimalist translation and text-to-speech studio built for the web. It delivers highly accurate, sequential text reading across 75+ world languages with real-time word highlighting, integrated translation flow, custom voice tone profiles, and specialized Arabic dialect optimization.

Voxla is Day 2 of the 30-Day Web Projects Challenge by **Eng. Yazan Saadeh**.

---

## Key Features

1. **Luxury Theme Engine**: Coordinated Dark Mode (carbon black & gold accents) and Light Mode (ivory sand & gold accents) with persistence toggle.
2. **Universal Translator (75 Languages)**: Translate your text instantly and automatically update narrator options to read the translated text.
3. **Resilient Speech Chunking**: Splits long or random text inputs into sequential sentences to bypass standard browser SpeechSynthesis timeouts (such as the 15-second cut-off in Google Chrome).
4. **Narrator Cards Grid**: Browse system voices organized by language family with inferred gender profiles and flags.
5. **Arabic Dialect Optimizer (مُحسن العامية)**: Injects vowel diacritics (Tashkeel) dynamically to improve pronunciation of colloquial dialect words.
6. **Voice Tone Profiles**: Swiftly switch between Balanced, Formal, Warm Narrator, and Energetic speech rates and pitches.
7. **Accessibility Features**: Focus Mode (distraction-free reader) and Dyslexia-friendly typography.

---

## Tech Stack

- **Core**: React 19, TypeScript, Vite
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Styling**: Modern CSS Grid/Flexbox Glassmorphism
- **API**: MyMemory Translation Public API
- **Audio**: Web Speech API (SpeechSynthesis & SpeechRecognition)

---

## How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/8bbxc/voxla-speech-studio.git
   cd voxla-speech-studio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in your browser.

---

## How to Deploy on Vercel

Voxla is a pure client-side SPA (Single Page Application). You can deploy it to Vercel in seconds:

1. Install Vercel CLI globally (optional):
   ```bash
   npm install -g vercel
   ```
2. Run `vercel` in the project root folder and follow the interactive prompts.
3. Alternatively, import the repository directly in the [Vercel Dashboard](https://vercel.com/new). Vercel will automatically detect Vite and configure the build command (`npm run build`) and output directory (`dist`) for you.

---

## Credits

Crafted with passion for excellence by **Eng. Yazan Saadeh**.
- **Github**: [@8bbxc](https://github.com/8bbxc)
- **Instagram**: [@eng.yazan46](https://instagram.com/eng.yazan46)
- **Whatsapp**: [+970568203031](https://wa.me/970568203031)
