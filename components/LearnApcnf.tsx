
import React from 'react';
import { pillarsData } from '../data/pillarsData';
import { useLanguage } from '../contexts/LanguageContext';
import { SpeakerIcon } from './icons';
import { getLangCode } from '../services/speechService';
import { useAudio } from '../contexts/AudioContext';

const LearnNaturalFarming: React.FC = () => {
  const { language, t } = useLanguage();
  const { speak } = useAudio();
  const currentItems = pillarsData[language];
  const langCode = getLangCode(language);

  return (
    <div>
      <h2 className="text-3xl font-bold text-center text-brand-green mb-6">{t('learn_title')}</h2>
      <div className="space-y-6">
        {currentItems.map((item) => (
          <div key={item.name} className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4 transition-transform transform hover:scale-105">
            <div className="flex-shrink-0 bg-brand-light-green text-white rounded-full p-3">
              <item.icon className="w-7 h-7" />
            </div>
            <div className="flex-grow">
              <h3 className="text-xl font-semibold text-brand-green">{item.name} <span className="text-lg text-brand-brown">({item.teluguName})</span></h3>
              <p className="mt-1 text-gray-700">{item.description}</p>
            </div>
            <button 
              onClick={() => speak(`${item.name}. ${item.description}`, langCode)}
              className="p-2 text-gray-500 hover:bg-gray-100 rounded-full"
              aria-label={`Listen to description for ${item.name}`}
            >
              <SpeakerIcon className="w-6 h-6" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LearnNaturalFarming;
