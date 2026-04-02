import React, { useCallback, useState, createContext, useContext } from 'react';
import { translations, Language } from '../data/translations';
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}
const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);
const STORAGE_KEY = 'uzmed-language';
function getInitialLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && (stored === 'uz' || stored === 'ru' || stored === 'en')) {
      return stored as Language;
    }
  } catch {

    // localStorage not available
  }return 'uz';
}
interface LanguageProviderProps {
  children: ReactNode;
}
export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);
  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {

      // localStorage not available
    }}, []);
  const t = useCallback(
    (key: string): string => {
      const langTranslations = translations[language] as Record<string, string>;
      return langTranslations[key] || key;
    },
    [language]
  );
  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t
      }}>

      {children}
    </LanguageContext.Provider>);

}
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}