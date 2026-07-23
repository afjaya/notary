import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../hooks/useLanguage';
import { MapPin, Navigation, Phone, Clock } from 'lucide-react';

export const InteractiveMap: React.FC = () => {
  const { language } = useLanguage();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-3">
      {/* Office Details Column */}
      <div className="p-6 sm:p-8 bg-[#0B2E59] text-white flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            {language === 'en' ? 'Office Location' : 'Lokasi Kantor Strategis'}
          </span>
          <h3 className="font-serif font-bold text-2xl text-white">
            {siteConfig.notaryName}
          </h3>
          <p className="text-xs text-amber-300 uppercase tracking-wider font-semibold">
            {siteConfig.tagline[language]}
          </p>

          <div className="space-y-3 pt-4 text-xs text-slate-300">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                {siteConfig.address.street}, {siteConfig.address.subdistrict},{' '}
                {siteConfig.address.city}, {siteConfig.address.province} {siteConfig.address.postalCode}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <p>{siteConfig.contact.phone}</p>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p>{siteConfig.operatingHours.weekdays[language]}</p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-700">
          <a
            href={siteConfig.address.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-gradient text-[#071C38] w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-md"
          >
            <Navigation className="w-4 h-4" />
            <span>{language === 'en' ? 'Open in Google Maps' : 'Petunjuk Arah Google Maps'}</span>
          </a>
        </div>
      </div>

      {/* Map Frame Column */}
      <div className="lg:col-span-2 min-h-[350px] relative bg-slate-100">
        <iframe
          title="Office Location Map"
          src={siteConfig.address.embedMapUrl}
          className="w-full h-full min-h-[350px] border-0"
          loading="lazy"
          allowFullScreen
        />
      </div>
    </div>
  );
};
