
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { UsersIcon } from './icons';

const Community: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="text-center p-8 bg-white rounded-lg shadow-md">
        <div className="flex justify-center mb-4">
            <div className="bg-brand-light-green text-white rounded-full p-4">
                <UsersIcon className="w-12 h-12" />
            </div>
        </div>
        <h2 className="text-3xl font-bold text-brand-green mb-4">{t('community_title')}</h2>
        <p className="text-gray-700 text-lg mb-2">{t('coming_soon')}</p>
        <p className="text-gray-600">{t('community_coming_soon_desc')}</p>
    </div>
  );
};

export default Community;
