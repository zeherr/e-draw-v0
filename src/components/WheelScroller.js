'use client';

import { useEffect, useRef, useState } from 'react';

export default function WheelScroller({ entries = [], winner, winnerIndex = -1, isSpinning }) {
  const contentRef = useRef(null);
  const [currentWinnerIdx, setCurrentWinnerIdx] = useState(-1);
  const itemHeight = 80;
  const numLoops = 8;

  useEffect(() => {
    if (!contentRef.current || entries.length === 0) return;

    // Determine winner index - prefer winnerIndex prop if valid, otherwise find by ID/name
    const getWinnerIndex = () => {
      if (!entries.length) return 0;
      if (winnerIndex >= 0) return winnerIndex;
      if (winner) {
        const byId = entries.findIndex(e => (e._id || e.id) === (winner._id || winner.id));
        if (byId >= 0) return byId;
        const byName = entries.findIndex(e => e.name === winner.name);
        if (byName >= 0) return byName;
      }
      return 0;
    };
    const targetIdx = getWinnerIndex();

    // Always update highlight and scroll to winner if not spinning
    if (!isSpinning && targetIdx >= 0) {
      setCurrentWinnerIdx(targetIdx);
      // Center the winner in the 240px window (3 items × 80px)
      const centerOffset = 80;
      const scrollPos = Math.max(0, targetIdx * itemHeight - centerOffset);
      contentRef.current.style.transition = 'transform 0.4s ease-out';
      contentRef.current.style.transform = `translateY(-${scrollPos}px)`;
    } else if (isSpinning) {
      setCurrentWinnerIdx(-1); // clear highlight during spin
      // Animate spin
      const totalHeight = entries.length * itemHeight;
      const finalScroll = (numLoops * totalHeight) + (targetIdx * itemHeight) - 80;
      contentRef.current.style.transition = 'none';
      contentRef.current.style.transform = 'translateY(0)';
      void contentRef.current.offsetHeight;
      setTimeout(() => {
        if (contentRef.current) {
          contentRef.current.style.transition = 'transform 5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
          contentRef.current.style.transform = `translateY(-${finalScroll}px)`;
        }
      }, 50);
    }
  }, [isSpinning, winnerIndex, winner?.name, entries.length]);


  return (
    <div
      style={{
        height: '260px',
        overflow: 'hidden',
        border: '2.5px solid #c7aa6d',
        borderRadius: '18px',
        background: 'linear-gradient(135deg, rgba(32,28,18,0.98) 60%, rgba(199,170,109,0.08) 100%)',
        boxShadow: '0 8px 32px 0 rgba(199,170,109,0.10), 0 1.5px 0 #c7aa6d',
        position: 'relative',
        marginBottom: '18px',
        maxWidth: 420,
        marginLeft: 'auto',
        marginRight: 'auto',
      }}
    >
      {/* Decorative Glow Bar for Wheel */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: 0,
        right: 0,
        height: '80px',
        transform: 'translateY(-50%)',
        background: 'linear-gradient(90deg, rgba(199,170,109,0.18) 0%, rgba(255,255,255,0.12) 50%, rgba(199,170,109,0.18) 100%)',
        boxShadow: '0 0 32px 8px #c7aa6d44',
        borderTop: '2.5px solid #c7aa6d',
        borderBottom: '2.5px solid #c7aa6d',
        pointerEvents: 'none',
        zIndex: 2,
        borderRadius: 12,
        opacity: 0.85,
      }} />
      {/* Content */}
      <div
        ref={contentRef}
        style={{
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Create loops of entries */}
        {Array.from({ length: numLoops + 1 }).map((_, loopIdx) => {
          const isLastLoop = loopIdx === numLoops;
          return entries.map((entry, entryIdx) => {
            const isWinner = isLastLoop && entryIdx === currentWinnerIdx;
            return (
              <div
                key={`${loopIdx}-${entryIdx}`}
                style={{
                  height: '80px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: isWinner ? '26px' : '18px',
                  fontWeight: isWinner ? 900 : 700,
                  fontFamily: 'var(--font-display)',
                  color: isWinner ? '#fff' : '#c7aa6d',
                  borderBottom: '1px solid rgba(199,170,109,0.08)',
                  padding: '0 16px',
                  textAlign: 'center',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  background: isWinner
                    ? 'linear-gradient(90deg, #c7aa6d 0%, #ecd19a 100%)'
                    : 'rgba(32,28,18,0.12)',
                  boxShadow: isWinner
                    ? '0 0 32px 0 #c7aa6d88, 0 2px 16px 0 #fff2'
                    : 'none',
                  borderRadius: isWinner ? 12 : 0,
                  transition: 'all 0.4s cubic-bezier(.4,2,.6,1)',
                  letterSpacing: isWinner ? '0.08em' : '0',
                  transform: isWinner ? 'scale(1.08)' : 'scale(1)',
                  zIndex: isWinner ? 10 : 1,
                  position: 'relative',
                }}
              >
                {isWinner && (
                  <span style={{
                    position: 'absolute',
                    left: 0, right: 0, top: 0, bottom: 0,
                    borderRadius: 12,
                    boxShadow: '0 0 48px 8px #c7aa6d88',
                    filter: 'blur(8px)',
                    opacity: 0.5,
                    zIndex: 0,
                  }} />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{entry.name}</span>
              </div>
            );
          });
        })}
      </div>
    </div>
  );
}
