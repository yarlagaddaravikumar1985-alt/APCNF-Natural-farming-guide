
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { soilHealthData } from '../data/soilHealthData';
import { InfoCard } from './InfoCard';

const SoilHealth: React.FC = () => {
  const { language, t } = useLanguage();
  const currentData = soilHealthData[language];

  return (
    <div>
        <h2 className="text-3xl font-bold text-center text-brand-green mb-6">{t('soil_title')}</h2>
        <div className="space-y-6">
            {currentData.map(item => (
                <InfoCard key={item.title} item={item} />
            ))}
        </div>
    </div>
  );
};

export default SoilHealth;