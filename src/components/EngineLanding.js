import { useEffect, useState, useRef } from "react";
import { I18N } from "../lib/i18n";
import LangButtons from './LangButtons';
import { useTranslation } from '@/hooks/useLanguage';

export default function EngineLanding({ onComplete }) {
  const { t, lang } = useTranslation();
  const [started, setStarted] = useState(false);
  const [isEngineOn, setIsEngineOn] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const audioCtxRef = useRef(null);
  const engineNodesRef = useRef([]);
  const masterGainRef = useRef(null);
  const BRAND_NAME = "RANGE ROVER";

  const makeDistCurve = (amount) => {
    const n = 256;
    const curve = new Float32Array(n);
    for (let i = 0; i < n; i += 1) {
      const x = (i * 2) / n - 1;
      curve[i] = ((Math.PI + amount) * x) / (Math.PI + amount * Math.abs(x));
    }
    return curve;
  };

  const createRumble = (ctx, freq, vol, startT) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const lfo = ctx.createOscillator();
    const lfoG = ctx.createGain();

    lfo.frequency.value = 6 + Math.random() * 5;
    lfoG.gain.value = freq * 0.045;
    lfo.connect(lfoG);
    lfoG.connect(osc.frequency);

    osc.type = "sawtooth";
    osc.frequency.value = freq;

    gain.gain.setValueAtTime(0, startT);
    gain.gain.linearRampToValueAtTime(vol, startT + 0.5);

    osc.connect(gain);
    gain.connect(masterGainRef.current);
    lfo.start(startT);
    osc.start(startT);

    return { osc, gain, lfo };
  };

  const createIdleRumble = (ctx, freq, vol, startT) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const lfo = ctx.createOscillator();
    const lfoG = ctx.createGain();

    lfo.frequency.value = 12 + Math.random() * 4;
    lfoG.gain.value = freq * 0.06;
    lfo.connect(lfoG);
    lfoG.connect(osc.frequency);

    osc.type = "sawtooth";
    osc.frequency.value = freq;

    gain.gain.setValueAtTime(0, startT);
    gain.gain.linearRampToValueAtTime(vol, startT + 0.6);

    osc.connect(gain);
    gain.connect(masterGainRef.current);
    lfo.start(startT);
    osc.start(startT);

    return { osc, gain, lfo };
  };

  const playEngine = () => {
    try {
      const audio = new Audio('/dragon-studio-car-engine-372477.mp3');
      audio.play().catch(() => {
        // Audio play failed silently
      });
    } catch (err) {
      // Audio error silently handled
    }
  };

  const stopEngineSound = () => {
    // Audio file plays automatically, no need to stop
  };

  const playClickSound = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }

      const ctx = audioCtxRef.current;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(1200, now);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.08);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.12, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.11);
    } catch (err) {
      // Click sound fallback silently
    }
  };

  const handleStartClick = () => {
    if (started) return;
    setStarted(true);

    // Keep OFF state briefly before switching to ON visual.
    setTimeout(() => {
      setIsEngineOn(true);
    }, 500);

    if (navigator.vibrate) navigator.vibrate([80, 30, 60, 20, 40]);
    playClickSound();

    playEngine();

    setTimeout(() => {
      setIsLeaving(true);
      stopEngineSound();

      setTimeout(() => {
        onComplete();
      }, 500);
    }, 4500);
  };

  return (
    <>
      <style>{`
        .engine-brand {
          /* Default for desktop */
        }
        .engine-brand img {
          max-width: 90vw;
          width: 95vw;
          height: auto;
          padding: 16px 12vw;
        }
        .engine-brand .event-subtitle-row span,
        .engine-brand > span {
          font-size: clamp(0.9rem, 2vw, 1.7rem);
        }
        @media (max-width: 900px) {
          .engine-brand {
            margin-top: -7em !important;
          }
          .engine-brand img {
            max-width: 98vw;
            padding: 12px 2vw;
          }
        }
        @media (max-width: 600px) {
          .engine-brand {
            margin-top: -4em !important;
          }
          .engine-brand img {
            max-width: 99vw;
            padding: 8px 0;
          }
          .engine-brand .event-subtitle-row span,
          .engine-brand > span {
            font-size: 1.05rem;
          }
        }
        @media (max-width: 400px) {
          .engine-brand {
            margin-top: -2em !important;
          }
          .engine-brand img {
            padding: 4px 0;
          }
        }
      `}</style>
      <div className={`engine-landing ${isEngineOn ? "started" : ""} ${isLeaving ? "is-leaving" : ""}`}>
      <div className="engine-bg-leather"></div>
      <div className="engine-vignette"></div>
      <div className="engine-ambient"></div>
      <div className="engine-dash-line-top"></div>
      <div className="engine-dash-line-bot"></div>

      {/* Ramadan Decorations (stars removed for form page) */}
      <div className="ramadan-overlay">
        <div className="ramadan-pattern-bg" />
        <div className="crescent-moon" style={{ top: '10px', right: '10%', transform: 'rotate(-15deg) scale(0.7)' }} />
        {/* Floating Lanterns */}
        <div className="fanous fanous-1" style={{ left: '5%', top: '0', opacity: 0.4 }}>
          <svg viewBox="0 0 40 60" fill="var(--gold)">
            <path d="M20 0 L25 10 L15 10 Z M10 10 L30 10 L35 30 L5 30 Z M5 30 L35 30 L30 50 L10 50 Z M15 50 L25 50 L20 60 Z" />
          </svg>
        </div>
        <div className="fanous fanous-3" style={{ right: '5%', top: '0', opacity: 0.4 }}>
          <svg viewBox="0 0 40 60" fill="var(--gold)">
            <path d="M20 0 L25 10 L15 10 Z M10 10 L30 10 L35 30 L5 30 Z M5 30 L35 30 L30 50 L10 50 Z M15 50 L25 50 L20 60 Z" />
          </svg>
        </div>
      </div>

      <div style={{ position: 'absolute', top: 24, right: 24, zIndex: 10 }}>
        <LangButtons />
      </div>

      <div className="engine-gauge engine-gauge-left">
        <svg className="engine-gauge-svg" viewBox="0 0 220 220">
          <path d="M 20 200 A 150 150 0 0 1 200 200" fill="none" stroke="rgba(34,197,94,0.12)" strokeWidth="1"></path>
          <g stroke="rgba(34,197,94,0.3)" strokeWidth="1">
            <line x1="20" y1="200" x2="28" y2="192"></line>
            <line x1="45" y1="148" x2="52" y2="143"></line>
            <line x1="86" y1="110" x2="91" y2="117"></line>
            <line x1="110" y1="100" x2="110" y2="108"></line>
            <line x1="134" y1="110" x2="129" y2="117"></line>
            <line x1="175" y1="148" x2="168" y2="143"></line>
            <line x1="200" y1="200" x2="192" y2="192"></line>
          </g>
          <text x="110" y="175" textAnchor="middle" fill="rgba(34,197,94,0.25)" fontFamily="Montserrat,sans-serif" fontSize="9" fontWeight="200" letterSpacing="2">RPM</text>
          <line id="needle-l" x1="110" y1="200" x2="25" y2="202" stroke="rgba(34,197,94,0.6)" strokeWidth="1.5" strokeLinecap="round"></line>
          <circle cx="110" cy="200" r="4" fill="rgba(34,197,94,0.4)"></circle>
        </svg>
      </div>

      <div className="engine-gauge engine-gauge-right">
        <svg className="engine-gauge-svg" viewBox="0 0 220 220" style={{ transform: "scaleX(-1)" }}>
          <path d="M 20 200 A 150 150 0 0 1 200 200" fill="none" stroke="rgba(34,197,94,0.12)" strokeWidth="1"></path>
          <g stroke="rgba(34,197,94,0.3)" strokeWidth="1">
            <line x1="20" y1="200" x2="28" y2="192"></line>
            <line x1="45" y1="148" x2="52" y2="143"></line>
            <line x1="86" y1="110" x2="91" y2="117"></line>
            <line x1="110" y1="100" x2="110" y2="108"></line>
            <line x1="134" y1="110" x2="129" y2="117"></line>
            <line x1="175" y1="148" x2="168" y2="143"></line>
            <line x1="200" y1="200" x2="192" y2="192"></line>
          </g>
          <text x="110" y="175" textAnchor="middle" fill="rgba(34,197,94,0.25)" fontFamily="Montserrat,sans-serif" fontSize="9" fontWeight="200" letterSpacing="2">KM/H</text>
          <line id="needle-r" x1="110" y1="200" x2="25" y2="202" stroke="rgba(34,197,94,0.6)" strokeWidth="1.5" strokeLinecap="round"></line>
          <circle cx="110" cy="200" r="4" fill="rgba(34,197,94,0.4)"></circle>
        </svg>
      </div>

      <div className="engine-content">
        <div className="engine-brand" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexDirection: 'column',
          marginTop: '-13em', // Move the whole section even higher above the car
        }}>
          <img
            src="/logo.png"
            alt="Range Rover Logo"
            style={{
              maxWidth: '640px',
              width: '95vw',
              height: 'auto',
              margin: '0 auto',
              display: 'block',
              borderRadius: '12px',
              padding: '24px 48px',
              boxShadow: '0 2px 30px 0 rgba(0,0,0,0.10)',
              
            }}
          />
          <div style={{ height: '0.2em' }} />
          <div
            className="event-subtitle-row"
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'nowrap',
              gap: '1.2em',
              width: '100%',
              marginBottom: '0.2em',
              overflowX: 'auto',
              whiteSpace: 'nowrap',
              marginTop: '-1.2em', // Move up
            }}
          >
            <span style={{
              fontSize: 'clamp(0.95rem, 2vw, 1.05rem)',
              color: 'rgba(199,170,109,0.7)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              fontWeight: 500,
              textShadow: '0 2px 12px rgba(0,0,0,0.18)',
              whiteSpace: 'nowrap',
              marginTop: '', // Move up a bit
              display: 'inline-block',
            }}>
              {t('suhoor_night_experience') || 'Suhoor Night Experience'}
            </span>
          </div>
          <span style={{
              fontSize: 'clamp(1.1rem, 3vw, 1.7rem)',
              color: '#c7aa6d',
              letterSpacing: '0.13em',
              fontWeight: 400,
              textTransform: 'uppercase',
              textAlign: 'center',
              lineHeight: 3,
              textShadow: '0 2px 24px rgba(0,0,0,0.18)',
              whiteSpace: 'nowrap',
              marginTop: '-0.8em', // Move up
              display: 'block',
            }}>
            {t('by_alpha_international') || 'by Alpha International Tunisia'}
          </span>
        </div>

        <div className="engine-btn-wrap">
          <div className="engine-btn-ring-outer">
            <div className="engine-btn-glow"></div>
            <div className="engine-btn-pulse"></div>
            <button
              className="engine-btn-face"
              type="button"
              onClick={handleStartClick}
              disabled={started}
            >
              <span className="engine-btn-text-start">{started ? t('stop_engine') : t('start_engine')}</span>
              <span className="engine-btn-text-engine">{t('engine')}</span>
              <div className="engine-btn-dot"></div>
            </button>
          </div>
        </div>

 
        <div className="engine-status">
          <p className="engine-description">
            {t('welcome_lines') && Array.isArray(t('welcome_lines')) ? t('welcome_lines')[0] : ''}
          </p>
        </div>

        <div className="engine-rumble-bars">
          <div className="engine-bar" style={{ height: "6px" }}></div>
          <div className="engine-bar" style={{ height: "10px" }}></div>
          <div className="engine-bar" style={{ height: "4px" }}></div>
          <div className="engine-bar" style={{ height: "14px" }}></div>
          <div className="engine-bar" style={{ height: "6px" }}></div>
          <div className="engine-bar" style={{ height: "10px" }}></div>
          <div className="engine-bar" style={{ height: "4px" }}></div>
        </div>
      </div>
    </div>
    </>
  );
}
