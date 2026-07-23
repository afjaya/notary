import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../hooks/useLanguage';
import { useToast } from '../context/ToastContext';
import { getWhatsAppUrl } from '../utils/whatsapp';
import {
  Building,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Award,
  ArrowRight,
  Clock
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { language } = useLanguage();
  const { toast } = useToast();

  const handleWaClick = () => {
    toast.whatsapp(
      language === 'en'
        ? 'Opening WhatsApp for legal consultation...'
        : 'Mengarahkan ke WhatsApp untuk konsultasi hukum...',
      language === 'en' ? 'WhatsApp Consultation' : 'Konsultasi WhatsApp'
    );
  };

  return (
    <footer className="bg-[#071C38] text-slate-300 pt-16 pb-8 border-t border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-slate-800">
          {/* Column 1: Notary Profile & Licenses */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-white">
                  {siteConfig.notaryName}
                </h3>
                <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                  {siteConfig.tagline[language]}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'en'
                ? 'Official Notary & Land Title Registrar (PPAT) providing authentic legal deeds, property conveyance, corporate formation, and legal consultations.'
                : 'Kantor Notaris & Pejabat Pembuat Akta Tanah (PPAT) resmi. Melayani akta otentik, pertanahan, pendirian PT/CV, dan konsultasi hukum terpercaya.'}
            </p>

            <div className="pt-2 space-y-1.5 text-[11px] text-slate-400">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>{siteConfig.skMenkumham}</span>
              </div>
              <div className="flex items-start gap-2">
                <Award className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>{siteConfig.skBpn}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider text-amber-400 pb-2 border-b border-slate-800">
              {language === 'en' ? 'Quick Links' : 'Navigasi Utama'}
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link to="/about" className="hover:text-amber-300 transition-colors flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-amber-500" />
                  {language === 'en' ? 'About Notary & PPAT' : 'Profil Notaris & PPAT'}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-amber-300 transition-colors flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-amber-500" />
                  {language === 'en' ? 'All Services' : 'Daftar Layanan Hukum'}
                </Link>
              </li>
              <li>
                <Link to="/checklists" className="hover:text-amber-300 transition-colors flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-amber-500" />
                  {language === 'en' ? 'Document Checklist' : 'Persyaratan Dokumen'}
                </Link>
              </li>
              <li>
                <Link to="/articles" className="hover:text-amber-300 transition-colors flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-amber-500" />
                  {language === 'en' ? 'Legal Blog & Articles' : 'Artikel & Info Hukum'}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-amber-300 transition-colors flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-amber-500" />
                  {language === 'en' ? 'Frequently Asked Questions' : 'Tanya Jawab (FAQ)'}
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-amber-300 transition-colors flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-amber-500" />
                  {language === 'en' ? 'Book Appointment' : 'Jadwal Konsultasi'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Featured Services */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider text-amber-400 pb-2 border-b border-slate-800">
              {language === 'en' ? 'Featured Services' : 'Layanan Unggulan'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/services/company-establishment" className="hover:text-amber-300 transition-colors">
                  {language === 'en' ? 'Company Establishment (PT / CV / PMA)' : 'Pendirian PT / CV / PMA'}
                </Link>
              </li>
              <li>
                <Link to="/services/property-transfer" className="hover:text-amber-300 transition-colors">
                  {language === 'en' ? 'Property Transfer (PPAT Title Change)' : 'Peralihan Hak Tanah & Balik Nama'}
                </Link>
              </li>
              <li>
                <Link to="/services/sale-purchase-deed" className="hover:text-amber-300 transition-colors">
                  {language === 'en' ? 'Sale & Purchase Deed (AJB)' : 'Akta Jual Beli (AJB PPAT)'}
                </Link>
              </li>
              <li>
                <Link to="/services/inheritance" className="hover:text-amber-300 transition-colors">
                  {language === 'en' ? 'Inheritance Certificate & Deed' : 'Keterangan Ahli Waris'}
                </Link>
              </li>
              <li>
                <Link to="/services/mortgage" className="hover:text-amber-300 transition-colors">
                  {language === 'en' ? 'Mortgage Deed (APHT Bank)' : 'Akta Hak Tanggungan (APHT)'}
                </Link>
              </li>
              <li>
                <Link to="/services/legalization" className="hover:text-amber-300 transition-colors">
                  {language === 'en' ? 'Document Legalization & Waarmerking' : 'Legalisasi & Waarmerking'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Location */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider text-amber-400 pb-2 border-b border-slate-800">
              {language === 'en' ? 'Office Location' : 'Kantor & Kontak'}
            </h4>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  {siteConfig.address.street}, {siteConfig.address.subdistrict},{' '}
                  {siteConfig.address.city}, {siteConfig.address.province} {siteConfig.address.postalCode}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{siteConfig.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </div>
              <div className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{siteConfig.operatingHours.weekdays[language]}</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={getWhatsAppUrl(
                  language === 'en'
                    ? `Hello ${siteConfig.notaryName}, I would like to inquire about legal services.`
                    : `Halo ${siteConfig.notaryName}, saya ingin berkonsultasi mengenai layanan Notaris/PPAT.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWaClick}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-4 rounded-lg text-xs uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2 shadow-md"
              >
                WhatsApp Consultation
              </a>
            </div>
          </div>
        </div>

        {/* Memberships & Legal Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-slate-300">
              {language === 'en' ? 'Professional Memberships:' : 'Keanggotaan Organisasi:'}
            </span>
            <div className="flex gap-2">
              {siteConfig.memberships.map((m, idx) => (
                <span
                  key={idx}
                  className="bg-slate-800 text-amber-300 px-2 py-0.5 rounded text-[11px] font-medium"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-amber-300 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="hover:text-amber-300 transition-colors">
              Terms of Service
            </Link>
            <span>
              &copy; {new Date().getFullYear()} {siteConfig.notaryName}. All rights reserved.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
