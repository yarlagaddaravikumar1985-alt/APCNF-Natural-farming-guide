
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { speak as speakService, getLangCode } from '../services/speechService';

type Language = 'en' | 'te' | 'hi';
type LangCode = 'en-US' | 'te-IN' | 'hi-IN';

interface AudioContextType {
  isAudioEnabled: boolean;
  toggleAudio: () => void;
  speak: (text: string, langCode: LangCode) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAudioEnabled, setIsAudioEnabled] = useState(() => {
    const saved = localStorage.getItem('isAudioEnabled');
    return saved !== null ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem('isAudioEnabled', JSON.stringify(isAudioEnabled));
  }, [isAudioEnabled]);
  
  const toggleAudio = () => {
    setIsAudioEnabled(prev => !prev);
  };

  const speak = (text: string, langCode: LangCode) => {
    if (isAudioEnabled) {
        speakService(text, langCode);
    }
  };

  return (
    <AudioContext.Provider value={{ isAudioEnabled, toggleAudio, speak }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
