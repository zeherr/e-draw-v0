'use client';

import { useEffect, useMemo, useState } from 'react';
import { t } from '@/lib/i18n';

export default function PublicQRPanel() {
  const [origin, setOrigin] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOrigin(window.location.origin);
    }
  }, []);

  const publicUrl = useMemo(() => `${origin || ''}/`, [origin]);
  const qrUrl = useMemo(() => {
    if (!publicUrl) return '';
    return `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(publicUrl)}`;
  }, [publicUrl]);

  return (
    <div className="tool-box" style={{ display: 'grid', gap: '10px', justifyItems: 'center', textAlign: 'center' }}>
      <h4>{t('public_qr')}</h4>
      {qrUrl ? (
        <img
          src={qrUrl}
          alt={t('public_qr_alt')}
          width={160}
          height={160}
          style={{ borderRadius: '10px', border: '1px solid var(--line-soft)', background: '#fff', padding: '8px' }}
        />
      ) : (
        <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{t('generating_qr')}</div>
      )}
      <a className="btn" href={publicUrl || '/'} target="_blank" rel="noreferrer" style={{ minWidth: '160px', textAlign: 'center' }}>
        {t('open_public_form')}
      </a>
    </div>
  );
}
