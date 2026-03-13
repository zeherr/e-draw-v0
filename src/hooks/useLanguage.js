'use client';


import { I18N } from '@/lib/i18n';
import { useLanguageContext } from '@/context/LanguageContext';
import { useCallback } from 'react';

export function useLanguage() {
  const { lang, changeLang, mounted } = useLanguageContext();
  return { lang, changeLang, mounted };
}

export function useTranslation() {
  const { lang } = useLanguage();
  const t = useCallback(
    (key) => (I18N[lang] && I18N[lang][key] !== undefined ? I18N[lang][key] : key),
    [lang]
  );
  return { t, lang };
}
