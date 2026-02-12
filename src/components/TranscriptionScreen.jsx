import React from 'react';

const TranscriptionScreen = ({ transcript, onNewRecording, language }) => {
  // Format current date
  const date = new Date();
  const dateString = date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const timeString = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

  // Mock waveform bars
  const waveformBars = [8, 12, 6, 16, 10, 20, 24, 14, 8, 18, 12, 22, 14, 10, 6, 12, 8];

  // Helper to split text into "paragraphs" for visual similarity
  const paragraphs = transcript ? transcript.split('. ').filter(p => p.trim() !== '') : [];

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-display relative overflow-hidden">
      {/* Top Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-5xl mx-auto w-full z-10">
        <button
          onClick={onNewRecording}
          className="group flex items-center space-x-2 text-slate-500 hover:text-primary transition-colors cursor-pointer"
        >
          <span className="material-icons">arrow_back_ios</span>
          <span className="font-medium text-lg">Recordings</span>
        </button>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <span className="text-sm font-semibold tracking-wider uppercase opacity-60">Completed</span>
        </div>
        <button className="p-2 rounded-full bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 cursor-pointer">
          <span className="material-icons text-slate-600 dark:text-slate-300">more_horiz</span>
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col items-center px-6 max-w-4xl mx-auto w-full pb-24 z-10">
        {/* Recording Info & Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-2">New Recording</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">{dateString} • {timeString}</p>
        </div>

        {/* Waveform Summary (Visualizer) */}
        <div className="w-full h-24 flex items-center justify-center space-x-1 mb-16 px-12 opacity-40">
             {waveformBars.map((height, index) => (
                <div key={`style-${index}`} className="waveform-bar w-1.5 bg-primary rounded-full" style={{ height: `${height * 4}px` }}></div>
            ))}
        </div>

        {/* Remove the duplicate loop above, I kept both by mistake in thought process but only need one. I will fix in code writing. */}
        {/* Actually the previous block had both, I will write correct code below. */}

        {/* Transcription Card */}
        <div className="w-full bg-white dark:bg-slate-900 rounded-xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-white dark:border-slate-800 flex flex-col overflow-hidden max-h-[600px]">
          {/* Card Header */}
          <div className="px-10 pt-10 pb-6 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="material-icons text-primary text-3xl">notes</span>
              <h2 className="text-2xl font-bold">Transcription</h2>
            </div>
            <div className="flex items-center bg-primary/10 text-primary px-4 py-1.5 rounded-full border border-primary/20">
              <span className="material-icons text-sm mr-2">language</span>
              <span className="text-sm font-bold uppercase tracking-wide">{language === 'ko-KR' ? 'Korean' : 'English'}</span>
            </div>
          </div>

          {/* Content Area */}
          <div className="px-10 pb-8 flex-grow overflow-hidden">
            <div className="h-full overflow-y-auto pr-4 scrollbar-hide">
              <div className="space-y-6">
                {paragraphs.length > 0 ? paragraphs.map((para, index) => (
                    <div key={index} className="group">
                        <span className="text-xs font-bold text-primary/50 block mb-1">
                            {/* Mock timestamp logic or simple index based time */}
                            00:{String(index * 10).padStart(2, '0')}
                        </span>
                        <p className="text-xl leading-relaxed text-slate-800 dark:text-slate-200 font-normal">
                            {para}.
                        </p>
                    </div>
                )) : (
                    <p className="text-xl leading-relaxed text-slate-800 dark:text-slate-200 font-normal italic">
                        No speech detected.
                    </p>
                )}
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="px-10 py-8 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
            <div className="flex space-x-3">
              <button
                onClick={() => navigator.clipboard.writeText(transcript)}
                className="flex items-center space-x-2 px-6 py-3 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-full shadow-sm hover:shadow-md transition-all active:scale-95 group cursor-pointer"
              >
                <span className="material-icons text-slate-600 dark:text-slate-300 group-hover:text-primary transition-colors">content_copy</span>
                <span className="font-semibold text-slate-700 dark:text-slate-200">Copy Text</span>
              </button>
              <button className="flex items-center space-x-2 px-6 py-3 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-full shadow-sm hover:shadow-md transition-all active:scale-95 group cursor-pointer">
                <span className="material-icons text-slate-600 dark:text-slate-300 group-hover:text-primary transition-colors">ios_share</span>
                <span className="font-semibold text-slate-700 dark:text-slate-200">Share</span>
              </button>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-3 text-slate-400 hover:text-primary transition-colors cursor-pointer">
                <span className="material-icons">edit</span>
              </button>
              <button className="p-3 text-slate-400 hover:text-rose-500 transition-colors cursor-pointer">
                <span className="material-icons">delete_outline</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Primary Action */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
        <button
          onClick={onNewRecording}
          className="flex items-center space-x-3 bg-primary text-white px-8 py-4 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <span className="material-icons">mic</span>
          </div>
          <span className="text-lg font-bold">New Recording</span>
        </button>
      </div>

      {/* Background Decoration */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-[10%] -left-[10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px]"></div>
      </div>
    </div>
  );
};

export default TranscriptionScreen;
