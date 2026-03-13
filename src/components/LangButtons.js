'use client';

import { useLanguage } from '@/hooks/useLanguage';

export default function LangButtons() {
  const { lang, changeLang } = useLanguage();

  if (!lang) return null;

  return (
    <div className="lang-wrap">
      <button
        className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
        data-lang="en"
        onClick={() => changeLang('en')}
      >
        EN
      </button>
      <button
        className={`lang-btn ${lang === 'fr' ? 'active' : ''}`}
        data-lang="fr"
        onClick={() => changeLang('fr')}
      >
        FR
      </button>
    </div>
  );
}
