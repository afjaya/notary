import React, { useState, useEffect } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { ShieldCheck, X } from 'lucide-react';

export const CookieNotice: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    const accepted = localStorage.getItem('notary_cookie_accepted');
    if (!accepted) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('notary_cookie_accepted', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#071C38]/95 backdrop-blur-md text-white border-t border-amber-500/30 p-4 shadow-2xl">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs text-slate-300">
          <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
          <p>
            {language === 'en'
              ? 'This website uses essential cookies and local storage to optimize user experience and secure consultation appointment bookings.'
              : 'Website ini menggunakan cookie esensial untuk mengoptimalkan pengalaman pengguna dan menjaga keamanan data janji temu konsultasi.'}
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleAccept}
            className="gold-gradient text-[#071C38] px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all shadow-sm"
          >
            {language === 'en' ? 'Accept & Continue' : 'Setuju & Lanjutkan'}
          </button>
          <button
            onClick={() => setIsVisible(false)}
            className="text-slate-400 hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
