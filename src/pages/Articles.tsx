import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { articlesData } from '../data/articlesData';
import { useLanguage } from '../hooks/useLanguage';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Search, ArrowRight, BookOpen, Tag } from 'lucide-react';

export const Articles: React.FC = () => {
  const { language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: language === 'en' ? 'All Topics' : 'Semua Topik' },
    { id: 'Hukum Perusahaan', label: language === 'en' ? 'Corporate Law' : 'Hukum Perusahaan' },
    { id: 'Properti & Pertanahan', label: language === 'en' ? 'Property Law' : 'Properti & Pertanahan' },
    { id: 'Hukum Keluarga', label: language === 'en' ? 'Family Law' : 'Hukum Keluarga' }
  ];

  const featuredArticle = articlesData.find((a) => a.isFeatured) || articlesData[0];

  const filteredArticles = articlesData.filter((art) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      art.category.id.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      art.category.en.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesSearch =
      art.title[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.excerpt[language].toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <SEO
        title={language === 'en' ? 'Legal Blog & Articles' : 'Artikel & Edukasi Hukum'}
        description={
          language === 'en'
            ? 'Legal insights, regulations on PT establishment, land conveyance procedures, marriage agreements, and inheritance law.'
            : 'Artikel dan panduan hukum perdata, pendirian PT, tata cara AJB PPAT, perjanjian perkawinan pisah harta, dan hukum waris.'
        }
      />

      {/* Header Banner */}
      <div className="bg-[#071C38] text-white py-12 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: language === 'en' ? 'Legal Articles' : 'Artikel Hukum' }]} />
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            {language === 'en' ? 'Legal Education Hub' : 'Wawasan & Literasi Hukum'}
          </span>
          <h1 className="font-serif font-bold text-3xl sm:text-5xl text-white mt-3">
            {language === 'en' ? 'Legal Blog & Guides' : 'Artikel & Panduan Hukum Notaris'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl">
            {language === 'en'
              ? 'Read authoritative legal articles written by our legal team regarding corporate formation, property transactions, and family asset security.'
              : 'Panduan hukum terpercaya mengenai regulasi PT, tata cara jual beli tanah PPAT, perjanjian pemisahan harta, dan waris.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Featured Article Hero Banner */}
        {featuredArticle && (
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-2">
            <div className="relative h-64 lg:h-auto overflow-hidden">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title[language]}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 bg-[#0B2E59] text-amber-300 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                {language === 'en' ? 'Featured Article' : 'Artikel Utama'}
              </span>
            </div>

            <div className="p-8 lg:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="font-bold text-[#0B2E59]">{featuredArticle.category[language]}</span>
                  <span>•</span>
                  <span>{featuredArticle.publishedAt}</span>
                  <span>•</span>
                  <span>{featuredArticle.readTime[language]}</span>
                </div>

                <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#0B2E59] leading-tight">
                  {featuredArticle.title[language]}
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-4">
                  {featuredArticle.excerpt[language]}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">{featuredArticle.author}</span>
                <Link
                  to={`/articles/${featuredArticle.slug}`}
                  className="gold-gradient text-[#071C38] px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:brightness-110 transition-all shadow-md"
                >
                  <span>{language === 'en' ? 'Read Article' : 'Baca Artikel'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Filter Controls */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder={
                language === 'en'
                  ? 'Search articles...'
                  : 'Cari artikel contoh: PT, AJB, Prenup...'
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

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredArticles.map((art) => (
            <div key={art.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={art.image}
                    alt={art.title[language]}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-[#0B2E59]/90 text-amber-300 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-xs">
                    {art.category[language]}
                  </span>
                </div>
                <div className="p-6">
                  <span className="text-[11px] text-slate-400 font-medium">{art.publishedAt} • {art.readTime[language]}</span>
                  <h3 className="font-serif font-bold text-base text-[#0B2E59] mt-2 line-clamp-2">
                    {art.title[language]}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                    {art.excerpt[language]}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-slate-100 mt-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                  <Tag className="w-3 h-3 text-amber-500" />
                  <span>{art.tags[0]}</span>
                </div>
                <Link
                  to={`/articles/${art.slug}`}
                  className="text-xs font-bold text-[#0B2E59] hover:text-amber-600 flex items-center gap-1.5"
                >
                  <span>{language === 'en' ? 'Read' : 'Baca'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
