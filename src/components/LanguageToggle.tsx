import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Globe } from 'lucide-react';

export const LanguageToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className={`inline-flex items-center bg-[#071C38]/60 backdrop-blur-md p-1 rounded-full border border-amber-500/30 text-xs font-semibold ${className}`}>
      <Globe className="w-3.5 h-3.5 text-amber-400 ml-1.5 mr-1" />
      <button
        onClick={() => setLanguage('id')}
        className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
          language === 'id'
            ? 'bg-[#D4AF37] text-[#071C38] shadow-sm font-bold'
            : 'text-slate-300 hover:text-white'
        }`}
      >
        ID
      </button>
      <button
        onClick={() => setLanguage('en')}
        className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
          language === 'en'
            ? 'bg-[#D4AF37] text-[#071C38] shadow-sm font-bold'
            : 'text-slate-300 hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  );
};
