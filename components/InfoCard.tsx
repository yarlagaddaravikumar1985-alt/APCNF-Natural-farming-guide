
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAudio } from '../contexts/AudioContext';
import { getLangCode } from '../services/speechService';
import { SpeakerIcon } from './icons';
import type { InfoCardData } from '../types';

export const InfoCard: React.FC<{ item: InfoCardData }> = ({ item }) => {
    const { language } = useLanguage();
    const { speak } = useAudio();
    
    const contentText = `${item.mainText} ${item.points.join('. ')}`;

    const handleSpeak = () => {
        const langCode = getLangCode(language);
        speak(`${item.title}. ${contentText}`, langCode);
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start mb-2">
                <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 bg-brand-light-green text-white rounded-full p-3 mt-1">
                        <item.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-semibold text-brand-green">{item.title}</h3>
                </div>
                <button 
                  onClick={handleSpeak}
                  className="p-2 text-gray-500 hover:bg-gray-100 rounded-full"
                  aria-label={`Listen to section on ${item.title}`}
                >
                  <SpeakerIcon className="w-6 h-6" />
                </button>
            </div>
            <div className="mt-1 text-gray-700 space-y-2 pl-14">
                <p>{item.mainText}</p>
                <ul className="list-disc list-inside pl-2">
                    {item.points.map((point, i) => (
                        <li key={i}>{point}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};
