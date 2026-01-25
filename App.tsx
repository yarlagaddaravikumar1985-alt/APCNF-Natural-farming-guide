
import React, { useState, useEffect } from 'react';
import type { View } from './types';
import BottomNav from './components/BottomNav';
import Home from './components/Home';
import LearnNaturalFarming from './components/LearnApcnf';
import NaturalInputs from './components/NaturalInputs';
import AskExpert from './components/AskExpert';
import MyCrops from './components/MyCrops';
import PestSolutions from './components/PestSolutions';
import SoilHealth from './components/SoilHealth';
import Community from './components/Community';
import Settings from './components/Settings';
import { useLanguage } from './contexts/LanguageContext';
import { initSpeechService } from './services/speechService';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const { t } = useLanguage();

  useEffect(() => {
    initSpeechService();
  }, []);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home setView={setCurrentView} />;
      case 'learn':
        return <LearnNaturalFarming setView={setCurrentView} />;
      case 'inputs':
        return <NaturalInputs />;
      case 'ask':
        return <AskExpert />;
      case 'myCrops':
        return <MyCrops />;
      case 'pests':
        return <PestSolutions setView={setCurrentView} />;
      case 'soil':
        return <SoilHealth setView={setCurrentView} />;
      case 'community':
        return <Community />;
      case 'settings':
        return <Settings />;
      default:
        return <Home setView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-beige text-brand-text font-sans flex flex-col">
      <header className="bg-brand-green text-white p-4 flex justify-between items-center shadow-md sticky top-0 z-10">
        <h1 className="text-xl font-bold">{t('app_title')}</h1>
      </header>
      
      <main className="flex-grow p-4 pb-24">
        {renderView()}
      </main>

      <BottomNav activeView={currentView} setView={setCurrentView} />
    </div>
  );
};

export default App;
