import { useEffect, useState } from 'react';
import type { Language } from '../i18n/types';

const STORAGE_KEY = 'janswar-language';

/**
 * Manages the active interface language with Kannada ('kn') as the default
 * primary language and English ('en') as the secondary language.
 */
export function useLanguage() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'kn' || saved === 'en') {
        return saved;
      }
    } catch {
      // Ignore storage access errors in restricted browsing contexts.
    }
    return 'kn';
  });

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === 'kn'
        ? 'ಜನಸ್ವರ | JanSwar — ಜನರ ಧ್ವನಿ'
        : 'ಜನಸ್ವರ | JanSwar — The Voice of the People';
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors.
    }
  }, [language]);

  return { language, setLanguage };
}
