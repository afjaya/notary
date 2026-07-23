import React from 'react';
import { Link } from 'react-router-dom';
import { servicesData } from '../data/servicesData';
import { useLanguage } from '../hooks/useLanguage';
import { Building2, Home, HeartHandshake, Stamp, ArrowRight } from 'lucide-react';

interface MegaMenuProps {
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ onClose }) => {
  const { language } = useLanguage();

  const categories = [
    {
      key: 'corporate',
      title: language === 'en' ? 'Corporate Legal' : 'Hukum Perusahaan & PT',
      icon: Building2,
      services: servicesData.filter((s) => s.category === 'corporate')
    },
    {
      key: 'property',
      title: language === 'en' ? 'Property & PPAT' : 'Properti & Pertanahan (PPAT)',
      icon: Home,
      services: servicesData.filter((s) => s.category === 'property')
    },
    {
      key: 'personal',
      title: language === 'en' ? 'Family & Personal' : 'Hukum Keluarga & Waris',
      icon: HeartHandshake,
      services: servicesData.filter((s) => s.category === 'personal')
    },
    {
      key: 'deeds',
      title: language === 'en' ? 'Deeds & Authentication' : 'Akta Otentik & Legalisasi',
      icon: Stamp,
      services: servicesData.filter((s) => s.category === 'deeds')
    }
  ];

  return (
    /* 
      KUNCI PERBAIKAN DUAL:
      1. absolute top-[100%] left-1/2 -translate-x-1/2 w-screen : Memaksa lebar menu memenuhi layar laptop secara horizontal.
      2. before:content-[''] before:absolute before:-top-6 before:left-0 before:w-full before:h-6 : Jembatan transparan tebal di atas menu agar mouse bebas bergerak.
    */
    <div className="absolute top-[100%] left-1/2 -translate-x-1/2 w-screen bg-white border-b border-slate-200 shadow-2xl py-8 z-50 animate-in fade-in slide-in-from-top-2 duration-200 before:content-[''] before:absolute before:-top-6 before:left-0 before:w-full before:h-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div key={cat.key} className="space-y-4">
                <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#0B2E59]/5 flex items-center justify-center text-[#0B2E59] shrink-0">
                    <Icon className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[#0B2E59] tracking-wide uppercase break-words min-w-0">
                    {cat.title}
                  </h4>
                </div>
                <ul className="space-y-2">
                  {cat.services.map((item) => (
                    <li key={item.id}>
                      <Link
                        to={`/services/${item.slug}`}
                        onClick={onClose}
                        className="group flex flex-col p-2 rounded-lg hover:bg-slate-50 transition-colors w-full box-border"
                      >
                        <div className="flex items-center justify-between gap-2 min-w-0 w-full">
                          <span className="text-xs font-semibold text-slate-800 group-hover:text-[#0B2E59] break-words min-w-0 leading-snug">
                            {item.title[language]}
                          </span>
                          <ArrowRight className="w-3 h-3 text-slate-300 group-hover:text-[#D4AF37] opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0 shrink-0" />
                        </div>
                        <span className="text-[11px] text-slate-500 line-clamp-1 mt-0.5 break-words">
                          {item.shortDesc[language]}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/80 p-4 rounded-xl">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <p className="text-xs text-slate-600 font-medium break-words">
              {language === 'en'
                ? 'Need custom legal drafting or express notary processing?'
                : 'Membutuhkan draf akta khusus atau pengurusan notaris express?'}
            </p>
          </div>
          <Link
            to="/services"
            onClick={onClose}
            className="text-xs font-bold text-[#0B2E59] hover:text-[#D4AF37] flex items-center gap-1.5 transition-colors shrink-0"
          >
            {language === 'en' ? 'View All 16 Services' : 'Lihat Semua 16 Layanan'}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};