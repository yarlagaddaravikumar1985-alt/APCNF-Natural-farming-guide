import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

type Language = 'en' | 'te' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('te'); // Default to Telugu
  const [translations, setTranslations] = useState<Record<Language, Record<string, string>>>({ en: {}, te: {}, hi: {} });

  useEffect(() => {
    const loadTranslations = async () => {
        try {
            const [en, te, hi] = await Promise.all([
                fetch('./translations/en.json').then(res => res.json()),
                fetch('./translations/te.json').then(res => res.json()),
                fetch('./translations/hi.json').then(res => res.json()),
            ]);
            setTranslations({ en, te, hi });
        } catch(e) {
            console.error("Could not load translation files.", e);
        }
    }
    loadTranslations();
  }, []);

  useEffect(() => {
    const savedLang = localStorage.getItem('appLanguage') as Language;
    if (savedLang && ['en', 'te', 'hi'].includes(savedLang)) {
      setLanguage(savedLang);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('appLanguage', lang);
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
