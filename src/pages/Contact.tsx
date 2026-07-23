import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../hooks/useLanguage';
import { useToast } from '../context/ToastContext';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { InteractiveMap } from '../components/InteractiveMap';
import { AppointmentForm } from '../components/AppointmentForm';
import { getWhatsAppUrl, buildServiceWaMessage } from '../utils/whatsapp';
import { MapPin, Phone, Mail, Clock, MessageSquare } from 'lucide-react';

export const Contact: React.FC = () => {
  const { language } = useLanguage();
  const { toast } = useToast();

  const handleWaClick = () => {
    toast.whatsapp(
      language === 'en'
        ? 'Opening WhatsApp for urgent consultation...'
        : 'Mengarahkan ke WhatsApp untuk konsultasi mendesak...',
      language === 'en' ? 'Urgent Consultation' : 'Konsultasi Mendesak'
    );
  };

  return (
    <>
      <SEO
        title={language === 'en' ? 'Contact Office' : 'Hubungi Kami'}
        description={
          language === 'en'
            ? 'Contact Notary & PPAT Dr. H. Herman Wijaya, S.H., M.Kn. Office location in Kebayoran Baru, Jakarta Selatan.'
            : 'Alamat kantor, nomor telepon, WhatsApp, jam operasional, dan lokasi Google Maps Kantor Notaris & PPAT Jakarta Selatan.'
        }
      />

      {/* Header Banner */}
      <div className="bg-[#071C38] text-white py-12 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: language === 'en' ? 'Contact' : 'Kontak' }]} />
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            {language === 'en' ? 'Office Information' : 'Informasi Kontak & Lokasi'}
          </span>
          <h1 className="font-serif font-bold text-3xl sm:text-5xl text-white mt-3">
            {language === 'en' ? 'Contact Our Office' : 'Hubungi Kantor Kami'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl">
            {language === 'en' ? 'Visit our office or reach out via WhatsApp, phone, or email to discuss your legal documentation.' : 'Silakan kunjungi kantor kami atau hubungi via WhatsApp, telepon, dan email untuk konsultasi hukum.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#0B2E59]/5 text-amber-500 flex items-center justify-center font-bold">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#0B2E59]">
              {language === 'en' ? 'Office Address' : 'Alamat Kantor'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {siteConfig.address.street}, {siteConfig.address.subdistrict},{' '}
              {siteConfig.address.city}, {siteConfig.address.province} {siteConfig.address.postalCode}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#0B2E59]/5 text-amber-500 flex items-center justify-center font-bold">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#0B2E59]">
              {language === 'en' ? 'Telephone & WhatsApp' : 'Telepon & WhatsApp'}
            </h3>
            <p className="text-xs text-slate-600">{siteConfig.contact.phone}</p>
            <p className="text-xs font-bold text-emerald-600">WA: {siteConfig.contact.whatsappFormatted}</p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#0B2E59]/5 text-amber-500 flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#0B2E59]">
              {language === 'en' ? 'Operating Hours' : 'Jam Operasional'}
            </h3>
            <p className="text-xs text-slate-600">{siteConfig.operatingHours.weekdays[language]}</p>
            <p className="text-xs text-slate-500">{siteConfig.operatingHours.saturday[language]}</p>
          </div>
        </div>

        {/* Appointment Form & Direct WhatsApp */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2">
            <AppointmentForm />
          </div>

          <div className="space-y-6">
            <div className="bg-[#071C38] text-white p-8 rounded-3xl border border-amber-500/20 space-y-6">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                {language === 'en' ? 'Fast Response' : 'Respon Cepat'}
              </span>
              <h3 className="font-serif font-bold text-2xl text-white">
                {language === 'en' ? 'Need Immediate Legal Assistance?' : 'Butuh Bantuan Hukum Mendesak?'}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {language === 'en' ? 'Connect directly with our legal secretariat via WhatsApp for fast document checking and quote details.' : 'Terhubung langsung dengan tim sekretariat Notaris & PPAT untuk pemeriksaan awal berkas.'}
              </p>
              <a
                href={getWhatsAppUrl(buildServiceWaMessage('Konsultasi Mendesak', language))}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWaClick}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Google Map */}
        <InteractiveMap />
      </div>
    </>
  );
};
