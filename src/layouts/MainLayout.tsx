import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { WhatsAppFloat } from '../components/WhatsAppFloat';
import { BackToTop } from '../components/BackToTop';
import { CookieNotice } from '../components/CookieNotice';

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#2D3748] antialiased selection:bg-[#D4AF37]/30 selection:text-[#0B2E59]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloat />
      <BackToTop />
      <CookieNotice />
    </div>
  );
};
