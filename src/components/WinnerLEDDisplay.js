'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from '@/hooks/useLanguage';

export default function WinnerLEDDisplay({ isVisible, winnerName, winnerPhone, onClose }) {
  const { t } = useTranslation();
  const [showContent, setShowContent] = useState(false);

  const launchLEDParticles = () => {
    const colors = ['#c7aa6d', '#ecd19a', '#f5f2ea', '#d9b97c'];
    // More particles for large display
    for (let i = 0; i < 200; i += 1) {
      const p = document.createElement('div');
      p.className = 'led-particle';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.top = '-20px';
      p.style.width = 8 + Math.random() * 16 + 'px';
      p.style.height = p.style.width;
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.animationDuration = 2 + Math.random() * 2.5 + 's';
      p.style.animationDelay = Math.random() * 0.5 + 's';
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 4600);
    }
  };

  useEffect(() => {
    if (isVisible) {
      setShowContent(true);
      launchLEDParticles();
      
      // Auto close after 8 seconds
      const timer = setTimeout(() => {
        onClose?.();
      }, 8000);
      return () => clearTimeout(timer);
    } else {
      setShowContent(false);
    }
  }, [isVisible, onClose]);

  return (
    <div className={`led-display-wrapper ${isVisible ? 'led-show' : ''}`}>
      {/* Background pattern */}
      <div className="led-background-pattern"></div>
      
      {/* Main content */}
      <div className={`led-display-content ${showContent ? 'led-content-visible' : ''}`}>
        {/* Top decorative line */}
        <div className="led-top-decoration"></div>

        {/* Kicker text */}
        <div className="led-kicker">
          <span className="led-kicker-text">🎊 {t('congratulations')} 🎊</span>
        </div>

        {/* Winner name - Large and prominent */}
        <div className="led-winner-section">
          <div className="led-name-label">{t('the_winner')}</div>
          <h1 className="led-winner-name">{winnerName}</h1>
          {winnerPhone && <div className="led-winner-phone">{winnerPhone}</div>}
        </div>

        {/* Prize info */}
        <div className="led-prize-section">
          <div className="led-prize-label">Range Rover</div>
          <div className="led-prize-text">{t('showroom_experience')}</div>
        </div>

        {/* Bottom decorative line */}
        <div className="led-bottom-decoration"></div>

        {/* Ramadan message */}
        <div className="led-footer">
          <p className="led-footer-text">{t('special_night')}</p>
        </div>
      </div>

      {/* Spotlight effect */}
      <div className="led-spotlight"></div>
    </div>
  );
}
