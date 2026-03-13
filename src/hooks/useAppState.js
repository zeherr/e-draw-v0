'use client';

import { useState, useEffect } from 'react';
import {
  readEntries,
  writeEntries,
  hasEntryForHash,
  getDeviceHash,
  getBlockedAttempts,
  addBlockedAttempt,
  resetBlockedAttempts,
  getWinner,
  setWinner,
  clearWinner,
  getDrawState,
  setDrawState,
  clearDrawState,
  MAX_INVITES
} from '@/lib/app-state';

export function useAppState() {
  const [entries, setEntries] = useState([]);
  const [deviceHash, setDeviceHash] = useState('');
  const [blockedAttempts, setBlockedAttempts] = useState(0);
  const [winner, setWinnerState] = useState(null);
  const [drawState, setDrawStateState] = useState({
    spinning: false,
    currentName: '',
    winnerId: ''
  });
  const [mounted, setMounted] = useState(false);

  // Initialize on mount
  useEffect(() => {
    const initAppState = async () => {
      const hash = getDeviceHash();
      setDeviceHash(hash);
      const allEntries = await readEntries();
      setEntries(allEntries);
      setBlockedAttempts(getBlockedAttempts());
      // Fetch winner from backend API
      try {
        const res = await fetch('/api/winner');
        const winnerData = await res.json();
        setWinnerState(winnerData);
      } catch {
        setWinnerState(null);
      }
      // Fetch draw state from backend API
      try {
        const res = await fetch('/api/draw-state');
        const drawStateData = await res.json();
        setDrawStateState(drawStateData);
      } catch {
        setDrawStateState({ spinning: false, currentName: '', winnerId: '' });
      }
      setMounted(true);
    };
    initAppState();

    // Poll for entries, winner, and draw state every 2 seconds for real-time updates
    const interval = setInterval(async () => {
      const allEntries = await readEntries();
      setEntries(allEntries);
      try {
        const res = await fetch('/api/winner');
        const winnerData = await res.json();
        setWinnerState(winnerData);
      } catch {
        setWinnerState(null);
      }
      try {
        const res = await fetch('/api/draw-state');
        const drawStateData = await res.json();
        setDrawStateState(drawStateData);
      } catch {
        setDrawStateState({ spinning: false, currentName: '', winnerId: '' });
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const addNewEntry = async (name) => {
    const entry = {
      name,
      deviceHash,
      status: 'registered'
    };

    try {
      // Save to MongoDB via API
      const res = await fetch('/api/entries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry)
      });

      if (!res.ok) {
        throw new Error('Failed to save entry');
      }

      const savedEntry = await res.json();
      // Only add if backend returns a valid _id
      if (savedEntry && (savedEntry._id || savedEntry.id)) {
        setEntries([...entries, savedEntry]);
        return savedEntry;
      } else {
        throw new Error('Invalid entry returned from backend');
      }
    } catch (error) {
      // Fallback to localStorage (for offline/dev only)
      const localEntry = {
        id: Date.now(),
        ...entry,
        timestamp: new Date().toISOString()
      };
      writeEntries([...entries, localEntry]);
      setEntries([...entries, localEntry]);
      return localEntry;
    }
  };

  const hasDeviceRegistered = async () => {
    return await hasEntryForHash(deviceHash) !== null;
  };

  const blockDevice = () => {
    addBlockedAttempt();
    setBlockedAttempts(getBlockedAttempts());
  };

  // Set winner in backend API and update state
  const updateWinner = async (winnerData) => {
    try {
      await fetch('/api/winner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(winnerData)
      });
      setWinnerState(winnerData);
    } catch {
      setWinnerState(winnerData);
    }
  };

  // Remove winner from backend API and update state
  const resetWinner = async () => {
    try {
      await fetch('/api/winner', { method: 'DELETE' });
      setWinnerState(null);
    } catch {
      setWinnerState(null);
    }
  };

  // Set draw state in backend API and update state
  const updateDrawState = async (newState) => {
    try {
      await fetch('/api/draw-state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newState)
      });
      setDrawStateState(newState);
    } catch {
      setDrawStateState(newState);
    }
  };

  // Remove draw state from backend API and update state
  const resetDrawState = async () => {
    try {
      await fetch('/api/draw-state', { method: 'DELETE' });
      setDrawStateState({ spinning: false, currentName: '', winnerId: '' });
    } catch {
      setDrawStateState({ spinning: false, currentName: '', winnerId: '' });
    }
  };

  const getRegisteredToday = () => {
    const today = new Date().toDateString();
    return entries.filter(
      (e) =>
        new Date(e.timestamp).toDateString() === today
    ).length;
  };

  const getCapacityPercentage = () => {
    return Math.round((entries.length / MAX_INVITES) * 100);
  };

  return {
    mounted,
    entries,
    deviceHash,
    blockedAttempts,
    winner,
    drawState,
    hasDeviceRegistered,
    addNewEntry,
    blockDevice,
    updateWinner,
    resetWinner,
    updateDrawState,
    resetDrawState,
    getRegisteredToday,
    getCapacityPercentage
  };
}
