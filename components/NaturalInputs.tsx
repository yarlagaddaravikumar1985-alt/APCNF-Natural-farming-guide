
import React, { useState, useMemo } from 'react';
import type { Preparation } from '../types';
import { CalculatorIcon, ShareIcon, SpeakerIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { preparationsData } from '../data/preparationsData';
import { getLangCode } from '../services/speechService';
import { useAudio } from '../contexts/AudioContext';

const JeevamruthamCalculator: React.FC = () => {
    const [water, setWater] = useState(200);
    const { t } = useLanguage();

    const calculatedIngredients = useMemo(() => {
        const ratio = water / 200;
        return {
            [t('calc_cow_dung')]: (10 * ratio).toFixed(2),
            [t('calc_cow_urine')]: (10 * ratio).toFixed(2),
            [t('calc_jaggery')]: (2 * ratio).toFixed(2),
            [t('calc_besan')]: (2 * ratio).toFixed(2),
        };
    }, [water, t]);

    return (
        <div className="mt-6 p-6 bg-green-50 rounded-lg border border-brand-green">
            <h4 className="text-xl font-semibold text-brand-green flex items-center mb-4">
                <CalculatorIcon className="w-6 h-6 mr-2" />
                {t('jeevamrutham_calculator')}
            </h4>
            <div className="mb-4">
                <label htmlFor="water" className="block text-sm font-medium text-gray-700 mb-1">{t('calc_water_amount')}</label>
                <input
                    type="number"
                    id="water"
                    value={water}
                    onChange={(e) => setWater(Number(e.target.value))}
                    className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-green focus:border-brand-green"
                />
            </div>
            <div>
                <h5 className="font-semibold mb-2">{t('calc_required_ingredients')}:</h5>
                <ul className="list-disc list-inside space-y-1 text-gray-800">
                    {Object.entries(calculatedIngredients).map(([name, quantity]) => (
                        <li key={name}><strong>{name}:</strong> {quantity}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

const PreparationCard: React.FC<{ prep: Preparation }> = ({ prep }) => {
    const { language, t } = useLanguage();
    const { speak } = useAudio();
    const langCode = getLangCode(language);

    const handleShare = () => {
        if (navigator.share) {
            let shareText = `*${prep.name} - ${t('app_title')}*\n\n`;
            shareText += `*${t('ingredients')}:*\n`;
            prep.ingredients.forEach(ing => {
                shareText += `- ${ing.name}: ${ing.quantity}\n`;
            });
            shareText += `\n*${t('method')}:*\n`;
            prep.steps.forEach((step, i) => {
                shareText += `${i + 1}. ${step.title}: ${step.description}\n`;
            });

            navigator.share({
                title: prep.name,
                text: shareText,
            }).catch(console.error);
        } else {
            alert(t('sharing_not_supported'));
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start">
                <h3 className="text-2xl font-bold text-brand-green mb-2">{prep.name}</h3>
                <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => speak(prep.description, langCode)}
                      className="p-2 text-gray-500 hover:bg-gray-100 rounded-full"
                      aria-label={`Listen to description for ${prep.name}`}
                    >
                      <SpeakerIcon className="w-6 h-6" />
                    </button>
                    <button onClick={handleShare} className="p-2 rounded-full hover:bg-gray-100 text-brand-green" title={t('share_preparation')}>
                        <ShareIcon className="w-6 h-6" />
                    </button>
                </div>
            </div>
            <p className="text-gray-600 mb-4">{prep.description}</p>
            
            <div className="mb-6">
                <h4 className="text-lg font-semibold text-brand-brown mb-2 border-b-2 border-brand-beige pb-1">{t('ingredients')}</h4>
                <ul className="list-disc list-inside space-y-1 pl-2">
                    {prep.ingredients.map((ing, i) => (
                        <li key={i}><span className="font-medium">{ing.name}:</span> {ing.quantity}</li>
                    ))}
                </ul>
            </div>

            <div>
                <h4 className="text-lg font-semibold text-brand-brown mb-2 border-b-2 border-brand-beige pb-1">{t('method')}</h4>
                <ol className="list-decimal list-inside space-y-2 pl-2">
                    {prep.steps.map((step, i) => (
                        <li key={i}>
                            <strong className="text-gray-800">{step.title}:</strong> {step.description}
                        </li>
                    ))}
                </ol>
            </div>
            {prep.id === 'jeevamrutham' && <JeevamruthamCalculator />}
        </div>
    );
};

const NaturalInputs: React.FC = () => {
  const { language, t } = useLanguage();
  const currentPreparations = preparationsData[language];
  const [activeTab, setActiveTab] = useState(currentPreparations[0].id);

  return (
    <div>
        <h2 className="text-3xl font-bold text-center text-brand-green mb-6">{t('inputs_title')}</h2>
        <div className="mb-6 flex justify-center border-b border-gray-200">
            {currentPreparations.map(prep => (
                <button
                    key={prep.id}
                    onClick={() => setActiveTab(prep.id)}
                    className={`px-4 py-2 text-lg font-medium transition-colors duration-200 -mb-px
                        ${activeTab === prep.id 
                            ? 'border-b-2 border-brand-green text-brand-green' 
                            : 'text-gray-500 hover:text-brand-light-green'
                        }`}
                >
                    {prep.name.split(' ')[0]}
                </button>
            ))}
        </div>
        <div>
            {currentPreparations.map(prep => (
                activeTab === prep.id && <PreparationCard key={prep.id} prep={prep} />
            ))}
        </div>
    </div>
  );
};

export default NaturalInputs;