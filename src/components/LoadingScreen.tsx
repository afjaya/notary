import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { Building } from 'lucide-react';

export const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 bg-[#071C38] flex flex-col items-center justify-center text-white">
      <div className="relative mb-6">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-xl animate-pulse">
          <Building className="w-8 h-8 text-[#071C38]" />
        </div>
        <div className="absolute -inset-2 border-2 border-amber-400/30 rounded-2xl animate-spin border-t-amber-400" />
      </div>
      <h2 className="font-serif font-bold text-xl text-white tracking-wide">
        {siteConfig.notaryName}
      </h2>
      <p className="text-xs text-amber-400 uppercase tracking-widest mt-1">
        Notaris & PPAT
      </p>
    </div>
  );
};
