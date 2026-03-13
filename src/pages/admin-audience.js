'use client';

import { useState, useEffect, useRef } from 'react';
import Topbar from '@/components/Topbar';
import AdminStats from '@/components/AdminStats';
import AdminTools from '@/components/AdminTools';
import AdminDraw from '@/components/AdminDraw';
import EntriesTable from '@/components/EntriesTable';
import { useAppState } from '@/hooks/useAppState';
import { useTranslation } from '@/hooks/useLanguage';
import {
  getPassword,
  setPassword,
  getBypassHash,
  setBypassHash,
  readEntries,
  getWinner,
  setWinner,
  clearWinner,
  getBlockedAttempts,
  getDeviceHash,
  initializeDefaultPassword,
  getWinnersHistory,
  addWinnerToHistory,
  clearWinnersHistory,
  setDrawState
} from '@/lib/app-state';

/* ─────────────────────────────────────────────
   Inline styles as a design system
───────────────────────────────────────────── */
const DS = {
  // Tokens
  gold:        '#C9A84C',
  goldLight:   '#E8C96A',
  goldDark:    '#8B6914',
  surface:     '#0D0D0F',
  surfaceCard: '#13131A',
  surfaceMid:  '#1A1A26',
  border:      'rgba(201,168,76,0.18)',
  borderHover: 'rgba(201,168,76,0.45)',
  text:        '#F0EDE6',
  muted:       '#7A7880',
  danger:      '#E05454',

  // Reusable style objects
  card: {
    background: '#13131A',
    border: '1px solid rgba(201,168,76,0.18)',
    borderRadius: '16px',
    padding: '28px',
  },

  btn: (variant = 'default') => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    padding: '9px 18px',
    borderRadius: '9px',
    fontSize: '13px',
    fontWeight: 600,
    letterSpacing: '0.03em',
    cursor: 'pointer',
    transition: 'all 0.18s ease',
    border: 'none',
    fontFamily: 'inherit',
    ...(variant === 'gold' && {
      background: 'linear-gradient(135deg, #C9A84C 0%, #E8C96A 50%, #C9A84C 100%)',
      color: '#0D0D0F',
      boxShadow: '0 2px 12px rgba(201,168,76,0.3)',
    }),
    ...(variant === 'ghost' && {
      background: 'rgba(201,168,76,0.08)',
      color: '#C9A84C',
      border: '1px solid rgba(201,168,76,0.22)',
    }),
    ...(variant === 'danger' && {
      background: 'rgba(224,84,84,0.1)',
      color: '#E05454',
      border: '1px solid rgba(224,84,84,0.25)',
    }),
    ...(variant === 'default' && {
      background: '#1E1E2C',
      color: '#C0BDB5',
      border: '1px solid rgba(255,255,255,0.08)',
    }),
    ...(variant === 'link' && {
      background: '#1E1E2C',
      color: '#C0BDB5',
      border: '1px solid rgba(255,255,255,0.08)',
      textDecoration: 'none',
    }),
  }),
};

/* ─────────────────────────────────────────────
   Sub-components
───────────────────────────────────────────── */

