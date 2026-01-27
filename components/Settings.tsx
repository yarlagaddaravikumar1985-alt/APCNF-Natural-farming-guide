
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAudio } from '../contexts/AudioContext';
import { useAuth } from '../contexts/AuthContext';
import { LanguageIcon, SpeakerIcon } from './icons';
import Auth from './Auth';
import Profile from './Profile';

const Settings: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { isAudioEnabled, toggleAudio } = useAudio();
  const { isAuthenticated } = useAuth();

  const languages: Record<string, string> = {
    te: 'తెలుగు',
    en: 'English',
    hi: 'हिन्दी',
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-center text-brand-green mb-6">{t('settings_title')}</h2>
      <div className="space-y-6 max-w-md mx-auto">
        
        {isAuthenticated ? <Profile /> : <Auth />}

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-brand-green mb-4 flex items-center">
            <LanguageIcon className="w-6 h-6 mr-2" />
            {t('language_setting')}
          </h3>
          <p className="text-gray-600 mb-3">{t('language_setting_desc')}</p>
          <div className="flex space-x-2">
            {Object.entries(languages).map(([code, name]) => (
              <button
                key={code}
                onClick={() => setLanguage(code as 'en' | 'te' | 'hi')}
                className={`flex-1 py-2 px-4 rounded-md font-semibold transition-colors duration-200 ${
                  language === code
                    ? 'bg-brand-green text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-brand-green mb-4 flex items-center">
            <SpeakerIcon className="w-6 h-6 mr-2" />
            {t('audio_setting')}
          </h3>
          <div className="flex justify-between items-center">
            <p className="text-gray-600">{t('audio_setting_desc')}</p>
            <button
              onClick={toggleAudio}
              className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-300 ${
                isAudioEnabled ? 'bg-brand-green' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-300 ${
                  isAudioEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
