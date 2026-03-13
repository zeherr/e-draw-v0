'use client';

import { useTranslation } from '@/hooks/useLanguage';
import { useState } from 'react';

export default function GuestRegistrationForm({ onSubmit, isLoading, message }) {
  const { t } = useTranslation();
  const [formValue, setFormValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formValue.trim()) {
      onSubmit(formValue.trim());
      setFormValue('');
    }
  };

  return (
    <div style={{ marginTop: '40px', opacity: 0, animation: 'fadeUp 0.9s ease 0.3s forwards' }}>
      <div className="glass-form-container">
        <div style={{ marginBottom: '32px', textAlign: 'center' }}>
          <div style={{ 
            fontSize: '10px', 
            letterSpacing: '0.22em', 
            textTransform: 'uppercase', 
            color: 'rgba(236, 209, 154, 0.7)', 
            marginBottom: '16px',
            fontWeight: 600
          }}>
            ✦ {t('luxury_experience')} ✦
          </div>
          <h2 style={{ 
            fontFamily: 'var(--font-display)', 
            fontSize: 'clamp(1.5rem, 5vw, 2.8rem)', 
            lineHeight: '1.2', 
            color: '#f7f3ec', 
            fontWeight: 700,
            letterSpacing: '0.02em',
            marginBottom: '12px'
          }}>
            {t('headline')}
          </h2>
          <p style={{
            fontSize: '13px',
            color: 'rgba(196, 169, 122, 0.6)',
            letterSpacing: '0.08em'
          }}>
            {t('join_event')}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-field-luxury">
            <label htmlFor="guestName">
              {t('guest_name')} ✦
            </label>
            <input
              id="guestName"
              type="text"
              value={formValue}
              onChange={(e) => setFormValue(e.target.value)}
              placeholder={t('guest_placeholder')}
              disabled={isLoading}
              autoFocus
              style={{ paddingLeft: '40px' }}
            />
          
          </div>

          {message && (
            <div className={`message ${message.type}`} style={{
              marginBottom: '20px',
              animation: 'fadeUp 0.5s ease forwards'
            }}>
              {message.text}
            </div>
          )}

          <button
            type="submit"
            className="luxury-btn-submit"
            disabled={isLoading}
          >
            {isLoading ? (
              <>⏳ {t('checking_device')}</> 
            ) : (
              <>✦ {t('enter').toUpperCase()} ✦</>
            )}
          </button>

          <p style={{
            textAlign: 'center',
            marginTop: '16px',
            fontSize: '11px',
            color: 'rgba(196, 169, 122, 0.5)',
            letterSpacing: '0.1em',
            fontWeight: 500
          }}>
            {t('one_per_device')}
          </p>
        </form>
      </div>
    </div>
  );
}
