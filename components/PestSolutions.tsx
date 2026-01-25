
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { pestSolutionsData } from '../data/pestSolutionsData';
import { InfoCard } from './InfoCard';
import { ArrowLeftIcon } from './icons';
import type { View } from '../types';

interface PestSolutionsProps {
  setView: (view: View) => void;
}

const PestSolutions: React.FC<PestSolutionsProps> = ({ setView }) => {
  const { language, t } = useLanguage();
  const currentData = pestSolutionsData[language];

  return (
    <div>
        <button onClick={() => setView('home')} className="flex items-center text-brand-green font-semibold mb-6 hover:underline">
            <ArrowLeftIcon className="w-5 h-5 mr-2" />
            {t('back_to_home')}
        </button>
        <h2 className="text-3xl font-bold text-center text-brand-green mb-6">{t('pests_title')}</h2>
        <div className="space-y-6">
            {currentData.map(item => (
                <InfoCard key={item.title} item={item} />
            ))}
        </div>
    </div>
  );
};

export default PestSolutions;
