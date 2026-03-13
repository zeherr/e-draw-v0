'use client';

import { useTranslation } from '@/hooks/useLanguage';
import { MAX_INVITES } from '@/lib/app-state';
import { useState, useEffect } from 'react';
import Footer from '@/components/Footer';
// ...existing code...
import LangButtons from '@/components/LangButtons';
import GuestRegistrationForm from '@/components/GuestRegistrationForm';

function getNext9pm() {
  const now = new Date();
  const next = new Date(now);
  next.setHours(21, 0, 0, 0); // 21:00 = 9pm
  if (now < next) {
    return next;
  } else {
    next.setDate(next.getDate() + 1);
    return next;
  }
}

function getTimeLeft(target) {
  const now = new Date();
  const diff = target - now;
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function DisplayPage({ entries, winner }) {
  const { t } = useTranslation();
  const [prevWinner, setPrevWinner] = useState(null);
  const [confetti, setConfetti] = useState([]);
  const [metallic, setMetallic] = useState([]);
  const [stars, setStars] = useState([]);
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(getNext9pm()));
  const [pulse, setPulse] = useState(false);
  const [showWinner, setShowWinner] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Generate stars only on client
    setStars(Array.from({ length: 50 }, () => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      d: 2 + Math.random() * 4,
      dl: Math.random() * 6
    })));
    const target = getNext9pm();
    const tick = () => {
      setTimeLeft(getTimeLeft(target));
      setPulse(p => !p);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const playCelebrationSound = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = freq;
        osc.type = 'sine';
        osc.connect(gain);
        gain.connect(ctx.destination);
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start(ctx.currentTime + i * 0.1);
        osc.stop(ctx.currentTime + i * 0.1 + 0.3);
      });
    } catch (_) {}
  };

  useEffect(() => {
    if (!mounted) return;
    if (winner && winner !== prevWinner) {
      setShowWinner(false);
      setPrevWinner(winner);
      setTimeout(() => setShowWinner(true), 2500); // 2.5s delay before showing winner
      playCelebrationSound();
      setMetallic(Array.from({ length: 80 }, (_, i) => ({
        id: i, left: Math.random() * 100, delay: Math.random() * 0.6,
        duration: 3 + Math.random() * 3, type: ['gold','silver','copper'][i % 3],
        symbol: ['★','✦','◆','✧'][Math.floor(Math.random() * 4)]
      })));
      setConfetti(Array.from({ length: 50 }, (_, i) => ({
        id: i, left: Math.random() * 100, delay: Math.random() * 0.4,
        duration: 2.5 + Math.random() * 2, emoji: ['🎉','✨','⭐','🎊','🏆'][Math.floor(Math.random() * 5)]
      })));
    } else if (!winner) {
      setShowWinner(false);
    }
  }, [winner, prevWinner, mounted]);

  const capacityPct = entries ? Math.round((entries.length / MAX_INVITES) * 100) : 0;
  const pad = (n) => String(n).padStart(2, '0');
  const letterDelay = (i) => `${0.6 + i * 0.07}s`;

  return (
    <main className="led-screen">
      <div style={{ position: 'absolute', top: 24, right: 24, zIndex: 10, display: 'flex', gap: 8 }}>
        <LangButtons />
        <a
          href="/"
          className="nav-btn"
          style={{ padding: '8px 18px', fontSize: '0.95rem', borderRadius: 8, background: 'linear-gradient(90deg, #c7aa6d 0%, #ecd19a 100%)', color: '#1a1a1f', fontWeight: 700, textDecoration: 'none', border: 'none', cursor: 'pointer', display: 'inline-block' }}
        >
          {t('guest_page') || 'Guest Page'}
        </a>
      </div>
      <style>{`
        /* ══════════════════════════════════════
           LED SCREEN — Premium Event Display
           ══════════════════════════════════════ */

        .led-screen {
          position: fixed;
          inset: 0;
          overflow: hidden;
          background: #020204;
          font-family: var(--font-display, 'Segoe UI', sans-serif);
          display: flex;
          flex-direction: column;
        }

        /* ── Ambient Gradient Orbs ── */
        .led-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(130px);
          pointer-events: none;
        }
        .led-orb-1 {
          width: 700px; height: 700px;
          background: radial-gradient(circle, rgba(199,170,109,0.25), transparent 70%);
          top: -15%; left: -10%;
          animation: orbDrift1 20s ease-in-out infinite;
        }
        .led-orb-2 {
          width: 550px; height: 550px;
          background: radial-gradient(circle, rgba(42,82,152,0.2), transparent 70%);
          bottom: -15%; right: -8%;
          animation: orbDrift2 25s ease-in-out infinite;
        }
        .led-orb-3 {
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(139,105,20,0.18), transparent 70%);
          top: 35%; left: 45%;
          animation: orbDrift3 16s ease-in-out infinite;
        }
        @keyframes orbDrift1 {
          0%,100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(100px,70px) scale(1.15); }
          66% { transform: translate(-50px,40px) scale(0.9); }
        }
        @keyframes orbDrift2 {
          0%,100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(-90px,-60px) scale(1.12); }
        }
        @keyframes orbDrift3 {
          0%,100% { transform: translate(-50%,0) scale(0.8); opacity: 0.6; }
          50% { transform: translate(-50%,-40px) scale(1.2); opacity: 1; }
        }

        /* ── Subtle Scanline ── */
        .led-scan {
          position: absolute; inset: 0;
          pointer-events: none; z-index: 1;
          background: repeating-linear-gradient(
            0deg, transparent, transparent 3px,
            rgba(0,0,0,0.015) 3px, rgba(0,0,0,0.015) 6px
          );
        }

        /* ── Star Field ── */
        .led-stars { position: absolute; inset: 0; pointer-events: none; }
        .led-s {
          position: absolute;
          width: 2px; height: 2px;
          background: rgba(199,170,109,0.9);
          border-radius: 50%;
          opacity: 0;
          animation: twink var(--d) ease-in-out infinite var(--dl);
        }
        @keyframes twink {
          0%,100% { opacity: 0; transform: scale(0.5); }
          50% { opacity: 0.7; transform: scale(1.8); }
        }

        /* ── Horizontal Shimmer Line ── */
        .led-shimmer-line {
          position: absolute;
          left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent 0%, rgba(199,170,109,0.4) 50%, transparent 100%);
          animation: shimmerSlide 4s ease-in-out infinite;
          pointer-events: none;
          z-index: 2;
        }
        .led-shimmer-line.top { top: 18%; }
        .led-shimmer-line.bot { bottom: 18%; }
        @keyframes shimmerSlide {
          0% { opacity: 0; transform: scaleX(0.3); }
          50% { opacity: 1; transform: scaleX(1); }
          100% { opacity: 0; transform: scaleX(0.3); }
        }

        /* ── Content ── */
        .led-body {
          position: relative; z-index: 3;
          flex: 1;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          padding: clamp(20px,4vh,40px) 30px;
          gap: clamp(16px,3vh,32px);
        }

        /* ── Brand ── */
        .led-hdr {
          text-align: center;
          opacity: 0; animation: slideUp 1s ease 0.2s forwards;
        }
        .led-hdr h1 {
          font-size: clamp(2rem, 6vw, 4.5rem);
          font-weight: 700;
          letter-spacing: 0.18em;
          color: #fff;
          margin: 0;
          white-space: nowrap;
          text-shadow: 0 0 60px rgba(199,170,109,0.25), 0 2px 30px rgba(0,0,0,0.5);
        }
        .led-hdr-sub {
          font-size: clamp(0.5rem, 1.1vw, 0.7rem);
          letter-spacing: 0.4em;
          color: rgba(199,170,109,0.55);
          text-transform: uppercase;
          margin-top: 8px;
        }
        .led-hdr-rule {
          width: 100px; height: 1px;
          margin: 16px auto 0;
          background: linear-gradient(90deg, transparent, rgba(199,170,109,0.6), transparent);
        }

        /* ── Countdown ── */
        .led-cd-wrap {
          opacity: 0; animation: slideUp 1s ease 0.5s forwards;
        }
        .led-cd-title {
          text-align: center;
          font-size: clamp(0.55rem, 1.1vw, 0.75rem);
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: rgba(199,170,109,0.6);
          margin-bottom: clamp(12px,2vh,24px);
          font-weight: 500;
        }
        .led-cd-row {
          display: flex;
          gap: clamp(6px, 1.5vw, 20px);
          align-items: stretch;
        }
        .led-cd-box {
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          min-width: clamp(68px, 14vw, 150px);
          padding: clamp(14px,2.5vw,30px) clamp(8px,1.5vw,20px);
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(199,170,109,0.12);
          border-radius: 18px;
          position: relative;
          overflow: hidden;
          backdrop-filter: blur(10px);
          transition: border-color 0.4s ease, box-shadow 0.4s ease;
        }
        .led-cd-box::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(199,170,109,0.04) 0%, transparent 40%);
          pointer-events: none;
        }
        .led-cd-box.sec-box {
          border-color: rgba(199,170,109,0.25);
          box-shadow: 0 0 30px rgba(199,170,109,0.06);
        }
        .led-cd-num {
          font-size: clamp(2.5rem, 8vw, 7rem);
          font-weight: 700;
          line-height: 1;
          color: #fff;
          font-variant-numeric: tabular-nums;
          transition: transform 0.12s ease;
          text-shadow: 0 0 20px rgba(255,255,255,0.08);
        }
        .led-cd-num.pop { transform: scale(1.05); }
        .led-cd-lbl {
          font-size: clamp(0.45rem, 0.9vw, 0.65rem);
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          margin-top: 10px;
          font-weight: 500;
        }
        .led-cd-colon {
          font-size: clamp(1.5rem, 4vw, 3.5rem);
          font-weight: 200;
          color: rgba(199,170,109,0.3);
          align-self: center;
          padding-bottom: 16px;
          animation: colonPulse 2s ease-in-out infinite;
        }
        @keyframes colonPulse {
          0%,100% { opacity: 1; }
          50% { opacity: 0.2; }
        }

        /* ── Guests Bar ── */
        .led-guests {
          opacity: 0; animation: slideUp 1s ease 0.8s forwards;
          display: flex; align-items: center; gap: 14px;
          padding: 10px 24px;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(199,170,109,0.08);
          border-radius: 12px;
          backdrop-filter: blur(8px);
        }
        .led-guests-n {
          font-size: clamp(0.9rem, 1.6vw, 1.2rem);
          font-weight: 700;
          color: #c7aa6d;
        }
        .led-guests-t {
          font-size: clamp(0.45rem, 0.8vw, 0.6rem);
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
        }
        .led-guests-bar {
          flex: 1; height: 3px;
          background: rgba(255,255,255,0.05);
          border-radius: 2px; overflow: hidden;
          min-width: 80px;
        }
        .led-guests-fill {
          height: 100%;
          background: linear-gradient(90deg, #8b6914, #c7aa6d, #ecd19a);
          border-radius: 2px;
          transition: width 0.6s ease;
        }

        /* ── Winner ── */
        .led-winner {
          opacity: 0;
          animation: winnerReveal 1.2s cubic-bezier(0.16,1,0.3,1) forwards;
          text-align: center;
          padding: 24px 0;
        }
        @keyframes winnerReveal {
          0% { opacity: 0; transform: translateY(40px) scale(0.9); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .led-winner-tag {
          font-size: clamp(0.6rem, 1.2vw, 0.8rem);
          letter-spacing: 0.35em;
          color: rgba(199,170,109,0.65);
          margin-bottom: 18px;
          text-transform: uppercase;
        }
        .led-winner-name {
          font-size: clamp(2rem, 6vw, 5rem);
          font-weight: 700;
          color: #fff;
          text-shadow: 0 0 80px rgba(199,170,109,0.35);
          letter-spacing: 0.04em;
        }
        .led-winner-name span {
          display: inline-block;
          opacity: 0;
          animation: lpop 0.5s cubic-bezier(0.16,1,0.3,1) forwards;
        }
        @keyframes lpop {
          0% { opacity: 0; transform: translateY(24px) scale(0.4) rotate(-8deg); }
          100% { opacity: 1; transform: translateY(0) scale(1) rotate(0); }
        }

        /* ── Confetti ── */
        .led-c {
          position: fixed; pointer-events: none;
          font-size: 26px;
          animation: cfall var(--d) linear var(--dl) forwards;
        }
        @keyframes cfall {
          to { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }

        /* ── Footer ── */
        .led-ft {
          position: relative; z-index: 3;
          text-align: center;
          padding: 14px 30px;
          border-top: 1px solid rgba(199,170,109,0.06);
        }
        .led-ft-d { font-size: 0.5rem; letter-spacing: 0.2em; color: rgba(255,255,255,0.15); text-transform: uppercase; }
        .led-ft-b { font-size: 0.8rem; font-weight: 700; color: rgba(199,170,109,0.4); letter-spacing: 0.08em; margin: 3px 0 2px; }
        .led-ft-t { font-size: 0.45rem; letter-spacing: 0.15em; color: rgba(255,255,255,0.12); text-transform: uppercase; }

        @keyframes slideUp {
          0% { opacity: 0; transform: translateY(28px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Background layers */}
      <div className="led-orb led-orb-1" />
      <div className="led-orb led-orb-2" />
      <div className="led-orb led-orb-3" />
      <div className="led-scan" />
      <div className="led-shimmer-line top" />
      <div className="led-shimmer-line bot" />

      {/* Stars */}
      <div className="led-stars">
        {mounted && stars.map((star, i) => (
          <div key={i} className="led-s" style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            '--d': `${star.d}s`,
            '--dl': `${star.dl}s`
          }} />
        ))}
      </div>

      {/* Winner confetti */}
      {metallic.map(m => (
        <div key={`m-${m.id}`} className={`metallic-confetti ${m.type}`}
          style={{ left: `${m.left}%`, top: '-30px', animation: `metallicConfetti ${m.duration}s ease-out ${m.delay}s forwards`, position: 'fixed', pointerEvents: 'none' }}>
          {m.symbol}
        </div>
      ))}
      {confetti.map(c => (
        <div key={`c-${c.id}`} className="led-c"
          style={{ left: `${c.left}%`, top: '-20px', '--d': `${c.duration}s`, '--dl': `${c.delay}s` }}>
          {c.emoji}
        </div>
      ))}

      {/* Content */}
      <div className="led-body">

        {/* Brand */}
        <div className="led-hdr" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', marginTop: '2.5vh' }}>
          <img
            src="/logo.png"
            alt="Range Rover Logo"
            style={{
              maxWidth: '340px',
              width: '80vw',
              height: 'auto',
              margin: '0 auto',
              display: 'block',
              borderRadius: '12px',
              padding: '8px 0 8px 0', // less top padding
              boxShadow: '0 2px 30px 0 rgba(0,0,0,0.10)',
            }}
          />
          <div style={{ height: '0.5em', fontSize: '0.8em' }} />
          <div className="led-hdr-sub" style={{ textAlign: 'center' }}>
            {t('suhoor_night_experience') || 'Suhoor Night Experience'}
            <br />
            <span style={{ fontSize: '1.9em', color: 'rgba(199,170,109,0.7)', display: 'block', marginTop: '0.2em' }}>
              {t('by_alpha_international') || 'by Alpha International Tunisia'}
            </span>
          </div>
          <div className="led-hdr-rule" />
        </div>

        {/* Countdown or Winner (client-only to avoid hydration error) */}
        {mounted && (!winner || !showWinner) && (
          <div className="led-cd-wrap">
            <div className="led-cd-title">✦ {t('timer_title')} ✦</div>
            <div className="led-cd-row">
              <div className="led-cd-box">
                <div className="led-cd-num">{pad(timeLeft.days)}</div>
                <div className="led-cd-lbl">{t('days')}</div>
              </div>
              <div className="led-cd-colon">:</div>
              <div className="led-cd-box">
                <div className="led-cd-num">{pad(timeLeft.hours)}</div>
                <div className="led-cd-lbl">{t('hours')}</div>
              </div>
              <div className="led-cd-colon">:</div>
              <div className="led-cd-box">
                <div className="led-cd-num">{pad(timeLeft.minutes)}</div>
                <div className="led-cd-lbl">{t('minutes')}</div>
              </div>
              <div className="led-cd-colon">:</div>
              <div className={`led-cd-box sec-box`}>
                <div className={`led-cd-num ${pulse ? 'pop' : ''}`}>{pad(timeLeft.seconds)}</div>
                <div className="led-cd-lbl">{t('seconds')}</div>
              </div>
            </div>
          </div>
        )}

        {/* Winner in timer's place, same styling */}
        {mounted && winner && showWinner && (
          <div className="led-cd-wrap">
            <div className="led-cd-title" style={{ fontSize: 'clamp(1rem, 1vw, 3rem)', fontWeight: 700, color: '#fff', textShadow: '0 0 60px #c7aa6d, 0 2px 30px rgba(0,0,0,0.5)' }}> {t('congratulations_display')} </div>
            <div className="led-cd-row" style={{ justifyContent: 'center' }}>
              <div className="led-cd-box sec-box" style={{ minWidth: 'clamp(220px, 30vw, 420px)', padding: 'clamp(24px,4vw,48px) clamp(12px,2vw,32px)' }}>
                <div className="led-cd-num" style={{ fontSize: 'clamp(2.5rem, 8vw, 7rem)', color: '#c7aa6d', textShadow: '0 0 80px #fff, 0 2px 30px #c7aa6d' }}>
                  {winner.name.split('').map((ch, i) => (
                    <span key={i} style={{ animationDelay: letterDelay(i), display: 'inline-block', opacity: 0, animation: 'lpop 0.5s cubic-bezier(0.16,1,0.3,1) forwards' }}>{ch === ' ' ? '\u00A0' : ch}</span>
                  ))}
                </div>
                <div className="led-cd-lbl" style={{ color: '#fff', marginTop: 18, fontSize: 'clamp(1rem, 3vw, 2.5rem)', letterSpacing: '0.18em', textShadow: '0 0 30px #c7aa6d' }}>
                
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Guest Page Button removed as per request */}

        {/* Winner */}
       

        {/* Guests count bar removed as per request */}
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
