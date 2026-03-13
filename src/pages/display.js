'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Topbar from '@/components/Topbar';
import DisplayPage from '@/components/DisplayPage';
import { useAppState } from '@/hooks/useAppState';
import { readEntries, getWinner } from '@/lib/app-state';

export default function AudiencePage() {
  const router = useRouter();
  const [entries, setEntries] = useState([]);
  const [winner, setWinner] = useState(null);
  const [lastEntryHash, setLastEntryHash] = useState(null);
  const [lastWinnerHash, setLastWinnerHash] = useState(null);
  const [winnerDisplayShown, setWinnerDisplayShown] = useState(false);

  useEffect(() => {
    const pollData = async () => {
      try {
        const allEntries = await readEntries();
        const currentWinner = await getWinner();
        
        // Create simple hashes to detect changes
        const entryHash = JSON.stringify(allEntries);
        const winnerHash = JSON.stringify(currentWinner);
        
        // Only update state if data actually changed
        if (entryHash !== lastEntryHash) {
          setEntries(allEntries);
          setLastEntryHash(entryHash);
        }
        
        if (winnerHash !== lastWinnerHash) {
          setWinner(currentWinner);
          setLastWinnerHash(winnerHash);
        }
      } catch (err) {
        // Silent fail - connection issues are temporary
      }
    };

    // Initial load
    pollData();

    // Poll every 2 seconds instead of 500ms (much less server load)
    const interval = setInterval(pollData, 2000);
    return () => clearInterval(interval);
  }, [lastEntryHash, lastWinnerHash]);

  // Navigate to prize reveal page when winner is detected
  useEffect(() => {
    if (winner && !winnerDisplayShown) {
      setWinnerDisplayShown(true);
      // Store winner in localStorage
      localStorage.setItem('currentWinner', JSON.stringify(winner));
      
      // Wait for celebration animations (5 seconds) then navigate
      const timer = setTimeout(() => {
        router.push('/prize-reveal');
      }, 5500);
      
      return () => clearTimeout(timer);
    }
  }, [winner, winnerDisplayShown, router]);

  return <DisplayPage entries={entries} winner={winner} />;
}
