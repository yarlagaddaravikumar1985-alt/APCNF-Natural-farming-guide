
import React, { useState, useEffect } from 'react';
import type { View } from '../types';
import { BookOpenIcon, BeakerIcon, ChatBubbleIcon, ClipboardDocumentListIcon, BugAntIcon, GlobeAltIcon, UsersIcon, SparklesIcon, ShareIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { getDailyTip } from '../services/geminiService';
import Weather from './Weather';

interface HomeProps {
  setView: (view: View) => void;
}

const TipOfTheDay: React.FC = () => {
    const [tip, setTip] = useState('Loading your daily tip...');
    const { t, language } = useLanguage();

    useEffect(() => {
        const fetchTip = async () => {
            setTip('Loading your daily tip...');
            const dailyTip = await getDailyTip(language);
            setTip(dailyTip);
        };
        fetchTip();
    }, [language]);

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: t('tip_of_the_day'),
                text: `${tip} - ${t('app_title')}`,
            }).catch(console.error);
        } else {
            alert(t('sharing_not_supported'));
        }
    };

    return (
        <div className="bg-white rounded-lg p-4 shadow-md text-center">
            <h3 className="text-lg font-semibold text-brand-green mb-2 flex items-center justify-center">
                <SparklesIcon className="w-5 h-5 mr-2" />
                {t('tip_of_the_day')}
            </h3>
            <p className="text-gray-700 italic">"{tip}"</p>
            <button onClick={handleShare} className="mt-3 bg-green-100 text-brand-green px-3 py-1 rounded-full text-sm font-semibold hover:bg-green-200 flex items-center mx-auto">
                <ShareIcon className="w-4 h-4 mr-2" />
                {t('share_tip')}
            </button>
        </div>
    );
};


const Home: React.FC<HomeProps> = ({ setView }) => {
  const { t } = useLanguage();

  const Card: React.FC<{
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    onClick: () => void;
  }> = ({ title, description, icon: Icon, onClick }) => (
    <div
      onClick={onClick}
      className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer flex flex-col items-center text-center transform hover:-translate-y-1"
    >
      <div className="bg-brand-light-green text-white rounded-full p-4 mb-4">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-semibold text-brand-green mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-brand-green mb-2">{t('welcome_farmer')}</h2>
        <p className="text-gray-700">{t('welcome_subtitle')}</p>
      </div>
      
      <TipOfTheDay />

      <Weather />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <Card
          title={t('learn_title')}
          description={t('learn_desc')}
          icon={BookOpenIcon}
          onClick={() => setView('learn')}
        />
        <Card
          title={t('my_crops_title')}
          description={t('my_crops_desc')}
          icon={ClipboardDocumentListIcon}
          onClick={() => setView('myCrops')}
        />
        <Card
          title={t('inputs_title')}
          description={t('inputs_desc')}
          icon={BeakerIcon}
          onClick={() => setView('inputs')}
        />
        <Card
          title={t('pests_title')}
          description={t('pests_desc')}
          icon={BugAntIcon}
          onClick={() => setView('pests')}
        />
        <Card
          title={t('soil_title')}
          description={t('soil_desc')}
          icon={GlobeAltIcon}
          onClick={() => setView('soil')}
        />
        <Card
          title={t('ask_expert_title')}
          description={t('ask_expert_desc')}
          icon={ChatBubbleIcon}
          onClick={() => setView('ask')}
        />
        <div className="col-span-2 md:col-span-3">
             <Card
                title={t('community_title')}
                description={t('community_desc')}
                icon={UsersIcon}
                onClick={() => setView('community')}
            />
        </div>
      </div>
    </div>
  );
};

export default Home;
