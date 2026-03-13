'use client';

import { useTranslation } from '@/hooks/useLanguage';
import LangButtons from './LangButtons';

export default function Topbar({ showAdmin = false, showDisplay = false, onLogout = null }) {
  const { t } = useTranslation();

  return (
    <>
      {/* Ramadan Kareem badge above the topbar, right-aligned and closer to the corner */}
      <div style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'flex-start',
        marginTop: 4,
        marginBottom: 0,
        zIndex: 20,
        position: 'relative',
        paddingRight: 8
      }}>
        <span style={{
          fontSize: '10px',
          color: 'var(--gold-strong)',
          border: '1.2px solid var(--gold)',
          padding: '2.5px 12px',
          borderRadius: '99px',
          textTransform: 'uppercase',
          letterSpacing: '0.13em',
          background: 'rgba(30, 25, 10, 0.82)',
          fontWeight: 700,
          boxShadow: '0 2px 8px 0 rgba(199,170,109,0.08)'
        }}>
          {t('ramadan_kareem')}
        </span>
      </div>

      <div
        className="topbar"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative',
          padding: '18px 4vw 14px 4vw',
          background: 'rgba(19,19,26,0.98)',
          borderRadius: '0 0 18px 18px',
          boxShadow: '0 2px 18px 0 rgba(199,170,109,0.07)',
          marginBottom: 24,
          minHeight: 64,
          gap: 18,
        }}
      >
        {/* Ramadan Decorations */}
        <div className="ramadan-overlay">
          <div className="ramadan-pattern-bg" />
          <div className="crescent-moon" />
          <div className="star" style={{ top: '30px', right: '180px', width: '10px', height: '10px' }} />
          <div className="star" style={{ top: '80px', right: '120px', width: '8px', height: '8px', animationDelay: '1s' }} />
          <div className="star" style={{ top: '120px', right: '220px', width: '12px', height: '12px', animationDelay: '2s' }} />
          {/* Lanterns */}
          <div className="fanous fanous-1">
            <svg viewBox="0 0 40 60" fill="var(--gold)">
              <path d="M20 0 L25 10 L15 10 Z M10 10 L30 10 L35 30 L5 30 Z M5 30 L35 30 L30 50 L10 50 Z M15 50 L25 50 L20 60 Z" />
              <circle cx="20" cy="30" r="5" fill="var(--gold-strong)" opacity="0.8">
                <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
              </circle>
            </svg>
          </div>
        </div>

        {/* Left: Brand and subtitle */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              className="brand"
              style={{
                fontWeight: 800,
                fontSize: '1.25rem',
                color: 'var(--gold, #C9A84C)',
                letterSpacing: '0.08em',
                whiteSpace: 'nowrap',
                textShadow: '0 2px 12px rgba(201,168,76,0.10)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: 180,
              }}
            >
              {t('event_name')}
            </div>
          </div>
          <div
            className="subtitle"
            style={{
              fontSize: '0.95rem',
              color: '#bdbdbd',
              fontWeight: 500,
              letterSpacing: '0.04em',
              marginTop: 2,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: 200,
            }}
          >
            {showAdmin
              ? t('control_center')
              : showDisplay
              ? t('winner_reveal')
              : t(' ')}
          </div>
        </div>

        {/* Center: Actions */}
        <div
          className="top-actions"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            flexWrap: 'wrap',
            justifyContent: 'flex-end',
            minWidth: 0,
          }}
        >
          <LangButtons />
          <a
            href="/"
            className="nav-btn"
            style={{
              padding: '8px 18px',
              fontSize: '1rem',
              borderRadius: 8,
              background: 'linear-gradient(90deg, #c7aa6d 0%, #ecd19a 100%)',
              color: '#1a1a1f',
              fontWeight: 700,
              textDecoration: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-block',
              boxShadow: '0 2px 8px 0 rgba(199,170,109,0.08)',
              marginLeft: 0,
            }}
          >
            {t('guest_page')}
          </a>
          {/* Removed Engine button */}
          {!showDisplay && (
            <a
              href="/display"
              className="nav-btn"
              style={{
                padding: '8px 18px',
                fontSize: '1rem',
                borderRadius: 8,
                background: '#23232c',
                color: '#c7aa6d',
                fontWeight: 700,
                textDecoration: 'none',
                border: '1px solid #c7aa6d',
                cursor: 'pointer',
                display: 'inline-block',
                marginLeft: 0,
              }}
            >
              {t('audience_screen')}
            </a>
          )}
        </div>
      </div>
    </>
  );
}
