'use client';
import { useState, useEffect } from 'react';
// import { getRandomWinner } from '@/utils/randomWinner';
import Link from 'next/link';
import { t } from '@/lib/i18n';

export default function DrawPage() {
  const [participants, setParticipants] = useState([]);
  const [winner, setWinner] = useState(null);
  const [displayedName, setDisplayedName] = useState(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [pendingWinnerIndex, setPendingWinnerIndex] = useState(-1);
  const [loading, setLoading] = useState(true);

  // Fetch participants and winner, and remove adminAuthenticated from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('adminAuthenticated');
    }
    const fetchParticipants = async () => {
      try {
        const response = await fetch('/api/participants');
        const data = await response.json();
        setParticipants(data || []);
      } catch (error) {
        // Silent fail - connection issues
      } finally {
        setLoading(false);
      }
    };
    const fetchWinner = async () => {
      try {
        const response = await fetch('/api/winner');
        const data = await response.json();
        if (data && data.name) {
          setWinner(data);
          setDisplayedName(data.name);
        }
      } catch {}
    };
    fetchParticipants();
    fetchWinner();
    // Poll winner every 2 seconds for real-time updates
    const interval = setInterval(fetchWinner, 2000);
    return () => clearInterval(interval);
  }, []);

  // Always scroll through names, looping, unless a winner is shown
  useEffect(() => {
    if (winner || participants.length === 0) return;
    const nameTimer = setInterval(() => {
      const randomParticipant = participants[Math.floor(Math.random() * participants.length)];
      setDisplayedName(randomParticipant.name);
    }, 100);
    return () => clearInterval(nameTimer);
  }, [winner, participants]);

  const handleStartDraw = async () => {
    if (participants.length === 0) {
      alert('No participants registered yet!');
      return;
    }

    setIsDrawing(true);
    setWinner(null);
    setDisplayedName(null);

    // POST to /api/winner to get/set the winner
    try {
      const res = await fetch('/api/winner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ request: 'pick', participants })
      });
      const result = await res.json();
      if (result && result.name) {
        setWinner(result);
        setDisplayedName(result.name);
      } else {
        alert('Failed to pick winner.');
      }
    } catch (e) {
      alert('Error picking winner.');
    }
    setIsDrawing(false);
  };

  const handleResetDraw = () => {
    setIsDrawing(false);
    setWinner(null);
    setDisplayedName(null);
    setPendingWinnerIndex(-1);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100 flex items-center justify-center">
        <div className="text-amber-900 text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-2">{t('draw_heading')}</h1>
          <p className="text-amber-700 text-lg md:text-xl">
            {participants.length} / 150 {t('participants_registered')}
          </p>
        </div>

        {/* Main Draw Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-12 mb-8">
          {/* Winner Display */}
          <div className="text-center mb-8">
            <div className="text-4xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 min-h-24 md:min-h-32 flex items-center justify-center break-words">
              {displayedName || '—'}
            </div>
          </div>

          {/* Draw status */}
          {isDrawing && (
            <div className="mb-8">
              <div className="text-3xl font-bold text-center text-yellow-500 mb-2">
                🎡 {t('draw_in_progress')}
              </div>
              <p className="text-center text-gray-500">{t('stop_reveal_hint')}</p>
            </div>
          )}

          {/* Winner Information */}
          {winner && (
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-lg p-6 mb-8">
              <p className="text-center text-gray-600 mb-4">🏆 {t('congratulations').toUpperCase()} 🏆</p>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{t('winner_name')}</p>
                  <p className="text-2xl font-bold text-blue-700">{winner.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">{t('participant_number')}</p>
                  <p className="text-2xl font-bold text-purple-700">{winner.id}</p>
                </div>
              </div>
              <p className="text-center text-sm text-gray-600 mt-4">{t('phone_label')} {winner.phoneNumber}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button
              onClick={handleStartDraw}
              disabled={participants.length === 0}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-200 cursor-pointer"
            >
              {isDrawing
                ? `⏹ ${t('stop_reveal')}`
                : `🎯 ${t('start_draw')} (${participants.length} ${t('participants')})`}
            </button>

            <button
              onClick={handleResetDraw}
              disabled={!winner && !isDrawing}
              className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-200 cursor-pointer"
            >
              🔄 Reset
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-gray-600 text-sm mb-2">{t('total_registered')}</p>
            <p className="text-3xl font-bold text-blue-600">{participants.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-gray-600 text-sm mb-2">{t('spots_available')}</p>
            <p className="text-3xl font-bold text-purple-600">{150 - participants.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-gray-600 text-sm mb-2">{t('capacity')}</p>
            <p className="text-3xl font-bold text-green-600">{Math.round((participants.length / 150) * 100)}%</p>
          </div>
        </div>

        {/* Navigation */}
        <div className="text-center">
          <Link href="/" className="text-amber-700 hover:text-amber-900 underline mr-6">
            ← {t('back_to_registration')}
          </Link>
          <Link href="/results" className="text-amber-700 hover:text-amber-900 underline">
            {t('view_participants')} →
          </Link>
        </div>
      </div>
    </div>
  );
}
