import React, { useState } from 'react';
import { checklistsData } from '../data/checklistsData';
import { useLanguage } from '../hooks/useLanguage';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ChecklistCard } from '../components/ChecklistCard';
import { Search, FileCheck2, Info } from 'lucide-react';

export const Checklists: React.FC = () => {
  const { language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: language === 'en' ? 'All Checklists' : 'Semua Persyaratan' },
    { id: 'Corporate Legal', label: language === 'en' ? 'Corporate Legal' : 'Hukum Perusahaan' },
    { id: 'Property & PPAT', label: language === 'en' ? 'Property & PPAT' : 'Properti & PPAT' },
    { id: 'Family & Estate', label: language === 'en' ? 'Family & Estate' : 'Keluarga & Waris' }
  ];

  const filteredChecklists = checklistsData.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesSearch =
      item.title[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description[language].toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <SEO
        title={language === 'en' ? 'Document Requirements Hub' : 'Pusat Persyaratan Dokumen'}
        description={
          language === 'en'
            ? 'Browse exact document requirements, required vs optional checklists, estimated timelines, and important notes for PT establishment, land sale (AJB), inheritance, and mortgages.'
            : 'Pusat berkas dan syarat lengkap Notaris & PPAT: Pendirian PT, CV, Yayasan, AJB Jual Beli Tanah, Ahli Waris, Hibah, APHT, dan Sewa.'
        }
      />

      {/* Header Banner */}
      <div className="bg-[#071C38] text-white py-12 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: language === 'en' ? 'Document Checklists' : 'Persyaratan Dokumen' }]} />
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            {language === 'en' ? 'Official Requirements Hub' : 'Panduan Berkas Lengkap'}
          </span>
          <h1 className="font-serif font-bold text-3xl sm:text-5xl text-white mt-3">
            {language === 'en' ? 'Document Requirements' : 'Persyaratan Dokumen Notaris & PPAT'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl">
            {language === 'en'
              ? 'Browse required checklists, estimated processing times, and legal guidelines before visiting our office or initiating online verification.'
              : 'Periksa kelengkapan berkas wajib, estimasi waktu proses, serta catatan penting sebelum melakukan penandatanganan akta.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Info Banner */}
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start gap-3 text-xs text-amber-900">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {language === 'en'
              ? 'Note: Softcopy scans (PDF/JPG) can be uploaded for preliminary verification before submitting original documents to our office.'
              : 'Catatan: Berkas fotokopi / scan digital dapat dikirimkan terlebih dahulu via WhatsApp untuk pemeriksaan kelayakan awal oleh Notaris.'}
          </p>
        </div>

        {/* Filter Controls */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder={
                language === 'en'
                  ? 'Search checklist e.g. PT, Land, Inheritance...'
                  : 'Cari berkas contoh: PT, Jual Beli Tanah, Waris...'
              }
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B2E59] focus:ring-2 focus:ring-[#0B2E59]/20 text-xs transition-all outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#0B2E59] text-white shadow-sm font-bold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Checklists Cards Container */}
        <div className="space-y-6">
          {filteredChecklists.map((checklist) => (
            <ChecklistCard key={checklist.id} checklist={checklist} />
          ))}
        </div>
      </div>
    </>
  );
};
