'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/app/components/landing/Navbar';
import HeroSection from '@/app/components/landing/HeroSection';
import FeaturesSection from '@/app/components/landing/FeaturesSection';
import Footer from '@/app/components/landing/Footer';
import AuthModal from '@/app/components/auth/AuthModal';
import { useAuth } from '@/app/providers/AuthProvider';

export default function Home() {
  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState(0);
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const openLogin = () => {
    setAuthTab(0);
    setAuthOpen(true);
  };

  const openRegister = () => {
    setAuthTab(1);
    setAuthOpen(true);
  };

  return (
    <>
      <Navbar onLoginClick={openLogin} onRegisterClick={openRegister} />
      <main className="flex-1">
        <HeroSection onGetStarted={openRegister} />
        <FeaturesSection />
      </main>
      <Footer />
      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        initialTab={authTab}
      />
    </>
  );
}
