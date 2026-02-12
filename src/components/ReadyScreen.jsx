import React from 'react';

const ReadyScreen = ({ onStartRecording, language, setLanguage }) => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-800 dark:text-slate-100 min-h-screen flex flex-col transition-colors duration-300 relative overflow-hidden">
      {/* Navigation Bar */}
      <nav className="w-full px-8 py-6 flex justify-between items-center max-w-7xl mx-auto z-10">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="material-icons text-white text-sm">graphic_eq</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">VoiceFlow</span>
        </div>
        <div className="flex items-center space-x-6">
          <a className="text-sm font-medium text-slate-500 hover:text-primary transition-colors cursor-pointer">Library</a>
          <a className="text-sm font-medium text-slate-500 hover:text-primary transition-colors cursor-pointer">Settings</a>
          <div className="w-10 h-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center overflow-hidden border border-primary/20">
            <span className="material-icons text-primary text-2xl">person</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 -mt-16 z-10">
        {/* Center Container */}
        <div className="w-full max-w-md flex flex-col items-center space-y-12">

          {/* Language Selection Pill */}
          <div className="relative bg-white dark:bg-slate-800/50 p-1.5 rounded-full flex items-center w-64 border border-slate-200 dark:border-slate-700 soft-shadow">
            {/* Active Indicator */}
            <div
              className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-primary rounded-full transition-all duration-300 shadow-lg shadow-primary/20 ${language === 'ko-KR' ? 'left-1.5' : 'left-[calc(50%+3px)]'}`}
            ></div>

            <button
              onClick={() => setLanguage('ko-KR')}
              className={`relative z-10 flex-1 py-2 text-sm font-semibold transition-colors ${language === 'ko-KR' ? 'text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
            >
              한국어
            </button>
            <button
              onClick={() => setLanguage('en-US')}
              className={`relative z-10 flex-1 py-2 text-sm font-semibold transition-colors ${language === 'en-US' ? 'text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
            >
              English
            </button>
          </div>

          {/* Header Text */}
          <div className="text-center space-y-3">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {language === 'ko-KR' ? '녹음 준비 완료' : 'Ready to Record'}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              {language === 'ko-KR' ? '버튼을 눌러 실시간 대화 기록을 시작하세요.' : 'Press the button to start recording real-time conversation.'}
            </p>
          </div>

          {/* Record Button Interface */}
          <div className="relative flex flex-col items-center">
            {/* Outer Pulse Rings (Decorative) */}
            <div className="absolute inset-0 -m-8 border border-primary/5 rounded-full"></div>
            <div className="absolute inset-0 -m-16 border border-primary/5 rounded-full"></div>

            <button
              onClick={onStartRecording}
              className="group relative w-32 h-32 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center soft-shadow record-glow border border-slate-100 dark:border-slate-700 transform transition-transform active:scale-95 cursor-pointer"
            >
              {/* The Record Icon */}
              <div className="w-24 h-24 rounded-full bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <div className="w-8 h-8 rounded-sm bg-primary animate-pulse"></div>
              </div>
            </button>

            <div className="mt-8 flex items-center space-x-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full">
              <span className="material-icons text-sm">mic</span>
              <span className="text-sm font-semibold uppercase tracking-wider">Ready</span>
            </div>
          </div>

          {/* Status & Tips */}
          <div className="grid grid-cols-2 gap-4 w-full pt-8 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center space-x-3 text-slate-500 dark:text-slate-400">
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <span className="material-icons text-sm">translate</span>
              </div>
              <span className="text-xs font-medium">{language === 'ko-KR' ? '실시간 번역 지원' : 'Real-time Translation'}</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-500 dark:text-slate-400">
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <span className="material-icons text-sm">cloud_done</span>
              </div>
              <span className="text-xs font-medium">{language === 'ko-KR' ? '자동 클라우드 저장' : 'Auto Cloud Save'}</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full px-8 py-8 max-w-7xl mx-auto flex justify-between items-center text-slate-400 text-xs z-10">
        <div className="flex space-x-4">
          <a className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</a>
          <a className="hover:text-primary transition-colors cursor-pointer">Terms of Service</a>
        </div>
        <div className="flex items-center space-x-1">
          <span className="material-icons text-xs text-slate-300">security</span>
          <span>All recordings are encrypted and secure.</span>
        </div>
      </footer>

      {/* Abstract Background Pattern (Subtle) */}
      <div className="fixed top-0 right-0 -z-10 w-1/3 h-1/3 bg-primary/5 blur-[120px] rounded-full"></div>
      <div className="fixed bottom-0 left-0 -z-10 w-1/4 h-1/4 bg-primary/5 blur-[100px] rounded-full"></div>
    </div>
  );
};

export default ReadyScreen;
