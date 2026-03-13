import { useEffect, useRef, useState } from 'react';
import { useAppState } from '@/hooks/useAppState';
import AdminDraw from '@/components/AdminDraw';

export default function AdminDrawPreview() {
  const { entries } = useAppState();
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState(null);
  const [winnerIndex, setWinnerIndex] = useState(-1);
  const [currentIdx, setCurrentIdx] = useState(0);
  const intervalRef = useRef(null);

  // For preview: use local state only, do not poll admin draw state
  // Optionally, you can add demo controls here for previewing spinning/winner

  // Rolling animation (local preview)
  useEffect(() => {
    if (isSpinning && entries.length > 0) {
      intervalRef.current = setInterval(() => {
        setCurrentIdx(idx => (idx + 1) % entries.length);
      }, 80);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isSpinning, entries.length]);

  // Always set currentIdx to winnerIndex when a new winner is detected (local preview)
  useEffect(() => {
    if (winnerIndex >= 0) {
      setCurrentIdx(winnerIndex);
    }
  }, [winnerIndex]);

  // Optionally, add preview controls (buttons) for demo
  // Example: Start/Stop spinning, Pick random winner
  // For now, just show the preview UI with local state
  return (
    <main className="led-screen" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#020204', fontFamily: 'var(--font-display, Segoe UI, sans-serif)' }}>
      <style>{`
        .led-screen {
          position: fixed;
          inset: 0;
          overflow: hidden;
          background: #020204;
          font-family: var(--font-display, 'Segoe UI', sans-serif);
          display: flex;
          flex-direction: column;
        }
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
      `}</style>
      {/* Background layers */}
      <div className="led-orb led-orb-1" />
      <div className="led-orb led-orb-2" />
      <div className="led-orb led-orb-3" />
      <div style={{ zIndex: 2, width: '100%', maxWidth: 500, margin: '0 auto', position: 'relative', padding: '40px 0' }}>
        <AdminDraw
          entries={entries}
          winner={winner}
          winnerIndex={isSpinning ? currentIdx : winnerIndex}
          isSpinning={isSpinning}
          onStartDraw={() => {}}
          onResetDraw={() => {}}
          onShowLED={() => {}}
          hideButtons={true}
        />
      </div>
    </main>
  );
}
