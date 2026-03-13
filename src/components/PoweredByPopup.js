'use client';

import { useState, useEffect } from 'react';
import { useTranslation } from '@/hooks/useLanguage';

export default function DEVELOPPEByPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    // Show popup after a short delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000); // 2 seconds delay

    // Optionally hide it after some time, or let the user close it
    // For now, let's keep it visible until closed
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="DEVELOPPE-by-popup-overlay">
      <div className="DEVELOPPE-by-popup-content">
        <button 
          className="DEVELOPPE-by-close" 
          onClick={() => setIsVisible(false)}
          aria-label="Close"
        >
          ×
        </button>
        <div className="DEVELOPPE-by-text-small">{t('developed_by') || 'DEVELOPPE BY'}</div>
        <div className="DEVELOPPE-by-logo">AL RAYES EVENTS</div>
        <div className="DEVELOPPE-by-tagline">{t('excellence_prestige') || 'EXCELLENCE & PRESTIGE'}</div>
      </div>
    </div>
  );
}
