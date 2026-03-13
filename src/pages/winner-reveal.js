'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from '@/hooks/useLanguage';
import { getWinner } from '@/lib/app-state';

export default function WinnerRevealPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const [winner, setWinner] = useState(null);
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    const fetchWinner = async () => {
      const w = await getWinner();
      setWinner(w);
      if (w) {
        setConfetti(Array.from({ length: 80 }, (_, i) => ({
          id: i,
          left: Math.random() * 100,
          delay: Math.random() * 0.6,
          duration: 3 + Math.random() * 3,
          emoji: ['🎉','✨','⭐','🎊','🏆'][Math.floor(Math.random() * 5)]
        })));
      }
    };
    fetchWinner();
  }, []);

  return (
    <main className="winner-reveal-fullscreen">
      <style>{`
        .winner-reveal-fullscreen {
          position: fixed;
          inset: 0;
          background: linear-gradient(135deg, #1a1a1f 0%, #2c2c38 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          overflow: hidden;
        }
        .winner-reveal-title {
          font-size: clamp(2rem, 8vw, 6rem);
          font-weight: 700;
          color: #fff;
          margin-bottom: 32px;
          letter-spacing: 0.12em;
          text-shadow: 0 0 60px #c7aa6d, 0 2px 30px rgba(0,0,0,0.5);
        }
        .winner-reveal-name {
          font-size: clamp(2.5rem, 10vw, 8rem);
          font-weight: 900;
          color: #c7aa6d;
          margin-bottom: 24px;
          letter-spacing: 0.08em;
          text-shadow: 0 0 80px #fff, 0 2px 30px #c7aa6d;
          animation: popWinner 1.2s cubic-bezier(0.16,1,0.3,1) forwards;
        }
        @keyframes popWinner {
          0% { opacity: 0; transform: scale(0.7); }
          100% { opacity: 1; transform: scale(1); }
        }
        .winner-reveal-congrats {
          font-size: clamp(1rem, 3vw, 2.5rem);
          color: #fff;
          margin-bottom: 18px;
          letter-spacing: 0.18em;
          text-shadow: 0 0 30px #c7aa6d;
        }
        .winner-reveal-btn {
          margin-top: 40px;
          padding: 18px 44px;
          font-size: 1.3rem;
          font-weight: 700;
          background: linear-gradient(90deg, #c7aa6d 0%, #ecd19a 100%);
          color: #1a1a1f;
          border: none;
          border-radius: 12px;
          box-shadow: 0 2px 18px rgba(199,170,109,0.18);
          cursor: pointer;
          transition: background 0.2s;
        }
        .winner-reveal-btn:hover {
          background: linear-gradient(90deg, #ecd19a 0%, #c7aa6d 100%);
        }
        .winner-reveal-confetti {
          position: fixed;
          pointer-events: none;
          font-size: 36px;
          animation: confettiDrop var(--d) linear var(--dl) forwards;
        }
        @keyframes confettiDrop {
          to { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }
      `}</style>
      {confetti.map(c => (
        <div key={c.id} className="winner-reveal-confetti"
          style={{ left: `${c.left}%`, top: '-20px', '--d': `${c.duration}s`, '--dl': `${c.delay}s` }}>
          {c.emoji}
        </div>
      ))}
      <div className="winner-reveal-title">{t('congratulations_display')}</div>
      {winner && (
        <>
          <div className="winner-reveal-name">{winner.name}</div>
          <div className="winner-reveal-congrats">🏆 {t('excellence_prestige')} 🏆</div>
        </>
      )}
      <button className="winner-reveal-btn" onClick={() => router.back()}>
        {t('back to led screen') || 'Back to LED Screen'}
      </button>
    </main>
  );
}
