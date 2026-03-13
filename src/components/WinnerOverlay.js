'use client';

import { useEffect } from 'react';
import { useTranslation } from '@/hooks/useLanguage';

export default function WinnerOverlay({ isVisible, winnerName, onClose }) {
  const { t } = useTranslation();

  const launchParticles = () => {
    const colors = ['#c7aa6d', '#ecd19a', '#f5f2ea', '#d9b97c'];
    for (let i = 0; i < 90; i += 1) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.top = '-12px';
      p.style.width = 4 + Math.random() * 7 + 'px';
      p.style.height = p.style.width;
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.animationDuration = 1.2 + Math.random() * 1.9 + 's';
      p.style.animationDelay = Math.random() * 0.35 + 's';
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 2600);
    }
  };

  useEffect(() => {
    if (isVisible) {
      launchParticles();
      const timer = setTimeout(() => {
        onClose?.();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <div className={`overlay ${isVisible ? 'show' : ''}`}>
      <div className="overlay-card">
        <div className="overlay-kicker">{t('congratulations')}</div>
        <div className="overlay-name">{winnerName}</div>
        <div className="overlay-sub">{t('winner_reveal')}</div>
      </div>
    </div>
  );
}
