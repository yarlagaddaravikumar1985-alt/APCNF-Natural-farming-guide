
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { pestSolutionsData } from '../data/pestSolutionsData';
import { InfoCard } from './InfoCard';

const PestSolutions: React.FC = () => {
  const { language, t } = useLanguage();
  const currentData = pestSolutionsData[language];

  return (
    <div>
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