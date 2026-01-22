
import React, { useState, useRef, useEffect } from 'react';
import { askGemini } from '../services/geminiService';
import { ArrowPathIcon, SparklesIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';

// Simple markdown-to-JSX parser
const SimpleMarkdown: React.FC<{ text: string }> = ({ text }) => {
    const lines = text.split('\n');
    return (
        <div className="prose prose-sm max-w-none text-gray-800">
            {lines.map((line, i) => {
                if (line.startsWith('### ')) {
                    return <h3 key={i} className="text-lg font-semibold mt-4 mb-2">{line.substring(4)}</h3>;
                }
                if (line.startsWith('## ')) {
                    return <h2 key={i} className="text-xl font-bold mt-4 mb-2">{line.substring(3)}</h2>;
                }
                if (line.startsWith('# ')) {
                    return <h1 key={i} className="text-2xl font-bold mt-4 mb-2">{line.substring(2)}</h1>;
                }
                if (line.startsWith('* ')) {
                    return <li key={i} className="ml-4 list-disc">{line.substring(2)}</li>;
                }
                if (line.trim() === '') {
                    return <br key={i} />;
                }
                // Basic bold support with **text**
                const parts = line.split('**');
                const renderedParts = parts.map((part, index) => 
                  index % 2 === 1 ? <strong key={index}>{part}</strong> : part
                );
                
                return <p key={i}>{renderedParts}</p>;
            })}
        </div>
    );
};

const AskExpert: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const responseRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  const examplePrompts = [
      t('prompt1'),
      t('prompt2'),
      t('prompt3'),
  ];

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (response || error) {
      responseRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [response, error]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || !isOnline) return;

    setIsLoading(true);
    setError('');
    setResponse('');

    try {
      const result = await askGemini(query);
      setResponse(result);
    } catch (err) {
      setError(t('error_ask_expert'));
    } finally {
      setIsLoading(false);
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
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('ask_placeholder')}
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-brand-green focus:border-brand-green resize-none"
          rows={4}
          disabled={isLoading || !isOnline}
        />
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
          disabled={isLoading || !query.trim() || !isOnline}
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
            <h3 className="text-xl font-semibold text-brand-brown mb-4">{t('expert_response')}:</h3>
            <SimpleMarkdown text={response} />
          </div>
        )}
      </div>
    </div>
  );
};

export default AskExpert;
