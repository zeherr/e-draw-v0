'use client';

import { useState } from 'react';
import { useTranslation } from '@/hooks/useLanguage';

export default function AdminTools({
  searchValue,
  onSearchChange,
  newPassword,
  onPasswordChange,
  onPasswordUpdate,
  onToggleBypass,
  deviceHash,
  bypassEnabled
}) {
  const { t } = useTranslation();

  return (
    <div className="tools">
      <div className="tool-box">
        <h4>{t('search')}</h4>
        <input
          id="searchInput"
          type="text"
          placeholder={t('find_entry')}
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="tool-box">
        <h4>{t('password')}</h4>
        <div style={{ display: 'grid', gap: '8px' }}>
          <input
            id="newPassword"
            type="password"
            placeholder={t('new_pass')}
            value={newPassword}
            onChange={(e) => onPasswordChange(e.target.value)}
          />
          <button className="btn" onClick={onPasswordUpdate} style={{ justifySelf: 'center', minWidth: '140px' }}>
            {t('update')}
          </button>
        </div>
      </div>

      <div className="tool-box">
        <h4>{t('override')}</h4>
        <div style={{ display: 'grid', gap: '8px' }}>
          <button className="btn" onClick={onToggleBypass} style={{ justifySelf: 'center', minWidth: '140px' }}>
            {bypassEnabled ? t('lock') : t('unlock')}
          </button>
          <div style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.08em', wordBreak: 'break-all' }}>
            {deviceHash.slice(0, 12)}...
          </div>
        </div>
      </div>
    </div>
  );
}
