import React, { useState, useRef, useEffect } from 'react';
import { askGemini } from '../services/geminiService';
import { ArrowPathIcon, SparklesIcon, MicrophoneIcon, CameraIcon, XCircleIcon, SpeakerIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { useAudio } from '../contexts/AudioContext';
import { getLangCode } from '../services/speechService';
import type { ImagePart } from '../types';

interface SpeechRecognitionEvent extends Event {
    readonly resultIndex: number;
    readonly results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
    readonly length: number;
    item(index: number): SpeechRecognitionResult;
    [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
    readonly isFinal: boolean;
    readonly length: number;
    item(index: number): SpeechRecognitionAlternative;
    [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
    readonly transcript: string;
    readonly confidence: number;
}

interface SpeechRecognitionErrorEvent extends Event {
    readonly error: string;
    readonly message: string;
}

interface SpeechRecognition extends EventTarget {
    continuous: boolean;
    interimResults: boolean;
    lang: string;
    onresult: (event: SpeechRecognitionEvent) => void;
    onerror: (event: SpeechRecognitionErrorEvent) => void;
    onend: () => void;
    start(): void;
    stop(): void;
    abort(): void;
}

declare global {
    interface Window {
        SpeechRecognition?: new () => SpeechRecognition;
        webkitSpeechRecognition?: new () => SpeechRecognition;
    }
}

const SimpleMarkdown: React.FC<{ text: string }> = ({ text }) => {
    const renderBold = (text: string) => {
        return text.split('**').map((part, index) => 
            index % 2 === 1 ? <strong key={index}>{part}</strong> : part
        );
    };

    const elements: React.ReactNode[] = [];
    const lines = text.split('\n');
    let i = 0;
    while (i < lines.length) {
        const line = lines[i];

        if (line.startsWith('### ')) {
            elements.push(<h3 key={i} className="text-lg font-semibold mt-4 mb-2">{renderBold(line.substring(4))}</h3>);
            i++;
            continue;
        }
        if (line.startsWith('## ')) {
            elements.push(<h2 key={i} className="text-xl font-bold mt-4 mb-2">{renderBold(line.substring(3))}</h2>);
            i++;
            continue;
        }
        if (line.startsWith('# ')) {
            elements.push(<h1 key={i} className="text-2xl font-bold mt-4 mb-2">{renderBold(line.substring(2))}</h1>);
            i++;
            continue;
        }

        if (line.startsWith('* ') || line.startsWith('- ')) {
            const listItems = [];
            while (i < lines.length && (lines[i].startsWith('* ') || lines[i].startsWith('- '))) {
                listItems.push(<li key={`ul-li-${i}`}>{renderBold(lines[i].substring(2))}</li>);
                i++;
            }
            elements.push(<ul key={`ul-${i}`} className="list-disc pl-5 space-y-1">{listItems}</ul>);
            continue;
        }
        
        const numberedMatch = line.match(/^\d+\.\s+(.*)/);
        if (numberedMatch) {
            const listItems = [];
            while (i < lines.length && /^\d+\.\s+.*/.test(lines[i])) {
                const match = lines[i].match(/^\d+\.\s+(.*)/);
                if (match) {
                     listItems.push(<li key={`ol-li-${i}`}>{renderBold(match[1])}</li>);
                }
                i++;
            }
             elements.push(<ol key={`ol-${i}`} className="list-decimal pl-5 space-y-1">{listItems}</ol>);
            continue;
        }

        if (line.trim() !== '') {
            elements.push(<p key={i}>{renderBold(line)}</p>);
        } else {
             elements.push(<div key={`br-${i}`} className="h-2" />);
        }
        i++;
    }

    return (
        <div className="prose prose-sm max-w-none text-gray-800 space-y-2">
            {elements}
        </div>
    );
};

const AskExpert: React.FC = () => {
  const [query, setQuery] = useState('');
  const [image, setImage] = useState<ImagePart | null>(null);
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isRecording, setIsRecording] = useState(false);

  const responseRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const { t, language } = useLanguage();
  const { speak } = useAudio();

  const examplePrompts = [
      t('prompt1'),
      t('prompt2'),
      t('prompt3'),
      t('prompt4'),
  ];

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = getLangCode(language);

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[0][0].transcript;
        setQuery(prev => prev ? `${prev} ${transcript}` : transcript);
      };
      recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        console.error('Speech recognition error:', event.error);
        setError(`Speech recognition error: ${event.error}`);
      };
      recognition.onend = () => {
        setIsRecording(false);
      };
      recognitionRef.current = recognition;
    }

    return () => {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
        if (recognitionRef.current) {
          recognitionRef.current.abort();
        }
    };
  }, [language]);

  useEffect(() => {
    if (response || error) {
      responseRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [response, error]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!query.trim() && !image) || !isOnline) return;

    setIsLoading(true);
    setError('');
    setResponse('');

    try {
      const result = await askGemini(query, image, language);
      setResponse(result);
    } catch (err) {
      setError(t('error_ask_expert'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleMicClick = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
    } else {
      if(recognitionRef.current) {
        recognitionRef.current.lang = getLangCode(language);
        recognitionRef.current.start();
        setIsRecording(true);
      }
    }
  };

  const handleImageUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Data = (reader.result as string).split(',')[1];
        setImage({ data: base64Data, mimeType: file.type });
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleSpeakResponse = () => {
    if (response) {
        const langCode = getLangCode(language);
        const cleanText = response
            .replace(/### |## |# |\* /g, '')
            .replace(/\*\*/g, '')
            .replace(/^\d+\.\s+/gm, ''); 
        speak(cleanText, langCode);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="text-center p-4 bg-white rounded-lg shadow-md mb-6">
        <h2 className="text-2xl font-bold text-brand-green mb-2">{t('ask_expert_title')}</h2>
        <p className="text-gray-700">{t('ask_expert_subtitle')}</p>
      </div>
      
      {!isOnline && (
        <div className="p-4 mb-4 bg-yellow-100 text-yellow-800 rounded-lg text-center">
          {t('offline_message')}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mb-6">
        <div className="relative">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={image ? t('ask_with_image_placeholder') : t('ask_placeholder')}
              className="w-full p-3 pr-24 border border-gray-300 rounded-lg shadow-sm focus:ring-brand-green focus:border-brand-green resize-none"
              rows={4}
              disabled={isLoading || !isOnline}
            />
            <div className="absolute top-2 right-2 flex flex-col space-y-2">
                {recognitionRef.current && (
                    <button type="button" onClick={handleMicClick} disabled={!isOnline} className={`p-2 rounded-full ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}>
                        <MicrophoneIcon className="w-6 h-6" />
                    </button>
                )}
                <button type="button" onClick={handleImageUploadClick} disabled={!isOnline} className="p-2 bg-gray-200 text-gray-600 rounded-full hover:bg-gray-300">
                    <CameraIcon className="w-6 h-6" />
                </button>
                <input type="file" accept="image/*" capture="environment" ref={fileInputRef} onChange={handleImageChange} className="hidden" />
            </div>
        </div>

        {isRecording && <p className="text-center text-red-500 font-semibold mt-2">{t('listening')}</p>}

        {image && (
          <div className="mt-4 relative w-40 h-40 mx-auto">
            <img src={`data:${image.mimeType};base64,${image.data}`} alt="Upload preview" className="rounded-lg object-cover w-full h-full shadow-md" />
            <button
              type="button"
              onClick={() => setImage(null)}
              className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-lg"
              aria-label={t('remove_image')}
            >
              <XCircleIcon className="w-8 h-8 text-red-500 hover:text-red-700" />
            </button>
          </div>
        )}

        <div className="my-2 space-y-2">
            {examplePrompts.map(prompt => (
                <button
                    type="button"
                    key={prompt}
                    onClick={() => setQuery(prompt)}
                    className="w-full text-left text-sm text-brand-green bg-green-50 p-2 rounded-md hover:bg-green-100 disabled:opacity-50"
                    disabled={!isOnline}
                >
                    &rarr; {prompt}
                </button>
            ))}
        </div>
        <button
          type="submit"
          disabled={isLoading || (!query.trim() && !image) || !isOnline}
          className="mt-2 w-full bg-brand-green text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-brand-light-green transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <ArrowPathIcon className="w-5 h-5 mr-2 animate-spin" />
              {t('getting_answer')}
            </>
          ) : (
             <>
              <SparklesIcon className="w-5 h-5 mr-2" />
              {t('ask_button')}
            </>
          )}
        </button>
      </form>
      
      <div ref={responseRef}>
        {error && <div className="p-4 bg-red-100 text-red-700 rounded-lg">{error}</div>}
        {response && (
          <div className="p-6 bg-white rounded-lg shadow-inner border border-gray-200">
            <div className="flex justify-between items-center mb-4 border-b border-brand-beige pb-2">
                <h3 className="text-xl font-semibold text-brand-brown">{t('expert_response')}:</h3>
                <button
                    onClick={handleSpeakResponse}
                    className="p-2 text-brand-green hover:bg-green-50 rounded-full transition-colors"
                    aria-label="Listen to expert's response"
                >
                    <SpeakerIcon className="w-7 h-7" />
                </button>
            </div>
            <SimpleMarkdown text={response} />
          </div>
        )}
      </div>
    </div>
  );
};

export default AskExpert;