function LoginPage({ t, onLogin }) {
  const [password, setPasswordVal] = useState('');
  const [error, setError]          = useState('');
  const [loading, setLoading]      = useState(false);
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const attempt = async () => {
    setLoading(true);
    setError('');
    const ok = await onLogin(password);
    if (!ok) { setError(t('invalid_password')); setLoading(false); }
  };

  return (
    <main style={{ minHeight: '100vh', background: DS.surface, display: 'flex', flexDirection: 'column' }}>
      <Topbar />

      {/* decorative rings */}
      <div aria-hidden style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        {[600, 900, 1200].map((s, i) => (
          <div key={i} style={{
            position: 'absolute', top: '50%', left: '50%',
            width: s, height: s,
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%',
            border: `1px solid rgba(201,168,76,${0.06 - i * 0.015})`,
          }} />
        ))}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          width: 320, height: 320,
          transform: 'translate(-50%, -65%)',
          background: 'radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, position: 'relative', zIndex: 1 }}>
        <div style={{
          width: 'min(480px, 100%)',
          background: DS.surfaceCard,
          border: DS.border,
          borderColor: 'rgba(201,168,76,0.22)',
          borderStyle: 'solid',
          borderWidth: 1,
          borderRadius: 20,
          padding: '40px 36px',
          boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
        }}>
          {/* Logo mark */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 32 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 14,
              background: 'linear-gradient(135deg, rgba(201,168,76,0.15), rgba(201,168,76,0.05))',
              border: '1px solid rgba(201,168,76,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 26, marginBottom: 16,
            }}>🛡️</div>
            <h2 style={{ color: DS.text, fontSize: 22, fontWeight: 700, margin: 0, letterSpacing: '-0.02em' }}>
              {t('admin_login_title')}
            </h2>
            <p style={{ color: DS.muted, fontSize: 13, marginTop: 6, textAlign: 'center' }}>
              {t('admin_login_sub')}
            </p>
          </div>

          {/* Input */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ position: 'relative' }}>
              <input
                ref={inputRef}
                type="password"
                placeholder={t('new_password')}
                value={password}
                onChange={e => setPasswordVal(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && attempt()}
                style={{
                  width: '100%', boxSizing: 'border-box',
                  padding: '13px 16px',
                  background: '#0D0D0F',
                  border: `1px solid ${error ? 'rgba(224,84,84,0.5)' : 'rgba(201,168,76,0.18)'}`,
                  borderRadius: 10,
                  color: DS.text, fontSize: 14,
                  outline: 'none',
                  fontFamily: 'inherit',
                  transition: 'border-color 0.2s',
                }}
              />
            </div>

            {error && (
              <div style={{ color: DS.danger, fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>⚠</span> {error}
              </div>
            )}

            <button
              onClick={attempt}
              disabled={loading || !password}
              style={{
                ...DS.btn('gold'),
                width: '100%', justifyContent: 'center',
                padding: '13px',
                fontSize: 14,
                opacity: loading || !password ? 0.6 : 1,
                marginTop: 4,
              }}
            >
              {loading ? '...' : t('login')}
            </button>

            <a href="/" style={{ ...DS.btn('default'), justifyContent: 'center', textDecoration: 'none', textAlign: 'center', marginTop: 0 }}>
              {t('cancel')}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}


function SectionHeader({ icon, title, badge }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
      <span style={{ fontSize: 18 }}>{icon}</span>
      <h3 style={{ margin: 0, color: DS.text, fontSize: 16, fontWeight: 700, letterSpacing: '-0.01em' }}>{title}</h3>
      {badge != null && (
        <span style={{
          marginLeft: 'auto',
          background: 'rgba(201,168,76,0.12)',
          color: DS.gold,
          border: '1px solid rgba(201,168,76,0.2)',
          borderRadius: 99, padding: '2px 10px', fontSize: 12, fontWeight: 600,
        }}>{badge}</span>
      )}
    </div>
  );
}


/* ─────────────────────────────────────────────
   Main component
───────────────────────────────────────────── */
export default function AdminAudiencePage() {
  const { t } = useTranslation();
  const appState = useAppState();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword]     = useState('');
  const [newPassword, setNewPassword]         = useState('');
  const [searchQuery, setSearchQuery]         = useState('');
  const [isSpinning, setIsSpinning]           = useState(false);
  const [winner, setWinnerState]              = useState(null);
  const [winnerIndex, setWinnerIndex]         = useState(-1);
  const [blockedAttempts, setBlockedAttempts] = useState(0);
  const [winnersHistory, setWinnersHistoryState] = useState([]);
  const [notification, setNotification]       = useState(null); // { msg, type }
  const [bypassActive, setBypassActive]       = useState(false);
  const [activeTab, setActiveTab]             = useState('overview'); // 'overview' | 'entries' | 'settings'

  const { entries } = appState;

  /* ── helpers ── */
  const notify = (msg, type = 'info') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3200);
  };

  /* ── init ── */
  useEffect(() => {
    const init = async () => {
      await initializeDefaultPassword();
      const winnerData = await getWinner();
      const history    = await getWinnersHistory();
      const bHash      = await getBypassHash();
      setWinnerState(winnerData);
      setWinnersHistoryState(history || []);
      setBlockedAttempts(getBlockedAttempts());
      setBypassActive(bHash === getDeviceHash());
      if (typeof window !== 'undefined' && localStorage.getItem('adminAuthenticated') === 'true') {
        setIsAuthenticated(true);
      }
    };
    init();
  }, []);

  /* ── auth ── */
  const handleLogin = async (pw) => {
    const correct = await getPassword();
    if (pw === correct) {
      setIsAuthenticated(true);
      typeof window !== 'undefined' && localStorage.setItem('adminAuthenticated', 'true');
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAdminPassword('');
    typeof window !== 'undefined' && localStorage.removeItem('adminAuthenticated');
  };

  /* ── password update ── */
  const handlePasswordUpdate = async () => {
    if (!newPassword.trim()) return;
    await setPassword(newPassword);
    setNewPassword('');
    notify('Password updated successfully ✓', 'success');
  };

  /* ── bypass toggle ── */
  const handleToggleBypass = async () => {
    const bHash = await getBypassHash();
    const dHash = getDeviceHash();
    if (bHash === dHash) {
      await setBypassHash('');
      setBypassActive(false);
      notify('Bypass disabled', 'info');
    } else {
      await setBypassHash(dHash);
      setBypassActive(true);
      notify('Bypass enabled for this device', 'success');
    }
  };

  /* ── draw ── */
  const handleStartDraw = async () => {
    if (entries.length === 0) { notify('No entries to draw from!', 'error'); return; }

    const winnerKeys   = new Set(winnersHistory.map(w => w._id || w.id || w.deviceHash || w.name));
    const eligible     = entries.filter(e => !winnerKeys.has(e._id || e.id || e.deviceHash || e.name));

    if (eligible.length === 0) { notify('All participants have already won. Reset rounds first.', 'error'); return; }

    if (!isSpinning) {
      const selected   = eligible[Math.floor(Math.random() * eligible.length)];
      const idx        = entries.findIndex(e => (e._id || e.id) === (selected._id || selected.id));
      await clearWinner();
      setWinnerState(null);
      setWinnerIndex(idx);
      setIsSpinning(true);
      // Set draw state for preview sync (spinning)
      setDrawState({ spinning: true, currentName: '', winnerId: '' });
      return;
    }

    if (winnerIndex < 0 || winnerIndex >= entries.length) { 
      setIsSpinning(false);
      setDrawState({ spinning: false, currentName: '', winnerId: '' });
      return; 
    }
    const selectedEntry = entries[winnerIndex];
    await setWinner(selectedEntry);
    await addWinnerToHistory(selectedEntry);
    setWinnersHistoryState(prev => [...prev, selectedEntry]);
    setWinnerState(selectedEntry);
    setIsSpinning(false);
    // Set draw state for preview sync (stopped, reveal winner)
    setDrawState({
      spinning: false,
      currentName: selectedEntry.name,
      winnerId: selectedEntry._id || selectedEntry.id || ''
    });
    notify(`🎉 Winner: ${selectedEntry.name || 'Participant'}`, 'success');
  };

  const handleResetDraw = async () => {
    await clearWinner();
    setIsSpinning(false);
    setWinnerState(null);
    setWinnerIndex(-1);
    // Clear draw state for preview sync
    setDrawState({ spinning: false, currentName: '', winnerId: '' });
    notify('Draw reset', 'info');
  };

  const handleResetRounds = async () => {
    await clearWinnersHistory();
    setWinnersHistoryState([]);
    notify('Round history cleared — all participants eligible again', 'success');
  };

  const handleGenerateQR = () => {
    if (typeof window === 'undefined') return;
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=900x900&data=${encodeURIComponent(window.location.origin + '/')}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  /* ── loading guard ── */
  if (!appState.mounted) return null;

  /* ── login screen ── */
  if (!isAuthenticated) return <LoginPage t={t} onLogin={handleLogin} />;

  /* ── tabs ── */
  const tabs = [
    { key: 'overview', label: t('admin_tab_overview'),  icon: '◈' },
    { key: 'entries',  label: t('admin_tab_entries'),   icon: '≡', badge: entries.length },
    { key: 'settings', label: t('admin_tab_settings'),  icon: '⚙' },
  ];

  /* ─────────────────────────────────────────────
     AUTHENTICATED DASHBOARD
  ───────────────────────────────────────────── */
  return (
    <main
      style={{
        minHeight: '100vh',
        background: DS.surface,
        fontFamily: 'system-ui, sans-serif',
        color: DS.text,
        width: '100vw',
        boxSizing: 'border-box',
        overflowX: 'hidden',
      }}
    >
      <Topbar showAdmin={true} onLogout={handleLogout} />

      {/* ── global notification toast ── */}
      {notification && (
        <div style={{
          position: 'fixed', top: 72, right: 20, zIndex: 9999,
          padding: '12px 20px', borderRadius: 10, fontSize: 13, fontWeight: 600,
          maxWidth: 340,
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          transition: 'all 0.25s ease',
          ...(notification.type === 'success' && { background: 'rgba(52,199,89,0.15)',  color: '#34C759', border: '1px solid rgba(52,199,89,0.3)' }),
          ...(notification.type === 'error'   && { background: 'rgba(224,84,84,0.15)', color: '#E05454', border: '1px solid rgba(224,84,84,0.3)' }),
          ...(notification.type === 'info'    && { background: 'rgba(201,168,76,0.12)', color: DS.gold,  border: '1px solid rgba(201,168,76,0.25)' }),
        }}>
          {notification.msg}
        </div>
      )}

      <div
        style={{
          maxWidth: 1400,
          margin: '0 auto',
          padding: '24px 4vw 60px',
          width: '100%',
        }}
      >

        {/* ── Page header ── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
            marginBottom: 28,
            rowGap: 24,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <div style={{
                width: 8, height: 8, borderRadius: '50%',
                background: '#34C759',
                boxShadow: '0 0 8px #34C759',
              }} />
              <span style={{ fontSize: 11, color: '#34C759', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Live</span>
            </div>
            <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', color: DS.text }}>
              {t('control_center')}
            </h1>
            <p style={{ margin: '4px 0 0', color: DS.muted, fontSize: 13 }}>
              Al Rayes Events — Audience Management
            </p>
          </div>

          {/* Quick actions toolbar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
           
            <button style={DS.btn('ghost')} onClick={handleResetRounds}>
              <span>↺</span> {t('reset_rounds')}
            </button>
            <a style={{ ...DS.btn('default'), textDecoration: 'none' }} href="/display" target="_blank" rel="noreferrer">
              <span>⊞</span> {t('show_screen')}
            </a>
             
           
            <button style={{ ...DS.btn('default'), color: DS.muted }} onClick={handleLogout}>
              {t('logout')}
            </button>
          </div>
        </div>

        {/* ── Tab navigation ── */}
        <div
          style={{
            display: 'flex',
            gap: 4,
            marginBottom: 24,
            background: DS.surfaceCard,
            border: `1px solid ${DS.border}`,
            borderRadius: 12,
            padding: 4,
            width: '100%',
            overflowX: 'auto',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                ...DS.btn(activeTab === tab.key ? 'gold' : 'ghost'),
                border: 'none',
                ...(activeTab !== tab.key && { background: 'transparent', border: 'none', color: DS.muted }),
                borderRadius: 8, padding: '8px 18px',
                fontSize: 13,
              }}
            >
              <span>{tab.icon}</span> {tab.label}
              {tab.badge != null && (
                <span style={{
                  background: activeTab === tab.key ? 'rgba(0,0,0,0.2)' : 'rgba(201,168,76,0.15)',
                  borderRadius: 99, padding: '1px 7px', fontSize: 11, fontWeight: 700,
                }}>{tab.badge}</span>
              )}
            </button>
          ))}
        </div>

        {/* ── OVERVIEW TAB ── */}
        {activeTab === 'overview' && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
              width: '100%',
            }}
          >

            {/* Stats row */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: 16,
                width: '100%',
              }}
            >
              {[
                { label: 'Total Entries',    value: entries.length,                   icon: '👥', accent: DS.gold },
                { label: 'Eligible',         value: entries.length - winnersHistory.length, icon: '✓',  accent: '#34C759' },
                { label: 'Past Winners',     value: winnersHistory.length,            icon: '🏆', accent: '#FFD700' },
                { label: 'Blocked Attempts', value: blockedAttempts,                  icon: '🚫', accent: DS.danger },
              ].map(stat => (
                <div key={stat.label} style={{
                  ...DS.card,
                  display: 'flex', flexDirection: 'column', gap: 6,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: DS.muted, fontSize: 12, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{stat.label}</span>
                    <span style={{ fontSize: 20 }}>{stat.icon}</span>
                  </div>
                  <div style={{ fontSize: 32, fontWeight: 800, color: stat.accent, letterSpacing: '-0.04em', lineHeight: 1 }}>{stat.value}</div>

                  {/* mini progress for capacity */}
                  {stat.label === 'Total Entries' && (
                    <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, marginTop: 4, overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', borderRadius: 2,
                        width: `${appState.getCapacityPercentage?.() ?? 0}%`,
                        background: `linear-gradient(90deg, ${DS.gold}, ${DS.goldLight})`,
                        transition: 'width 0.5s ease',
                      }} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Draw + winner section */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: 20,
                width: '100%',
              }}
            >

              {/* Draw card */}
              <div style={{ ...DS.card, display: 'flex', flexDirection: 'column' }}>
                <SectionHeader icon="🎰" title="Draw" badge={isSpinning ? 'Spinning…' : null} />

                <AdminDraw
                  entries={entries}
                  winner={winner}
                  winnerIndex={winnerIndex}
                  onStartDraw={handleStartDraw}
                  onResetDraw={handleResetDraw}
                  isSpinning={isSpinning}
                />

                <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
                  <button
                    style={{ ...DS.btn(isSpinning ? 'danger' : 'gold'), flex: 1, justifyContent: 'center', padding: '12px' }}
                    onClick={handleStartDraw}
                  >
                    {isSpinning ? '⏹ Stop & Reveal Winner' : '▶ Start Draw'}
                  </button>
                  <button style={{ ...DS.btn('ghost'), padding: '12px 16px' }} onClick={handleResetDraw}>
                    ↺
                  </button>
                </div>
              </div>

              {/* Current winner card */}
              <div style={{
                ...DS.card,
                position: 'relative', overflow: 'hidden',
                background: winner
                  ? 'linear-gradient(145deg, #1A1610 0%, #13131A 100%)'
                  : DS.surfaceCard,
              }}>
                {winner && (
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'radial-gradient(ellipse at top, rgba(201,168,76,0.06) 0%, transparent 60%)',
                    pointerEvents: 'none',
                  }} />
                )}
                <SectionHeader icon="🏆" title="Current Winner" />

                {winner ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: '16px 0' }}>
                    <div style={{
                      width: 72, height: 72, borderRadius: '50%',
                      background: 'linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.05))',
                      border: `2px solid ${DS.gold}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 28,
                    }}>
                      {(winner.name || 'W')[0].toUpperCase()}
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 22, fontWeight: 800, color: DS.gold, letterSpacing: '-0.02em' }}>{winner.name}</div>
                      {winner.email && <div style={{ color: DS.muted, fontSize: 13, marginTop: 3 }}>{winner.email}</div>}
                    </div>
                    <div style={{
                      background: 'rgba(201,168,76,0.08)',
                      border: `1px solid ${DS.border}`,
                      borderRadius: 8, padding: '8px 16px',
                      fontSize: 11, color: DS.gold, fontWeight: 700,
                      letterSpacing: '0.1em', textTransform: 'uppercase',
                    }}>
                      🎉 Winner Selected
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px 0', gap: 10, opacity: 0.4 }}>
                    <span style={{ fontSize: 36 }}>🎯</span>
                    <span style={{ color: DS.muted, fontSize: 13 }}>No winner yet</span>
                  </div>
                )}

                {/* Winners history */}
                {winnersHistory.length > 0 && (
                  <div style={{ marginTop: 20, borderTop: `1px solid ${DS.border}`, paddingTop: 16 }}>
                    <div style={{ fontSize: 11, color: DS.muted, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
                      Past Winners ({winnersHistory.length})
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 180, overflowY: 'auto' }}>
                      {winnersHistory.map((w, i) => (
                        <div key={i} style={{
                          display: 'flex', alignItems: 'center', gap: 10,
                          padding: '7px 10px',
                          background: 'rgba(255,255,255,0.03)',
                          borderRadius: 8,
                          fontSize: 13,
                        }}>
                          <span style={{ color: DS.gold, fontSize: 11, fontWeight: 700, width: 20, textAlign: 'center' }}>#{i + 1}</span>
                          <span style={{ color: DS.text, fontWeight: 600 }}>{w.name || 'Participant'}</span>
                          {w.email && <span style={{ color: DS.muted, fontSize: 11, marginLeft: 'auto' }}>{w.email}</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* AdminStats passthrough (hidden label) */}
            <div style={{ display: 'none' }}>
              <AdminStats
                entries={entries}
                blockedAttempts={blockedAttempts}
                lastWinner={winner}
                capacityPercentage={appState.getCapacityPercentage?.()}
              />
            </div>
          </div>
        )}

        {/* ── ENTRIES TAB ── */}
        {activeTab === 'entries' && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
              width: '100%',
            }}
          >
            <div style={DS.card}>
              <SectionHeader icon="≡" title="All Entries" badge={entries.length} />

              {/* Search */}
              <div style={{ position: 'relative', marginBottom: 16 }}>
                <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: DS.muted, fontSize: 15, pointerEvents: 'none' }}>⌕</span>
                <input
                  type="text"
                  placeholder="Search by name, email…"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box',
                    padding: '11px 14px 11px 38px',
                    background: '#0D0D0F',
                    border: `1px solid ${DS.border}`,
                    borderRadius: 10,
                    color: DS.text, fontSize: 14,
                    outline: 'none', fontFamily: 'inherit',
                  }}
                />
              </div>

              <EntriesTable
                entries={entries}
                searchQuery={searchQuery}
                onDeleteEntry={async () => {}}
              />
            </div>
          </div>
        )}

        {/* ── SETTINGS TAB ── */}
        {activeTab === 'settings' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 20,
              width: '100%',
            }}
          >

            {/* Password */}
            <div style={DS.card}>
              <SectionHeader icon="🔑" title="Change Password" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <input
                  type="password"
                  placeholder="New password"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handlePasswordUpdate()}
                  style={{
                    padding: '11px 14px', background: '#0D0D0F',
                    border: `1px solid ${DS.border}`, borderRadius: 10,
                    color: DS.text, fontSize: 14, outline: 'none', fontFamily: 'inherit',
                  }}
                />
                <button
                  style={{ ...DS.btn('gold'), justifyContent: 'center', opacity: newPassword.trim() ? 1 : 0.5 }}
                  onClick={handlePasswordUpdate}
                  disabled={!newPassword.trim()}
                >
                  Update Password
                </button>
              </div>
            </div>

            {/* Bypass */}
            <div style={DS.card}>
              <SectionHeader icon="⚡" title="Device Bypass" />
              <p style={{ color: DS.muted, fontSize: 13, margin: '0 0 16px' }}>
                Allow this device to skip entry restrictions. Use for testing or demos.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: 10 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: DS.text }}>Bypass active</div>
                  <div style={{ fontSize: 11, color: DS.muted, marginTop: 2 }}>Device: {appState.deviceHash?.slice(0, 12)}…</div>
                </div>
                <button
                  onClick={handleToggleBypass}
                  style={{
                    ...DS.btn(bypassActive ? 'danger' : 'ghost'),
                    padding: '8px 16px',
                  }}
                >
                  {bypassActive ? 'Disable' : 'Enable'}
                </button>
              </div>

              {/* AdminTools passthrough */}
              <div style={{ display: 'none' }}>
                <AdminTools
                  searchValue={searchQuery}
                  onSearchChange={setSearchQuery}
                  newPassword={newPassword}
                  onPasswordChange={setNewPassword}
                  onPasswordUpdate={handlePasswordUpdate}
                  onToggleBypass={handleToggleBypass}
                  deviceHash={appState.deviceHash}
                  bypassEnabled={bypassActive}
                />
              </div>
            </div>

            {/* Danger zone */}
            <div style={{ ...DS.card, border: '1px solid rgba(224,84,84,0.2)' }}>
              <SectionHeader icon="⚠️" title="Danger Zone" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button style={{ ...DS.btn('danger'), justifyContent: 'center' }} onClick={handleResetRounds}>
                  ↺ Reset Round History
                </button>
                <button style={{ ...DS.btn('danger'), justifyContent: 'center' }} onClick={() => notify('Clear all functionality coming soon', 'info')}>
                  🗑 {t('clear_all')}
                </button>
              </div>
            </div>

          </div>
        )}
      </div>

      {/* ── Footer branding ── */}
      <div style={{
        borderTop: `1px solid ${DS.border}`,
        padding: '20px 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: 4,
        background: DS.surfaceCard,
      }}>
        <div style={{ color: DS.muted, fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          {t('developed_by')}
        </div>
        <div style={{
          fontSize: 16, fontWeight: 800, letterSpacing: '0.12em',
          background: `linear-gradient(90deg, ${DS.gold}, ${DS.goldLight})`,
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          AL RAYES EVENTS
        </div>
        <div style={{ color: DS.muted, fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {t('excellence_prestige')}
        </div>
      </div>
    </main>
  );
}