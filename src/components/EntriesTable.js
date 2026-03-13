'use client';

import { useTranslation } from '@/hooks/useLanguage';
import { useState } from 'react';

export default function EntriesTable({ entries = [], searchQuery = '', onDeleteEntry }) {
  const { t } = useTranslation();
  const [deleting, setDeleting] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleDeleteClick = (entryId) => {
    setDeleteTarget(entryId);
    setShowConfirm(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(deleteTarget);
    setShowConfirm(false);
    setErrorMsg('');
    try {
      const response = await fetch(`/api/entries/${deleteTarget}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        if (onDeleteEntry) await onDeleteEntry(deleteTarget);
        setShowSuccess(true);
      } else {
        setErrorMsg('Failed to delete entry');
      }
    } catch (error) {
      console.error('Delete error:', error);
      setErrorMsg('Failed to delete entry');
    } finally {
      setDeleting(null);
      setDeleteTarget(null);
    }
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
  };

  const handleCloseError = () => {
    setErrorMsg('');
  };

  const filteredEntries = entries.filter((entry) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      entry.name.toLowerCase().includes(query) ||
      entry.deviceHash.toLowerCase().includes(query) ||
      (entry.status && entry.status.toLowerCase().includes(query))
    );
  });

  return (
    <div className="table-wrap">
      {/* Confirm Delete Modal */}
      {showConfirm && (
        <div className="modal-overlay" style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(20,18,15,0.72)', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 16
        }}>
          <div className="modal-card" style={{
            background: 'rgba(30,25,20,0.98)',
            padding: '28px 18px', borderRadius: '16px',
            boxShadow: '0 4px 32px 0 rgba(0,0,0,0.32)',
            minWidth: 'min(340px, 98vw)', maxWidth: '98vw',
            color: 'var(--text)',
            border: '1px solid var(--line-soft)',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
          }}>
            <h3 style={{marginBottom:'18px',fontSize:'19px', color: 'var(--gold)', textAlign: 'center', fontWeight: 700}}>{t('delete_confirm')}</h3>
            <div style={{display:'flex',gap:'14px',justifyContent:'center',width:'100%',flexWrap:'wrap'}}>
              <button className="btn" style={{minWidth: 110, padding: '10px 0', fontSize: 15, borderRadius: 8, background: 'rgba(201,168,76,0.08)', color: 'var(--gold)', fontWeight: 700}} onClick={()=>setShowConfirm(false)}>{t('cancel')}</button>
              <button className="btn danger" style={{minWidth: 110, padding: '10px 0', fontSize: 15, borderRadius: 8, background: 'linear-gradient(135deg, #d32f2f 0%, #b71c1c 100%)', color: '#fff', fontWeight: 700}} onClick={handleConfirmDelete}>{t('delete_btn')}</button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccess && (
        <div className="modal-overlay" style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(20,18,15,0.72)', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 16
        }}>
          <div className="modal-card" style={{
            background: 'rgba(30,25,20,0.98)',
            padding: '28px 18px', borderRadius: '16px',
            boxShadow: '0 4px 32px 0 rgba(0,0,0,0.32)',
            minWidth: 'min(340px, 98vw)', maxWidth: '98vw',
            color: 'var(--text)',
            border: '1px solid var(--line-soft)',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            textAlign: 'center'
          }}>
            <div style={{fontSize:'28px',color:'#34C759',marginBottom:'12px'}}>✔</div>
            <div style={{fontSize:'16px',marginBottom:'18px', color: 'var(--gold)', fontWeight: 700}}>{t('delete_success') || 'Entry deleted successfully!'}</div>
            <button className="btn" style={{minWidth: 110, padding: '10px 0', fontSize: 15, borderRadius: 8, background: 'rgba(201,168,76,0.08)', color: 'var(--gold)', fontWeight: 700}} onClick={handleCloseSuccess}>OK</button>
          </div>
        </div>
      )}

      {/* Error Modal */}
      {errorMsg && (
        <div className="modal-overlay" style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(20,18,15,0.72)', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 16
        }}>
          <div className="modal-card" style={{
            background: 'rgba(30,25,20,0.98)',
            padding: '28px 18px', borderRadius: '16px',
            boxShadow: '0 4px 32px 0 rgba(0,0,0,0.32)',
            minWidth: 'min(340px, 98vw)', maxWidth: '98vw',
            color: 'var(--text)',
            border: '1px solid var(--line-soft)',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            textAlign: 'center'
          }}>
            <div style={{fontSize:'28px',color:'#d32f2f',marginBottom:'12px'}}>✖</div>
            <div style={{fontSize:'16px',marginBottom:'18px', color: 'var(--danger)', fontWeight: 700}}>{errorMsg}</div>
            <button className="btn" style={{minWidth: 110, padding: '10px 0', fontSize: 15, borderRadius: 8, background: 'rgba(201,168,76,0.08)', color: 'var(--gold)', fontWeight: 700}} onClick={handleCloseError}>OK</button>
          </div>
        </div>
      )}

      <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0, background: 'rgba(255,252,247,0.04)', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.08)' }}>
        <thead>
          <tr style={{ background: 'linear-gradient(90deg, rgba(201,168,76,0.07) 0%, rgba(201,168,76,0.03) 100%)' }}>
            <th style={{ color: 'var(--gold)', fontWeight: 700, fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '14px 0', border: 'none', background: 'none' }}>#</th>
            <th style={{ color: 'var(--gold)', fontWeight: 700, fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '14px 0', border: 'none', background: 'none' }}>{t('guest_name')}</th>
            <th style={{ color: 'var(--gold)', fontWeight: 700, fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '14px 0', border: 'none', background: 'none' }}>{t('timestamp')}</th>
            <th style={{ color: 'var(--gold)', fontWeight: 700, fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '14px 0', border: 'none', background: 'none' }}>{t('device_hash')}</th>
            <th style={{ color: 'var(--gold)', fontWeight: 700, fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '14px 0', border: 'none', background: 'none' }}>{t('status')}</th>
            <th style={{ color: 'var(--gold)', fontWeight: 700, fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '14px 0', border: 'none', background: 'none' }}>{t('action')}</th>
          </tr>
        </thead>
        <tbody id="entryTableBody">
          {filteredEntries.length > 0 ? (
            filteredEntries.map((entry, index) => (
              <tr key={entry.id || entry._id} style={{ background: index % 2 === 0 ? 'rgba(255,252,247,0.13)' : 'rgba(255,252,247,0.07)' }}>
                <td style={{ padding: '12px 0', color: 'var(--text)', fontWeight: 600, textAlign: 'center', border: 'none' }}>{index + 1}</td>
                <td style={{ padding: '12px 0', color: 'var(--text)', fontWeight: 600, border: 'none' }}>{entry.name}</td>
                <td style={{ padding: '12px 0', color: 'var(--muted)', fontWeight: 500, border: 'none' }}>{entry.createdAt ? new Date(entry.createdAt).toLocaleString() : 'N/A'}</td>
                <td className="mono" style={{ padding: '12px 0', color: 'var(--muted)', fontWeight: 500, border: 'none' }}>{entry.deviceHash}</td>
                <td style={{ padding: '12px 0', border: 'none' }}>
                  <span className="status-pill" style={{ background: 'rgba(201,168,76,0.08)', color: 'var(--gold)', fontWeight: 700, fontSize: 12, borderRadius: 8, padding: '2px 10px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{entry.status || 'registered'}</span>
                </td>
                <td style={{ padding: '12px 0', border: 'none' }}>
                  <button
                    onClick={() => handleDeleteClick(entry.id || entry._id)}
                    disabled={deleting === entry.id || deleting === entry._id}
                    style={{
                      background: 'linear-gradient(135deg, #d32f2f 0%, #b71c1c 100%)',
                      color: '#fff',
                      border: 'none',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      cursor: deleting === entry.id || deleting === entry._id ? 'not-allowed' : 'pointer',
                      opacity: deleting === entry.id || deleting === entry._id ? 0.5 : 1,
                      fontSize: '12px',
                      fontWeight: 700,
                      boxShadow: '0 1px 6px rgba(211,47,47,0.08)'
                    }}
                  >
                    {deleting === entry.id || deleting === entry._id ? '...' : `✕ ${t('delete_btn')}`}
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center', color: 'var(--muted)', padding: '24px 0' }}>
                {t('no_winner')}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
