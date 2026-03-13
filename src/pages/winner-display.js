'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useTranslation } from '@/hooks/useLanguage';

export default function WinnerDisplayPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const [winner, setWinner] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get winner from localStorage
    const storedWinner = localStorage.getItem('currentWinner');
    if (storedWinner) {
      try {
        setWinner(JSON.parse(storedWinner));
      } catch (err) {
        // Silent fail
      }
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="winner-display-page empty">
        <div className="winner-display-content">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (!winner) {
    return (
      <div className="winner-display-page empty">
        <div className="winner-display-content">
          <h1 className="winner-display-subtitle">{t('no_winner')}</h1>
          <Link href="/admin" className="winner-display-btn">
            {t('back_to_draw')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="winner-display-page">
      {/* Top decorative line */}
      <div className="winner-display-top-line"></div>

      <div className="winner-display-content">
        {/* Label */}
        <div className="winner-display-label">
          {t('congratulations')}
        </div>

        {/* Winner Name - HUGE */}
        <h1 className="winner-display-name">{winner.name}</h1>

        {/* Phone number */}
        {winner.phoneNumber && (
          <div className="winner-display-phone">
            {winner.phoneNumber}
          </div>
        )}

        {/* Price information */}
        <div className="winner-display-prize-section">
          <div className="winner-display-prize">Range Rover</div>
          <div className="winner-display-prize-sub">{t('exclusive_experience')}</div>
        </div>

        {/* Message */}
        <div className="winner-display-message">
          <p>{t('winner_reveal')}</p>
          <p>{t('exceptional_evening')}</p>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="winner-display-bottom-line"></div>

      {/* Controls */}
      <div className="winner-display-controls">
        <Link href="/admin" className="winner-display-btn">
          {t('new_selection')}
        </Link>
      </div>

      {/* Particles */}
      <div className="winner-display-particles"></div>
    </div>
  );
}
