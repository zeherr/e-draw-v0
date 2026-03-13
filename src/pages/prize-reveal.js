import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useTranslation } from '../hooks/useLanguage';

export default function PrizeReveal() {
  const router = useRouter();
  const { t } = useTranslation();
  const [winner, setWinner] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Read winner from localStorage
    const winnerData = localStorage.getItem('currentWinner');
    if (winnerData) {
      try {
        setWinner(JSON.parse(winnerData));
      } catch (e) {
        console.log('Failed to parse winner:', e);
      }
    }

    // Listen to storage changes
    const handleStorageChange = () => {
      const updated = localStorage.getItem('currentWinner');
      if (updated) {
        try {
          setWinner(JSON.parse(updated));
        } catch (e) {
          console.log('Failed to parse winner:', e);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  if (!mounted) return null;

  // Fallback UI if no winner found
  if (!winner) {
    return (
      <div className="prize-reveal-page">
        <div className="prize-page-top-line"></div>
        <div className="prize-page-bottom-line"></div>
        <div className="prize-reveal-container" style={{ minHeight: '100vh', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: '3rem', color: '#c7aa6d', marginBottom: '2rem' }}>{t('no_winner_title')}</h1>
            <p style={{ fontSize: '1.5rem', color: '#d9b97c', marginBottom: '3rem' }}>{t('no_winner_desc')}</p>
            <button 
              onClick={() => router.push('/admin')}
              style={{
                padding: '1rem 2.5rem',
                fontSize: '1.1rem',
                background: 'linear-gradient(135deg, #c7aa6d 0%, #ecd19a 100%)',
                color: '#0a0a0a',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: 700
              }}
            >
              ← {t('back_to_draw')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="prize-reveal-page">
      <div className="prize-page-top-line"></div>
      <div className="prize-page-bottom-line"></div>

      <div className="prize-reveal-container">
        {/* Winners Badge */}
        <div className="prize-badge" style={{ animationDelay: '0s' }}>
          🏆 {t('grand_winner')} 🏆
        </div>

        {/* Winner Name */}
        {winner && (
          <div className="prize-winner-section">
            <h1 className="prize-winner-name" style={{ animationDelay: '0.2s' }}>
              {winner.name}
            </h1>
            {winner.phone && (
              <p className="prize-winner-phone" style={{ animationDelay: '0.3s' }}>
                {winner.phone}
              </p>
            )}
          </div>
        )}

        {/* Main Prize Display */}
        <div className="prize-main-section">
          <div className="prize-spotlight"></div>
          
          <div className="prize-box-container" style={{ animationDelay: '0.4s' }}>
            <div className="prize-box">
              <div className="prize-icon">🚗</div>
              <div className="prize-title">RANGE ROVER</div>
              <div className="prize-subtitle">{t('exclusive_experience')}</div>
            </div>
          </div>

          {/* Prize Details */}
          <div className="prize-details" style={{ animationDelay: '0.6s' }}>
            <div className="prize-detail-item">
              <span className="detail-icon">✨</span>
              <span className="detail-text">{t('vip_night')}</span>
            </div>
            <div className="prize-detail-item">
              <span className="detail-icon">🎯</span>
              <span className="detail-text">{t('exclusive_ramadan')}</span>
            </div>
            <div className="prize-detail-item">
              <span className="detail-icon">🌙</span>
              <span className="detail-text">{t('prestige_suhoor')}</span>
            </div>
          </div>
        </div>

        {/* Event Message */}
        <p className="prize-event-message" style={{ animationDelay: '0.8s' }}>
          {t('exceptional_evening')}
        </p>

        {/* Navigation */}
        <div className="prize-nav">
          <button 
            className="prize-nav-btn back-btn"
            onClick={() => router.push('/admin')}
            style={{ animationDelay: '1s' }}
          >
            ← {t('back')}
          </button>
        </div>
      </div>

      {/* Animated Particles */}
      <div id="prizeParticles"></div>

      <style jsx>{`
        .prize-reveal-page {
          position: relative;
          width: 100%;
          min-height: 100vh;
          background: linear-gradient(135deg, #fcf8f1 0%, #f5eee0 40%, #efe6d6 100%);
          background-attachment: fixed;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          font-family: 'Montserrat', sans-serif;
        }

        .prize-page-top-line,
        .prize-page-bottom-line {
          position: fixed;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, transparent 0%, #c7aa6d 20%, #ecd19a 50%, #c7aa6d 80%, transparent 100%);
          box-shadow: 0 0 30px rgba(199, 170, 109, 0.6);
          z-index: 100;
        }

        .prize-page-top-line {
          top: 0;
        }

        .prize-page-bottom-line {
          bottom: 0;
        }

        .prize-reveal-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2.5rem;
          text-align: center;
          padding: 4rem 2rem;
          z-index: 2;
          max-width: 95%;
          animation: fadeIn 0.8s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .prize-badge {
          font-size: clamp(1.8rem, 5vw, 3.2rem);
          font-weight: 900;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          background: linear-gradient(135deg, #ecd19a 0%, #c7aa6d 50%, #d9b97c 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-shadow: 0 0 30px rgba(236, 209, 154, 0.3);
          animation: slideDown 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .prize-winner-section {
          animation: scaleIn 0.9s ease-out;
        }

        .prize-winner-name {
          font-size: clamp(5rem, 28vw, 14rem);
          font-weight: 900;
          letter-spacing: -0.02em;
          color: #3a2c1b;
          text-shadow: 
            0 0 40px rgba(236, 209, 154, 0.4),
            0 0 80px rgba(199, 170, 109, 0.2),
            0 20px 60px rgba(113, 86, 40, 0.3);
          line-height: 1;
          margin: 0;
          word-break: break-word;
          font-family: 'Cormorant Garamond', serif;
          animation: scaleIn 0.9s ease-out backwards;
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.7) translateY(50px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .prize-winner-phone {
          font-size: clamp(1.3rem, 3vw, 2rem);
          color: #d9b97c;
          letter-spacing: 0.15em;
          font-weight: 500;
          text-shadow: 0 0 15px rgba(217, 185, 124, 0.4);
          margin-top: 0.5rem;
          animation: slideUp 0.8s ease 0.3s backwards;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .prize-main-section {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
          width: 100%;
          max-width: 600px;
          padding: 3rem 2rem;
          border-top: 3px solid rgba(199, 170, 109, 0.3);
          border-bottom: 3px solid rgba(199, 170, 109, 0.3);
        }

        .prize-spotlight {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(199, 170, 109, 0.08) 0%, transparent 70%);
          filter: blur(40px);
          pointer-events: none;
          z-index: 0;
        }

        .prize-box-container {
          position: relative;
          z-index: 1;
          animation: slideUp 0.8s ease backwards;
        }

        .prize-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          padding: 3rem 2.5rem;
          background: linear-gradient(135deg, rgba(199, 170, 109, 0.05) 0%, rgba(236, 209, 154, 0.02) 100%);
          border: 2px solid rgba(199, 170, 109, 0.3);
          border-radius: 20px;
          backdrop-filter: blur(10px);
          box-shadow: 0 20px 50px rgba(113, 86, 40, 0.2), inset 0 1px 0 rgba(236, 209, 154, 0.2);
        }

        .prize-icon {
          font-size: clamp(4rem, 12vw, 6rem);
          animation: bounce 2s ease-in-out infinite;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        .prize-title {
          font-size: clamp(2.2rem, 5vw, 3.5rem);
          font-weight: 900;
          letter-spacing: 0.2em;
          color: #3a2c1b;
          text-shadow: 0 0 20px rgba(199, 170, 109, 0.3);
          font-family: 'Cormorant Garamond', serif;
        }

        .prize-subtitle {
          font-size: clamp(1.2rem, 3vw, 1.8rem);
          color: #c7aa6d;
          letter-spacing: 0.1em;
          font-weight: 500;
          text-shadow: 0 0 15px rgba(199, 170, 109, 0.2);
        }

        .prize-details {
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
          width: 100%;
          position: relative;
          z-index: 1;
          animation: slideUp 0.8s ease backwards;
        }

        .prize-detail-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.2rem;
          background: rgba(199, 170, 109, 0.05);
          border-left: 3px solid #c7aa6d;
          border-radius: 8px;
          transition: all 0.3s ease;
        }

        .prize-detail-item:hover {
          background: rgba(199, 170, 109, 0.1);
          transform: translateX(8px);
        }

        .detail-icon {
          font-size: 1.5rem;
          min-width: 2rem;
        }

        .detail-text {
          color: #4c3b24;
          font-size: clamp(0.95rem, 2vw, 1.1rem);
          letter-spacing: 0.05em;
          text-align: left;
        }

        .prize-event-message {
          font-size: clamp(1.1rem, 2.5vw, 1.6rem);
          color: #d9b97c;
          letter-spacing: 0.08em;
          font-weight: 400;
          text-shadow: 0 0 10px rgba(217, 185, 124, 0.3);
          max-width: 90%;
          line-height: 1.8;
          font-style: italic;
          margin: 1.5rem 0;
          animation: slideUp 0.8s ease backwards;
        }

        .prize-nav {
          display: flex;
          gap: 1rem;
          position: fixed;
          bottom: 2.5rem;
          z-index: 10;
          animation: slideUp 0.8s ease backwards;
        }

        .prize-nav-btn {
          padding: clamp(0.8rem, 2vw, 1.2rem) clamp(1.5rem, 4vw, 2.5rem);
          font-size: clamp(0.9rem, 1.5vw, 1.1rem);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 700;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          box-shadow: 0 12px 28px rgba(199, 170, 109, 0.25);
        }

        .back-btn {
          background: linear-gradient(135deg, #c7aa6d 0%, #ecd19a 100%);
          color: #3a2c1b;
        }

        .back-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 40px rgba(199, 170, 109, 0.4);
          background: linear-gradient(135deg, #ecd19a 0%, #d9b97c 100%);
        }

        .back-btn:active {
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .prize-reveal-container {
            gap: 1.5rem;
            padding: 2rem 1rem;
          }

          .prize-winner-name {
            font-size: clamp(3rem, 20vw, 8rem);
          }

          .prize-main-section {
            max-width: 100%;
            padding: 2rem 1.5rem;
          }

          .prize-box {
            padding: 2rem 1.5rem;
          }

          .prize-nav {
            bottom: 1.5rem;
            width: 100%;
            padding: 0 1rem;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}
