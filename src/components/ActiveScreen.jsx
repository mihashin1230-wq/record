import React, { useState, useEffect, useRef } from 'react';

const ActiveScreen = ({ onStopRecording, language }) => {
  const [duration, setDuration] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');

  const recognitionRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    // Initialize Speech Recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = language;

      recognitionRef.current.onresult = (event) => {
        let final = '';
        let interim = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            final += event.results[i][0].transcript;
          } else {
            interim += event.results[i][0].transcript;
          }
        }

        if (final) {
            setTranscript(prev => prev + ' ' + final);
        }
        setInterimTranscript(interim);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        if (event.error === 'not-allowed') {
             alert('Microphone access is denied. Please allow microphone access to use this feature.');
        }
      };

      recognitionRef.current.onend = () => {
          // Restart if it stops unexpectedly
           if (recognitionRef.current) {
               try {
                   recognitionRef.current.start();
               } catch {
                   // ignore
               }
           }
      };

      try {
        recognitionRef.current.start();
      } catch {
          // ignore
      }
    } else {
      alert('Your browser does not support Web Speech API. Please use Chrome.');
    }

    // Start Timer
    const startTime = Date.now();
    timerRef.current = setInterval(() => {
        setDuration(Date.now() - startTime);
    }, 50);

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current = null;
      }
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [language]);

  const handleStop = () => {
    if (recognitionRef.current) {
        // Remove onend handler to prevent auto-restart
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
        recognitionRef.current = null; // Ensure it's cleared
    }
    if (timerRef.current) {
        clearInterval(timerRef.current);
    }
    onStopRecording(transcript + (interimTranscript ? ' ' + interimTranscript : ''), duration);
  };

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    const centiseconds = Math.floor((ms % 1000) / 10).toString().padStart(2, '0');
    return { minutes, seconds, centiseconds };
  };

  const { minutes, seconds, centiseconds } = formatTime(duration);

  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col items-center justify-between p-8 overflow-hidden relative">
      {/* Top Header Navigation */}
      <header className="w-full max-w-5xl flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="material-icons text-white text-xl">mic</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">EchoFlow</span>
        </div>
        {/* Dimmed Language Toggle during active recording */}
        <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-md p-1 rounded-full border border-slate-200/50 dark:border-slate-700/50 flex gap-1 opacity-50 cursor-not-allowed">
          <button className={`px-5 py-2 rounded-full text-xs font-semibold shadow-sm ${language === 'ko-KR' ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>KR</button>
          <button className={`px-5 py-2 rounded-full text-xs font-semibold ${language === 'en-US' ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>EN</button>
        </div>
        <div className="flex items-center gap-4">
          <button className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:bg-white dark:hover:bg-slate-800 transition-colors">
            <span className="material-icons text-xl">settings</span>
          </button>
        </div>
      </header>

      {/* Main Recording Interface */}
      <main className="flex flex-col items-center justify-center relative w-full h-full max-w-2xl z-10">
        {/* Recording Status & Timer */}
        <div className="text-center mb-16 relative z-10">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="recording-dot w-2 h-2 bg-red-500 rounded-full"></span>
            <span className="text-sm font-semibold text-slate-400 tracking-widest uppercase">Recording Live</span>
          </div>
          <div className="text-7xl font-light tracking-tighter text-slate-900 dark:text-white tabular-nums">
            {minutes}:{seconds}<span className="text-primary">.{centiseconds}</span>
          </div>
        </div>

        {/* Central Hub with Waveform Visualization */}
        <div className="relative flex items-center justify-center w-full h-[400px]">
          {/* Fluid Waveform Layers (Decorative SVG Shapes) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Layer 3: Faintest outer wave */}
            <div className="absolute w-[380px] h-[380px] bg-primary/5 dark:bg-primary/10 rounded-full wave-pulse-delayed"></div>
            {/* Layer 2: Middle wave */}
            <div className="absolute w-[280px] h-[280px] bg-primary/10 dark:bg-primary/20 rounded-full wave-pulse"></div>
            {/* Layer 1: Inner wave */}
            <div className="absolute w-[180px] h-[180px] bg-primary/20 dark:bg-primary/30 rounded-full animate-pulse"></div>
            {/* Fluid SVG Path simulation */}
            <svg className="absolute w-[450px] h-[450px] opacity-40" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path className="opacity-10" d="M44.7,-76.4C58.3,-69.2,69.8,-57.4,77.5,-43.7C85.2,-30,89.1,-15,88.4,-0.4C87.7,14.2,82.4,28.4,74.5,41.7C66.6,55,56.1,67.5,42.9,74.7C29.7,81.9,13.8,83.8,-1.7,86.7C-17.1,89.6,-34.3,93.5,-48.7,87.6C-63.1,81.7,-74.8,66,-82.2,49.5C-89.6,33.1,-92.7,16.5,-91.1,0.9C-89.5,-14.7,-83.2,-29.3,-74.3,-43.1C-65.4,-56.9,-53.9,-69.9,-40.4,-77.2C-26.9,-84.5,-13.4,-86.1,1.1,-88.1C15.6,-90.1,31.1,-83.6,44.7,-76.4Z" fill="#197fe6" transform="translate(100 100)"></path>
              <path className="opacity-20" d="M38.1,-63.9C50.1,-56.3,61.1,-46.8,68.4,-34.9C75.7,-23.1,79.4,-8.8,78.3,5C77.2,18.8,71.4,32.1,62.3,43.2C53.2,54.3,40.9,63.2,27.3,68.1C13.7,73,-1.1,73.9,-15.8,71.7C-30.5,69.5,-45.1,64.2,-56.9,54.7C-68.7,45.2,-77.7,31.5,-81.2,16.5C-84.7,1.5,-82.7,-14.8,-76.1,-29.4C-69.5,-44,-58.3,-56.9,-44.8,-63.8C-31.3,-70.7,-15.7,-71.6,-0.4,-71C14.9,-70.4,26.1,-71.5,38.1,-63.9Z" fill="#197fe6" transform="translate(100 100)"></path>
            </svg>
          </div>

          {/* Stop Button Central Control */}
          <button
            onClick={handleStop}
            className="relative z-20 group cursor-pointer"
          >
            <div className="absolute -inset-4 bg-primary/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-32 h-32 bg-primary rounded-full flex items-center justify-center shadow-2xl shadow-primary/40 transform active:scale-95 transition-transform">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <div className="w-6 h-6 bg-primary rounded-sm"></div>
              </div>
            </div>
          </button>

          {/* Transcription Floating Preview */}
          <div className="absolute bottom-0 w-full max-w-sm">
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border border-white/50 dark:border-slate-700/50 p-4 rounded-xl shadow-xl">
              <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed italic">
                 {interimTranscript || (transcript ? transcript.split(' ').slice(-10).join(' ') + '...' : "Listening...")}
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-[10px] font-bold text-primary tracking-widest uppercase">Live Transcript</span>
                <span className="text-[10px] text-slate-400">{language === 'ko-KR' ? 'KO Detected' : 'EN Detected'}</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Footer Actions */}
      <footer className="w-full max-w-5xl flex flex-col md:flex-row justify-between items-center gap-6 mt-8 z-10">
        <div className="flex items-center gap-6">
          <button className="flex items-center gap-2 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer">
            <span className="material-icons">pause_circle</span>
            <span className="text-sm font-semibold">Pause Recording</span>
          </button>
          <button className="flex items-center gap-2 text-slate-400 cursor-not-allowed">
            <span className="material-icons">add_circle_outline</span>
            <span className="text-sm font-semibold">Add Marker</span>
          </button>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex -space-x-3">
             <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 border-2 border-background-light dark:border-background-dark flex items-center justify-center text-[10px] font-bold text-slate-500 overflow-hidden">
                <span className="material-icons text-slate-400">person</span>
             </div>
             <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 border-2 border-background-light dark:border-background-dark flex items-center justify-center text-[10px] font-bold text-slate-500 overflow-hidden">
                <span className="material-icons text-slate-400">person</span>
             </div>
            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 border-2 border-background-light dark:border-background-dark flex items-center justify-center text-[10px] font-bold text-slate-500">+4</div>
          </div>
          <span className="text-xs font-medium text-slate-400">Collaboration enabled</span>
        </div>
      </footer>

      {/* Background Decoration */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-40">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400/5 rounded-full blur-[100px]"></div>
      </div>
    </div>
  );
};

export default ActiveScreen;
