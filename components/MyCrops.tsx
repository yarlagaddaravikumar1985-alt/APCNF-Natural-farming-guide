
import React, { useState } from 'react';
import { cropDataContent } from '../data/cropData';
import type { Crop, FarmingPhase } from '../types';
import { ArrowLeftIcon, ChevronDownIcon, SpeakerIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { getLangCode } from '../services/speechService';
import { useAudio } from '../contexts/AudioContext';

const AccordionItem: React.FC<{
    phase: FarmingPhase;
    isOpen: boolean;
    onClick: () => void;
}> = ({ phase, isOpen, onClick }) => {
    const { language, t } = useLanguage();
    const { speak } = useAudio();
    const langCode = getLangCode(language);
    
    const speakAll = (textToSpeak: string) => {
        speak(textToSpeak, langCode);
    };

    const phaseTextForSpeech = `${phase.title}. ${phase.steps.map(s => `${s.title}: ${s.details}`).join('. ')}`;

    return (
        <div className="border-b border-gray-200">
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center p-4 text-left font-semibold text-brand-green bg-gray-50 hover:bg-gray-100"
            >
                <span>{phase.title}</span>
                <div className="flex items-center">
                    <button 
                      onClick={(e) => { e.stopPropagation(); speakAll(phaseTextForSpeech); }}
                      className="p-1 text-gray-400 hover:bg-gray-200 rounded-full mr-2"
                      aria-label={`Listen to phase ${phase.title}`}
                    >
                      <SpeakerIcon className="w-5 h-5" />
                    </button>
                    <ChevronDownIcon className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </div>
            </button>
            {isOpen && (
                <div className="p-4 bg-white">
                    <ul className="space-y-3">
                        {phase.steps.map((step, index) => (
                            <li key={index} className="flex items-start">
                                <span className="text-brand-green font-bold mr-2 mt-1">&#10003;</span>
                                <div className="flex-grow">
                                    <strong className="text-gray-800">{step.title}:</strong>
                                    <p className="text-gray-600 pl-1">{step.details}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                    {phase.teachingPoints && (
                        <div className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-400">
                            <h4 className="font-bold text-yellow-800">{t('trainer_takeaways')}</h4>
                            <ul className="list-disc list-inside mt-2 text-yellow-700">
                                {phase.teachingPoints.map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

const CropDetailView: React.FC<{ crop: Crop; onBack: () => void }> = ({ crop, onBack }) => {
    const [openPhase, setOpenPhase] = useState<string | null>(crop.phases[0]?.title ?? null);
    const { t } = useLanguage();
    
    return (
        <div>
            <button onClick={onBack} className="flex items-center text-brand-green font-semibold mb-4 hover:underline">
                <ArrowLeftIcon className="w-5 h-5 mr-2" />
                {t('back_to_crops')}
            </button>
            <div className="flex items-center mb-4">
                <div className="bg-brand-light-green text-white rounded-full p-3 mr-4">
                    <crop.icon className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold text-brand-green">{crop.name} <span className="text-2xl text-brand-brown">({crop.teluguName})</span></h2>
            </div>
            <div className="rounded-lg shadow-md overflow-hidden border border-gray-200">
                {crop.phases.map(phase => (
                    <AccordionItem
                        key={phase.title}
                        phase={phase}
                        isOpen={openPhase === phase.title}
                        onClick={() => setOpenPhase(openPhase === phase.title ? null : phase.title)}
                    />
                ))}
            </div>
        </div>
    );
};

const MyCrops: React.FC = () => {
    const [selectedCrop, setSelectedCrop] = useState<Crop | null>(null);
    const { language, t } = useLanguage();
    const cropData = cropDataContent[language];

    if (selectedCrop) {
        return <CropDetailView crop={selectedCrop} onBack={() => setSelectedCrop(null)} />;
    }

    return (
        <div>
            <h2 className="text-3xl font-bold text-center text-brand-green mb-6">{t('my_crops_title')}</h2>
            <div className="grid grid-cols-2 gap-4">
                {cropData.map(crop => (
                    <div
                        key={crop.id}
                        onClick={() => setSelectedCrop(crop)}
                        className="bg-white rounded-lg p-4 shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer flex flex-col items-center text-center transform hover:-translate-y-1"
                    >
                        <div className="bg-brand-light-green text-white rounded-full p-3 mb-3">
                            <crop.icon className="w-7 h-7" />
                        </div>
                        <h3 className="text-lg font-semibold text-brand-green">{crop.name}</h3>
                        <p className="text-sm text-brand-brown">{crop.teluguName}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyCrops;