'use client';

import { useTranslation } from '@/hooks/useLanguage';

export default function AdminStats({ entries, blockedAttempts, lastWinner, capacityPercentage }) {
  const { t } = useTranslation();

  const registeredToday = entries
    ? entries.filter(
        (e) =>
          new Date(e.timestamp).toDateString() ===
          new Date().toDateString()
      ).length
    : 0;

  return (
    <>
      <div className="stats">
        <div className="stat" style={{ opacity: 0, animation: 'fadeUp 0.6s ease 0.1s forwards' }}>
          <div className="label">{t('total')}</div>
          <div className="value" style={{ fontSize: '28px' }}>{entries ? entries.length : 0}</div>
        </div>
        <div className="stat" style={{ opacity: 0, animation: 'fadeUp 0.6s ease 0.2s forwards' }}>
          <div className="label">{t('limit')}</div>
          <div className="value" style={{ fontSize: '28px' }}>150</div>
        </div>
        <div className="stat" style={{ opacity: 0, animation: 'fadeUp 0.6s ease 0.3s forwards' }}>
          <div className="label">{t('today')}</div>
          <div className="value" style={{ fontSize: '28px' }}>{registeredToday}</div>
        </div>
        <div className="stat" style={{ opacity: 0, animation: 'fadeUp 0.6s ease 0.4s forwards' }}>
          <div className="label">{t('blocked')}</div>
          <div className="value" style={{ fontSize: '28px' }}>{blockedAttempts || 0}</div>
        </div>
        <div className="stat" style={{ opacity: 0, animation: 'fadeUp 0.6s ease 0.5s forwards' }}>
          <div className="label">{t('winner')}</div>
          <div className="value" style={{ fontSize: '13px', minHeight: '24px' }}>
            {lastWinner ? lastWinner.name : '◇'}
          </div>
        </div>
      </div>

      <div className="progress-wrap" style={{ marginBottom: '14px', marginTop: '14px', opacity: 0, animation: 'fadeUp 0.7s ease 0.6s forwards' }}>
        <div
          className="progress-bar"
          style={{ 
            width: `${capacityPercentage || 0}%`,
            transition: 'width 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}
        />
      </div>
    </>
  );
}
