import React, { useState } from 'react';
import ReadyScreen from './components/ReadyScreen';
import ActiveScreen from './components/ActiveScreen';
import TranscriptionScreen from './components/TranscriptionScreen';

function App() {
  const [screen, setScreen] = useState('ready'); // 'ready', 'active', 'transcription'
  const [language, setLanguage] = useState('ko-KR');
  const [transcript, setTranscript] = useState('');

  const handleStartRecording = () => {
    setScreen('active');
  };

  const handleStopRecording = (finalTranscript) => {
    setTranscript(finalTranscript);
    setScreen('transcription');
  };

  const handleNewRecording = () => {
    setTranscript('');
    setScreen('ready');
  };

  return (
    <>
      {screen === 'ready' && (
        <ReadyScreen
          onStartRecording={handleStartRecording}
          language={language}
          setLanguage={setLanguage}
        />
      )}
      {screen === 'active' && (
        <ActiveScreen
          onStopRecording={handleStopRecording}
          language={language}
        />
      )}
      {screen === 'transcription' && (
        <TranscriptionScreen
          transcript={transcript}
          onNewRecording={handleNewRecording}
          language={language}
        />
      )}
    </>
  );
}

export default App;
