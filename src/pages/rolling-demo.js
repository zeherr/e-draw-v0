import { useEffect, useState } from 'react';
import { useAppState } from '@/hooks/useAppState';

// Demo page for rolling names effect
export default function RollingDemoPage() {
  // Assume useAppState provides rolling state and winner from admin
  const { entries, rolling, winner, currentIdx } = useAppState();
  // If currentIdx is not provided by useAppState, fallback to 0
  const [displayIdx, setDisplayIdx] = useState(0);

  // Sync displayIdx with admin's rolling state if needed
  useEffect(() => {
    if (typeof currentIdx === 'number') {
      setDisplayIdx(currentIdx);
    }
  }, [currentIdx]);


  return (
    <div style={{ minHeight: '100vh', background: '#18181c', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <h1>Rolling Names Demo</h1>
      <div style={{ fontSize: 32, fontWeight: 700, margin: '40px 0', minHeight: 48 }}>
        {winner ? (
          <span style={{ color: '#c7aa6d' }}>Winner: {winner.name}</span>
        ) : entries.length > 0 ? (
          <span>{entries[displayIdx]?.name}</span>
        ) : (
          <span>No entries</span>
        )}
      </div>
      {/* No Start/Stop buttons for users */}
    </div>
  );
}
