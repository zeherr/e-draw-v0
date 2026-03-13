'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { t } from '@/lib/i18n';

export default function ResultsPage() {
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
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

    fetchParticipants();
  }, []);

  const filteredParticipants = participants.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.phoneNumber.includes(searchTerm)
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <h1 className="text-5xl font-bold text-white mb-2">{t('participants_list')}</h1>
          <p className="text-blue-100 text-xl">
            {participants.length} / 150 {t('registered')}
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          {/* Search Bar */}
          <div className="mb-6">
            <input
              type="text"
              placeholder={t('search_name_phone')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Participants Table */}
          {filteredParticipants.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">#</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">{t('col_name')}</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">{t('col_phone')}</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">{t('col_registered')}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredParticipants.map((participant, index) => (
                    <tr key={participant.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-3 px-4 font-semibold text-blue-600">#{participant.id}</td>
                      <td className="py-3 px-4 text-gray-800">{participant.name}</td>
                      <td className="py-3 px-4 text-gray-600">{participant.phoneNumber}</td>
                      <td className="py-3 px-4 text-sm text-gray-500">
                        {new Date(participant.registeredAt).toLocaleDateString()} at{' '}
                        {new Date(participant.registeredAt).toLocaleTimeString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                {searchTerm
                  ? t('no_match')
                  : t('no_participants')}
              </p>
            </div>
          )}

          {/* Summary */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              {t('showing_of')} {filteredParticipants.length} {t('of')} {participants.length} {t('participants')}
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="text-center space-y-4">
          <div>
            <Link href="/" className="text-blue-100 hover:text-white underline mr-6">
              ← {t('back_to_registration')}
            </Link>
            <Link href="/draw" className="text-blue-100 hover:text-white underline">
              {t('watch_draw')} →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
