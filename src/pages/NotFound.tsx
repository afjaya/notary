import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { SEO } from '../components/SEO';
import { Home, ArrowLeft } from 'lucide-react';

export const NotFound: React.FC = () => {
  const { language } = useLanguage();

  return (
    <>
      <SEO title="404 - Page Not Found" />

      <div className="min-h-[60vh] flex items-center justify-center py-20 px-4 text-center">
        <div className="max-w-md space-y-6">
          <div className="w-20 h-20 bg-amber-100 text-[#0B2E59] rounded-3xl flex items-center justify-center mx-auto text-3xl font-serif font-bold">
            404
          </div>
          <h1 className="font-serif font-bold text-3xl text-[#0B2E59]">
            {language === 'en' ? 'Page Not Found' : 'Halaman Tidak Ditemukan'}
          </h1>
          <p className="text-xs text-slate-600 leading-relaxed">
            {language === 'en'
              ? 'The page or document URL you requested does not exist or has been moved.'
              : 'Halaman atau URL dokumen yang Anda tuju tidak ditemukan atau telah dipindahkan.'}
          </p>
          <div className="pt-2">
            <Link
              to="/"
              className="gold-gradient text-[#071C38] font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-2 hover:brightness-110 transition-all shadow-md"
            >
              <Home className="w-4 h-4" />
              <span>{language === 'en' ? 'Back to Homepage' : 'Kembali ke Beranda'}</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
