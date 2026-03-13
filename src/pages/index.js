'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import EngineLanding from '@/components/EngineLanding';
import Topbar from '@/components/Topbar';
import GuestRegistrationForm from '@/components/GuestRegistrationForm';
import { useAppState } from '@/hooks/useAppState';
import { useTranslation } from '@/hooks/useLanguage';
import { hasDeviceRegistered, markDeviceAsRegistered } from '@/lib/app-state';
import Footer from '@/components/Footer';

export default function GuestPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const appState = useAppState();
  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [landingComplete, setLandingComplete] = useState(false);


  // Removed registration check logic; all users can access this page
  if (!appState.mounted) {
    return null;
  }

  if (!landingComplete) {
    return <EngineLanding onComplete={() => setLandingComplete(true)} />;
  }

  const handleSubmit = async (name) => {
    setIsLoading(true);
    setMessage(null);

    try {
      await appState.addNewEntry(name);
      // Mark device as registered
      markDeviceAsRegistered();
      // Redirect to display page after successful registration
      router.push('/display');
    } catch (error) {
      setMessage({
        type: 'error',
        text: 'Registration failed. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="page page-public-bg min-h-screen flex flex-col justify-between">
      <div className="flex-1 flex flex-col">
        <div className="topbar-container">
          <Topbar />
        </div>
        <div className="glass-side-panel flex-1 flex flex-col justify-center">
          <div className="form-wrapper">
            <GuestRegistrationForm
              onSubmit={handleSubmit}
              isLoading={isLoading}
              message={message}
            />
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}