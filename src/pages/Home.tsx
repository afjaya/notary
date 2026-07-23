import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { siteConfig } from '../data/siteConfig';
import { servicesData } from '../data/servicesData';
import { articlesData } from '../data/articlesData';
import { faqData } from '../data/faqData';
import { testimonialsData } from '../data/testimonialsData';
import { useLanguage } from '../hooks/useLanguage';
import { useToast } from '../context/ToastContext';
import { SEO } from '../components/SEO';
import { Counter } from '../components/Counter';
import { ServiceCard } from '../components/ServiceCard';
import { InteractiveMap } from '../components/InteractiveMap';
import { getWhatsAppUrl, buildServiceWaMessage } from '../utils/whatsapp';
import {
  Building,
  ShieldCheck,
  Award,
  Calendar,
  MessageSquare,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  FileCheck2,
  Sparkles,
  Users,
  FileText
} from 'lucide-react';

export const Home: React.FC = () => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const handleWaClick = () => {
    toast.whatsapp(
      language === 'en'
        ? 'Opening WhatsApp for general legal consultation...'
        : 'Mengarahkan ke WhatsApp untuk konsultasi hukum umum...',
      language === 'en' ? 'WhatsApp Consultation' : 'Konsultasi WhatsApp'
    );
  };

  const featuredServices = servicesData.filter((s) => s.isFeatured || true).slice(0, 8);

  const filteredServices =
    activeCategory === 'all'
      ? featuredServices
      : featuredServices.filter((s) => s.category === activeCategory);

  return (
    <>
      <SEO />

      {/* Hero Section */}
      <section className="relative bg-[#071C38] text-white overflow-hidden py-20 lg:py-28 border-b border-amber-500/20">
        {/* Background Image with Dark Navy Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80"
            alt="Notary Office Architecture"
            className="w-full h-full object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071C38] via-[#0B2E59]/90 to-[#071C38]/80" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-[#0B2E59]/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-amber-400/30 text-amber-300 text-xs font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{siteConfig.tagline[language]}</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-serif font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight"
            >
              {language === 'en' ? (
                <>
                  Professional <span className="gold-text-gradient">Notary & PPAT</span> Services
                </>
              ) : (
                <>
                  Layanan <span className="gold-text-gradient">Notaris & PPAT</span> Profesional
                </>
              )}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal"
            >
              {language === 'en'
                ? 'Trusted Legal Documentation, Business Establishment, Property Transactions, Authentic Deeds, and Legal Consultation for High-End Corporate & Individual Clients.'
                : 'Penyusunan Akta Otentik Terpercaya, Pendirian PT/CV, Transaksi & Peralihan Hak Properti (PPAT), Legalisasi, dan Konsultasi Hukum Komprehensif.'}
            </motion.p>

            {/* Credentials Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-300"
            >
              <div className="flex items-center gap-1.5 bg-white/5 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-white/10">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>{siteConfig.skMenkumham}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/5 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-white/10">
                <Award className="w-4 h-4 text-amber-400" />
                <span>{siteConfig.skBpn}</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
            >
              <Link
                to="/book"
                className="gold-gradient hover:brightness-110 text-[#071C38] px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>{language === 'en' ? 'Book Consultation' : 'Buat Janji Temu'}</span>
              </Link>

              <a
                href={getWhatsAppUrl(
                  buildServiceWaMessage(
                    language === 'en' ? 'General Consultation' : 'Konsultasi Hukum Umum',
                    language
                  )
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWaClick}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Consultation</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-white py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="text-3xl sm:text-4xl text-[#0B2E59] mb-1">
                <Counter value={siteConfig.stats.yearsExperience} suffix="+" />
              </div>
              <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                {language === 'en' ? 'Years of Experience' : 'Tahun Pengalaman'}
              </p>
            </div>

            <div className="text-center p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="text-3xl sm:text-4xl text-[#0B2E59] mb-1">
                <Counter value={siteConfig.stats.clientsServed} suffix="+" />
              </div>
              <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                {language === 'en' ? 'Clients Served' : 'Klien Diterima'}
              </p>
            </div>

            <div className="text-center p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="text-3xl sm:text-4xl text-[#0B2E59] mb-1">
                <Counter value={siteConfig.stats.documentsProcessed} suffix="+" />
              </div>
              <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                {language === 'en' ? 'Legal Deeds Processed' : 'Akta Hukum Selesai'}
              </p>
            </div>

            <div className="text-center p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="text-3xl sm:text-4xl text-[#0B2E59] mb-1">
                <Counter value={siteConfig.stats.corporateClients} suffix="+" />
              </div>
              <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                {language === 'en' ? 'Corporate Clients' : 'Klien Korporasi'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-20 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-widest bg-amber-100/80 px-3 py-1 rounded-full">
                {language === 'en' ? 'Legal Practice Areas' : 'Bidang Layanan Utama'}
              </span>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#0B2E59] mt-3">
                {language === 'en' ? 'Featured Services' : 'Layanan Unggulan Notaris & PPAT'}
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: language === 'en' ? 'All Services' : 'Semua Layanan' },
                { id: 'corporate', label: language === 'en' ? 'Corporate' : 'Hukum Perusahaan' },
                { id: 'property', label: language === 'en' ? 'Property & PPAT' : 'Properti & PPAT' },
                { id: 'personal', label: language === 'en' ? 'Personal & Waris' : 'Keluarga & Waris' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    activeCategory === tab.id
                      ? 'bg-[#0B2E59] text-white shadow-sm font-bold'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-[#0B2E59] hover:bg-[#071C38] text-white font-bold py-3 px-8 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md"
            >
              <span>{language === 'en' ? 'Explore All 16 Services' : 'Lihat Seluruh 16 Layanan Hukum'}</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-bold text-amber-600 uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                {language === 'en' ? 'Professional Standards' : 'Keunggulan Kantor'}
              </span>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#0B2E59]">
                {language === 'en'
                  ? 'Why High-End Clients Choose Dr. Herman Wijaya'
                  : 'Mengapa Memilih Kantor Notaris & PPAT Dr. Herman Wijaya'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {language === 'en'
                  ? 'We maintain strict compliance with Indonesian legal regulations, offering swift execution, integrated BPN & Ministry portal access, and complete confidentiality.'
                  : 'Kami menjunjung tinggi etika profesi Notaris & PPAT, ketelitian akta otentik, serta kecepatan proses dengan integrasi sistem AHU Kemenkumham & BPN.'}
              </p>

              <div className="space-y-4 pt-2">
                {[
                  {
                    title: language === 'en' ? 'Licensed Official SK' : 'Legalitas Resmi SK Kemenkumham & BPN',
                    desc: language === 'en' ? 'Fully authorized to issue authentic deeds and land title transfers.' : 'Surat Keputusan Resmi Kemenkumham RI dan Badan Pertanahan Nasional RI.'
                  },
                  {
                    title: language === 'en' ? 'Direct Digital Portal Integration' : 'Integrasi Digital AHU & OSS RBA',
                    desc: language === 'en' ? 'Instant online processing for corporate SK and BPN Electronic Mortgages (HT-el).' : 'Pengurusan online express untuk SK PT, NIB OSS, dan Hak Tanggungan Elektronik.'
                  },
                  {
                    title: language === 'en' ? 'Strict Confidentiality' : 'Kerahasiaan Dokumen Klien Terjamin',
                    desc: language === 'en' ? 'Full legal privilege protecting sensitive corporate and family assets.' : 'Jaminan perlindungan data rahasia perbankan, perusahaan, dan keluarga.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-bold mt-0.5">
                      ✓
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-sm text-[#0B2E59]">{item.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Column */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1000&q=80"
                  alt="Legal Deed Signing"
                  className="w-full h-[450px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071C38]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 text-slate-800 shadow-xl">
                  <p className="font-serif font-bold text-sm text-[#0B2E59]">
                    "{siteConfig.notaryName}"
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    {language === 'en'
                      ? 'Providing legal certainty and peace of mind for every agreement and property transaction.'
                      : 'Memberikan kepastian hukum dan ketenangan pikiran bagi setiap perjanjian dan transaksi Anda.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Preview */}
      <section className="py-20 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-widest bg-amber-100/80 px-3 py-1 rounded-full">
                {language === 'en' ? 'Legal Blog & Insights' : 'Edukasi & Artikel Hukum'}
              </span>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#0B2E59] mt-3">
                {language === 'en' ? 'Latest Articles' : 'Wawasan Hukum Terkini'}
              </h2>
            </div>
            <Link
              to="/articles"
              className="text-xs font-bold text-[#0B2E59] hover:text-amber-600 flex items-center gap-1.5 transition-colors"
            >
              <span>{language === 'en' ? 'View All Articles' : 'Lihat Semua Artikel'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articlesData.map((art) => (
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
                <div className="p-6 pt-0 border-t border-slate-100 mt-4">
                  <Link
                    to={`/articles/${art.slug}`}
                    className="text-xs font-bold text-[#0B2E59] hover:text-amber-600 flex items-center gap-1.5"
                  >
                    <span>{language === 'en' ? 'Read Full Guide' : 'Baca Selengkapnya'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              {language === 'en' ? 'Client Trust' : 'Testimoni & Kepercayaan'}
            </span>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#0B2E59] mt-3">
              {language === 'en' ? 'What Corporate & Private Clients Say' : 'Kata Klien Korporasi & Individu'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsData.map((t) => (
              <div key={t.id} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-700 italic leading-relaxed">
                    "{t.comment[language]}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-200/80">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-amber-400"
                  />
                  <div>
                    <h4 className="font-serif font-bold text-xs text-[#0B2E59]">{t.name}</h4>
                    <p className="text-[11px] text-slate-500">{t.role[language]} {t.company && `• ${t.company}`}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview Accordion */}
      <section className="py-20 bg-[#F8F9FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest bg-amber-100/80 px-3 py-1 rounded-full">
              {language === 'en' ? 'Common Questions' : 'Pertanyaan Sering Diajukan'}
            </span>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#0B2E59] mt-3">
              FAQ
            </h2>
          </div>

          <div className="space-y-4">
            {faqData.slice(0, 5).map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs"
                >
                  <button
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full text-left p-5 font-serif font-bold text-sm sm:text-base text-[#0B2E59] flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                  >
                    <span>{faq.question[language]}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-amber-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.answer[language]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/faq"
              className="text-xs font-bold text-[#0B2E59] hover:text-amber-600 inline-flex items-center gap-1"
            >
              <span>{language === 'en' ? 'View All FAQs' : 'Lihat Seluruh FAQ'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Office Map & Contact Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveMap />
        </div>
      </section>
    </>
  );
};
