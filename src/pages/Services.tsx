import React, { useState } from 'react';
import { servicesData } from '../data/servicesData';
import { useLanguage } from '../hooks/useLanguage';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ServiceCard } from '../components/ServiceCard';
import { Search, Filter, Shield } from 'lucide-react';

export const Services: React.FC = () => {
  const { language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: language === 'en' ? 'All Services' : 'Semua Layanan' },
    { id: 'corporate', label: language === 'en' ? 'Corporate & Business' : 'Hukum Perusahaan & PT' },
    { id: 'property', label: language === 'en' ? 'Property & PPAT' : 'Properti & Pertanahan (PPAT)' },
    { id: 'personal', label: language === 'en' ? 'Family & Inheritance' : 'Keluarga & Ahli Waris' },
    { id: 'deeds', label: language === 'en' ? 'Deeds & Authentication' : 'Akta Otentik & Legalisasi' }
  ];

  const filteredServices = servicesData.filter((service) => {
    const matchesCategory =
      selectedCategory === 'all' || service.category === selectedCategory;
    const matchesSearch =
      service.title[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.shortDesc[language].toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <SEO
        title={language === 'en' ? 'Legal Practice Services' : 'Layanan Notaris & PPAT'}
        description={
          language === 'en'
            ? 'Explore our full directory of 16 Indonesian Notary & PPAT legal services, including company formation, property transfers, AJB, inheritance deeds, APHT, and legalization.'
            : 'Daftar lengkap 16 layanan Notaris & PPAT: Pendirian PT/CV, Peralihan Hak Tanah, AJB, Akta Hibah, Keterangan Ahli Waris, APHT, Legalisasi, Waarmerking.'
        }
      />

      {/* Header Banner */}
      <div className="bg-[#071C38] text-white py-12 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: language === 'en' ? 'Legal Services' : 'Layanan Hukum' }]} />
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            {language === 'en' ? 'Official Notary & PPAT Directory' : 'Katalog Layanan Notaris & PPAT'}
          </span>
          <h1 className="font-serif font-bold text-3xl sm:text-5xl text-white mt-3">
            {language === 'en' ? 'Our Legal Services' : 'Layanan Hukum Terlengkap'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl">
            {language === 'en'
              ? 'Select from 16 specialized legal services for corporate formation, land title transfers, authentic deeds, and family legal protection.'
              : 'Pilih dari 16 bidang layanan Notaris & Pejabat Pembuat Akta Tanah (PPAT) dengan kepastian hukum dan transparansi proses.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Search & Filter Controls */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder={
                language === 'en'
                  ? 'Search service e.g. PT, AJB, Inheritance...'
                  : 'Cari layanan contoh: Pendirian PT, AJB, Waris...'
              }
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B2E59] focus:ring-2 focus:ring-[#0B2E59]/20 text-xs transition-all outline-none"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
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

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <Shield className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="font-serif font-bold text-lg text-[#0B2E59]">
              {language === 'en' ? 'No Service Found' : 'Layanan Tidak Ditemukan'}
            </h3>
            <p className="text-xs text-slate-500">
              {language === 'en'
                ? 'Try searching with different keywords or reset your category filter.'
                : 'Coba kata kunci pencarian lain atau pilih kategori semua layanan.'}
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="text-xs font-bold text-[#0B2E59] underline hover:text-amber-600 pt-2"
            >
              {language === 'en' ? 'Reset Filters' : 'Reset Filter'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};
