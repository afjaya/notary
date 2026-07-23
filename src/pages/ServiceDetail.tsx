import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { servicesData } from '../data/servicesData';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../hooks/useLanguage';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AppointmentForm } from '../components/AppointmentForm';
import { getWhatsAppUrl, buildServiceWaMessage } from '../utils/whatsapp';
import {
  Clock,
  CheckCircle2,
  FileCheck2,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

export const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <>
      <SEO
        title={service.title[language]}
        description={service.shortDesc[language]}
        keywords={[service.title[language], service.category, 'Notaris', 'PPAT', 'Jakarta Selatan']}
        jsonLd={{
          '@type': 'Service',
          name: service.title[language],
          description: service.shortDesc[language],
          provider: {
            '@type': 'Notary',
            name: `${siteConfig.officeName} - ${siteConfig.notaryName}`
          },
          areaServed: 'Jakarta Selatan',
          category: service.category
        }}
      />

      {/* Detail Header Banner */}
      <div className="bg-[#071C38] text-white py-12 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: language === 'en' ? 'Services' : 'Layanan', path: '/services' },
              { label: service.title[language] }
            ]}
          />
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            {service.category}
          </span>
          <h1 className="font-serif font-bold text-3xl sm:text-5xl text-white mt-3">
            {service.title[language]}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-3xl leading-relaxed">
            {service.shortDesc[language]}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-6">
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg text-xs font-semibold text-amber-300 border border-white/10">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>
                {language === 'en' ? 'Estimated Time:' : 'Estimasi Waktu:'}{' '}
                {service.estimatedTimeline[language]}
              </span>
            </div>

            <a
              href={getWhatsAppUrl(buildServiceWaMessage(service.title[language], language))}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-5 rounded-lg text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2 shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{language === 'en' ? 'Consult via WhatsApp' : 'Konsultasi Direct WhatsApp'}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-12">
            {/* Overview */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h2 className="font-serif font-bold text-2xl text-[#0B2E59] pb-3 border-b border-slate-100">
                {language === 'en' ? 'Overview & Scope' : 'Gambaran Umum & Penjelasan Layanan'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {service.overview[language]}
              </p>
            </div>

            {/* Benefits */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h2 className="font-serif font-bold text-2xl text-[#0B2E59] pb-3 border-b border-slate-100">
                {language === 'en' ? 'Key Legal Benefits' : 'Keuntungan & Kepastian Hukum'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.benefits[language].map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 font-bold" />
                    <span className="font-medium text-slate-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Required Documents Checklist */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h2 className="font-serif font-bold text-2xl text-[#0B2E59] flex items-center gap-2">
                  <FileCheck2 className="w-6 h-6 text-amber-500" />
                  {language === 'en' ? 'Required Documents Checklist' : 'Persyaratan Dokumen Wajib'}
                </h2>
                <Link
                  to="/checklists"
                  className="text-xs font-bold text-[#0B2E59] hover:text-amber-600 flex items-center gap-1"
                >
                  <span>{language === 'en' ? 'All Checklists' : 'Semua Syarat'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <ul className="space-y-2.5">
                {service.requiredDocuments[language].map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-amber-50/40 border border-amber-200/50 text-xs text-slate-800 font-medium">
                    <span className="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-[10px] shrink-0">
                      {idx + 1}
                    </span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Process Flow */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
              <h2 className="font-serif font-bold text-2xl text-[#0B2E59] pb-3 border-b border-slate-100">
                {language === 'en' ? 'Process Flow' : 'Alur Prosedur Pengurusan'}
              </h2>

              <div className="space-y-6">
                {service.processFlow.map((step) => (
                  <div key={step.stepNumber} className="flex items-start gap-4 relative">
                    <div className="w-10 h-10 rounded-xl bg-[#0B2E59] text-amber-400 font-serif font-bold text-base flex items-center justify-center shrink-0 shadow-md">
                      {step.stepNumber}
                    </div>
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex-1">
                      <h4 className="font-serif font-bold text-sm text-[#0B2E59]">
                        {step.title[language]}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1">
                        {step.description[language]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Service FAQs */}
            {service.faqs && service.faqs.length > 0 && (
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <h2 className="font-serif font-bold text-2xl text-[#0B2E59] pb-3 border-b border-slate-100">
                  {language === 'en' ? 'Frequently Asked Questions' : 'Pertanyaan Seputar Layanan Ini'}
                </h2>

                <div className="space-y-3">
                  {service.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                        <button
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="w-full text-left p-4 font-serif font-bold text-xs sm:text-sm text-[#0B2E59] flex items-center justify-between gap-2 hover:bg-slate-50"
                        >
                          <span>{faq.question[language]}</span>
                          {isOpen ? <ChevronUp className="w-4 h-4 text-amber-500" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 text-xs text-slate-600 border-t border-slate-100 pt-2 leading-relaxed">
                            {faq.answer[language]}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Booking Form & Support */}
          <div className="space-y-8">
            <AppointmentForm initialServiceSlug={service.slug} />

            <div className="bg-[#071C38] text-white p-6 rounded-2xl border border-amber-500/20 space-y-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-amber-400" />
                <div>
                  <h4 className="font-serif font-bold text-sm text-white">
                    {language === 'en' ? 'Legal Guarantee' : 'Jaminan Legalitas Notaris'}
                  </h4>
                  <p className="text-[11px] text-slate-300">
                    {language === 'en' ? 'Official Decree Licensing' : 'SK Kemenkumham & SK BPN RI'}
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {language === 'en'
                  ? 'All deeds executed in our office carry authentic evidentiary power recognized across all courts and financial institutions in Indonesia.'
                  : 'Seluruh akta otentik yang diterbitkan memiliki kekuatan pembuktian sempurna di pengadilan dan instansi pemerintah RI.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
