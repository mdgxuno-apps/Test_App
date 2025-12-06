
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language, TRANSLATIONS } from '../utils/translations';
import { Program } from '../types';
import { getProgramData } from '../constants';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof TRANSLATIONS['en'], placeholders?: Record<string, string>) => string;
  program: Program;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: keyof typeof TRANSLATIONS['en'], placeholders?: Record<string, string>) => {
    let text = TRANSLATIONS[language][key] || TRANSLATIONS['en'][key] || key;
    
    if (placeholders) {
      Object.entries(placeholders).forEach(([k, v]) => {
        text = text.replace(`{${k}}`, v);
      });
    }
    return text;
  };

  const program = getProgramData(language);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, program }}>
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
