
import React from 'react';
import type { View, NavItem } from '../types';
import { HomeIcon, ClipboardDocumentListIcon, BeakerIcon, UsersIcon, CogIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';

interface BottomNavProps {
  activeView: View;
  setView: (view: View) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeView, setView }) => {
  const { t } = useLanguage();
  
  const navItems: (Omit<NavItem, 'label' | 'id'> & { id: 'home' | 'myCrops' | 'inputs' | 'community' | 'settings' })[] = [
    { id: 'home', icon: HomeIcon },
    { id: 'myCrops', icon: ClipboardDocumentListIcon },
    { id: 'inputs', icon: BeakerIcon },
    { id: 'community', icon: UsersIcon },
    { id: 'settings', icon: CogIcon },
  ];

  const labels: Record<string, string> = {
    home: t('nav_home'),
    myCrops: t('nav_my_crops'),
    inputs: t('nav_inputs'),
    community: t('nav_community'),
    settings: t('nav_settings'),
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
      <div className="flex justify-around max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          const colorClass = isActive ? 'text-brand-green' : 'text-gray-500 hover:text-brand-light-green';

          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`flex flex-col items-center justify-center w-full pt-3 pb-2 transition-colors duration-200 ${colorClass}`}
            >
              <item.icon className="w-6 h-6 mb-1" />
              <span className={`text-xs font-medium ${isActive ? 'font-bold' : ''}`}>{labels[item.id]}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
