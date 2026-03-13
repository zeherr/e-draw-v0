'use client';

import { useTranslation } from '@/hooks/useLanguage';
import WheelScroller from './WheelScroller';

export default function AdminDraw({
  winner,
  winnerIndex = -1,
  onStartDraw,
  onResetDraw,
  isSpinning,
  entries = [],
  onShowLED,
  hideButtons = false
}) {
  const { t } = useTranslation();

  return (
    <div className="draw-stage">
      <div className="draw-title">{t('draw_title')}</div>
      
      <WheelScroller 
        entries={entries} 
        winner={winner}
        winnerIndex={winnerIndex}
        isSpinning={isSpinning}
      />

      <div style={{ 
        textAlign: 'center', 
        marginBottom: '16px',
        minHeight: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {winner && (
          <div>
            <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '4px' }}>{t('selected_winner')} 🎉</div>
            <div style={{ fontSize: '28px', fontWeight: 900, color: 'var(--gold)' }}>
              {winner.name}
            </div>
          </div>
        )}
      </div>

      {!hideButtons && (
        <div style={{ marginTop: '8px', display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            className="btn"
            onClick={onStartDraw}
            disabled={entries.length === 0}
            style={{ 
              opacity: entries.length === 0 ? 0.5 : 1,
              cursor: entries.length === 0 ? 'not-allowed' : 'pointer',
              minWidth: '140px',
              fontSize: '16px',
              fontWeight: 700
            }}
          >
            {isSpinning ? `⏹ ${t('stop_reveal_btn')}` : `🎯 ${t('start_draw_btn')}`}
          </button>
          <button 
            className="btn" 
            onClick={onResetDraw}
            disabled={!winner}
            style={{ 
              opacity: !winner ? 0.5 : 1, 
              cursor: !winner ? 'not-allowed' : 'pointer',
              minWidth: '140px',
              fontSize: '16px'
            }}
          >
            ↻ {t('reset')}
          </button>
          <button 
            className="btn" 
            onClick={onShowLED}
            disabled={!winner}
            style={{ 
              opacity: !winner ? 0.5 : 1, 
              cursor: !winner ? 'not-allowed' : 'pointer',
              minWidth: '140px',
              fontSize: '16px',
              background: 'linear-gradient(135deg, var(--gold) 0%, var(--gold-strong) 100%)',
              color: 'var(--text)'
            }}
          >
            📺 LED SCREEN
          </button>
        </div>
      )}
    </div>
  );
}
