import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { MOCK_LANGUAGES } from '@/services/mock/settingsData';
import {
  getStoredLanguageCode,
  setStoredLanguageCode,
} from '@/services/storage/preferencesStorage';
import type { LanguageOption } from '@/types';

interface LanguageContextValue {
  languages: LanguageOption[];
  selectedLanguage: LanguageOption;
  setSelectedLanguage: (languageId: string) => void;
  isReady: boolean;
}

const DEFAULT_LANGUAGE =
  MOCK_LANGUAGES.find((lang) => lang.isSelected) ?? MOCK_LANGUAGES[0];

const LanguageContext = createContext<LanguageContextValue | null>(null);

interface LanguageProviderProps {
  children: React.ReactNode;
}

const withSelection = (code: string): LanguageOption[] =>
  MOCK_LANGUAGES.map((lang) => ({
    ...lang,
    isSelected: lang.code === code,
  }));

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [languages, setLanguages] = useState<LanguageOption[]>(MOCK_LANGUAGES);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    const hydrate = async () => {
      const storedCode = await getStoredLanguageCode();
      const resolvedCode =
        storedCode && MOCK_LANGUAGES.some((lang) => lang.code === storedCode)
          ? storedCode
          : DEFAULT_LANGUAGE.code;

      if (mounted) {
        setLanguages(withSelection(resolvedCode));
        setIsReady(true);
      }
    };

    hydrate();

    return () => {
      mounted = false;
    };
  }, []);

  const setSelectedLanguage = useCallback((languageId: string) => {
    const selected = MOCK_LANGUAGES.find((lang) => lang.id === languageId);
    if (!selected) return;

    setLanguages(withSelection(selected.code));
    void setStoredLanguageCode(selected.code);
  }, []);

  const selectedLanguage = useMemo(
    () => languages.find((lang) => lang.isSelected) ?? DEFAULT_LANGUAGE,
    [languages]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      languages,
      selectedLanguage,
      setSelectedLanguage,
      isReady,
    }),
    [languages, selectedLanguage, setSelectedLanguage, isReady]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = (): LanguageContextValue => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
