import React, { useState } from 'react';
import { faqData } from '../data/faqData';
import { useLanguage } from '../hooks/useLanguage';
import { useToast } from '../context/ToastContext';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Search, ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import { getWhatsAppUrl, buildServiceWaMessage } from '../utils/whatsapp';

export const FAQPage: React.FC = () => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const handleWaClick = () => {
    toast.whatsapp(
      language === 'en'
        ? 'Opening WhatsApp for legal questions...'
        : 'Mengarahkan ke WhatsApp untuk pertanyaan hukum...',
      language === 'en' ? 'WhatsApp Consultation' : 'Konsultasi WhatsApp'
    );
  };

  const categories = [
    { id: 'all', label: language === 'en' ? 'All Topics' : 'Semua Pertanyaan' },
    { id: 'company', label: language === 'en' ? 'Company & PT' : 'Pendirian & Hukum PT' },
    { id: 'property', label: language === 'en' ? 'Property & Land' : 'Properti & PPAT' },
    { id: 'inheritance', label: language === 'en' ? 'Inheritance & Grant' : 'Ahli Waris & Hibah' },
    { id: 'legalization', label: language === 'en' ? 'Legalization' : 'Legalisasi & Waarmerking' },
    { id: 'general', label: language === 'en' ? 'General' : 'Umum' }
  ];

  const filteredFaqs = faqData.filter((faq) => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch =
      faq.question[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer[language].toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <SEO
        title="FAQ - Frequently Asked Questions"
        description={
          language === 'en'
            ? 'Frequently asked questions regarding Notary and PPAT services in Indonesia, company establishment, land transfer taxes, and document legalization.'
            : 'Tanya jawab seputar layanan Notaris & PPAT: Pendirian PT, Pajak Jual Beli Tanah (PPh & BPHTB), Keterangan Ahli Waris, Legalisasi, Waarmerking.'
        }
        jsonLd={{
          '@type': 'FAQPage',
          mainEntity: faqData.map((faq) => ({
            '@type': 'Question',
            name: faq.question[language],
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer[language]
            }
          }))
        }}
      />

      {/* Header Banner */}
      <div className="bg-[#071C38] text-white py-12 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'FAQ' }]} />
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            {language === 'en' ? 'Knowledge Base' : 'Pusat Tanya Jawab'}
          </span>
          <h1 className="font-serif font-bold text-3xl sm:text-5xl text-white mt-3">
            {language === 'en' ? 'Frequently Asked Questions' : 'Pertanyaan Sering Diajukan'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl">
            {language === 'en' ? 'Find quick answers regarding legal procedures, tax rules, and document requirements.' : 'Temukan jawaban cepat seputar prosedur hukum, pajak transaksi, dan persyaratan dokumen Notaris & PPAT.'}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Controls */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder={language === 'en' ? 'Search questions...' : 'Cari pertanyaan...'}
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
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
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

        {/* FAQ List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
                <button
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full text-left p-5 font-serif font-bold text-sm sm:text-base text-[#0B2E59] flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <span>{faq.question[language]}</span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-amber-500 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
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

        {/* Unanswered CTA */}
        <div className="p-8 bg-slate-100 rounded-3xl border border-slate-200 text-center space-y-3">
          <h3 className="font-serif font-bold text-lg text-[#0B2E59]">
            {language === 'en' ? 'Have a Specific Legal Query?' : 'Memiliki Pertanyaan Hukum Kusus?'}
          </h3>
          <p className="text-xs text-slate-600 max-w-md mx-auto">
            {language === 'en' ? 'Our legal team is ready to analyze your case and provide tailored guidance.' : 'Tim hukum kami siap menganalisis kasus Anda dan memberikan penjelasan rinci.'}
          </p>
          <a
            href={getWhatsAppUrl(buildServiceWaMessage('Pertanyaan Hukum Spesifik', language))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWaClick}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-md transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Ask via WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
};
