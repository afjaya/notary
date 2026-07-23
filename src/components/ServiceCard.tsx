import React from 'react';
import { Link } from 'react-router-dom';
import { ServiceItem } from '../types';
import { useLanguage } from '../hooks/useLanguage';
import { useToast } from '../context/ToastContext';
import { getWhatsAppUrl, buildServiceWaMessage } from '../utils/whatsapp';
import {
  Building2,
  FileEdit,
  Home,
  FileCheck,
  Gift,
  Users,
  Landmark,
  ShieldCheck,
  Key,
  FileText,
  HeartHandshake,
  School,
  Network,
  Stamp,
  FileCode,
  Briefcase,
  ArrowRight,
  MessageSquare,
  Clock
} from 'lucide-react';

interface ServiceCardProps {
  service: ServiceItem;
}

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Building2,
  FileEdit,
  Home,
  FileCheck,
  Gift,
  Users,
  Landmark,
  ShieldCheck,
  Key,
  FileText,
  HeartHandshake,
  School,
  Network,
  Stamp,
  FileCode,
  Briefcase
};

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const IconComponent = iconMap[service.icon] || FileText;

  const handleWaClick = () => {
    toast.whatsapp(
      language === 'en'
        ? `Opening WhatsApp for ${service.title[language]}...`
        : `Membuka WhatsApp untuk konsultasi ${service.title[language]}...`,
      language === 'en' ? 'WhatsApp Consultation' : 'Konsultasi WhatsApp'
    );
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between relative overflow-hidden">
      {/* Top Gold Subtle Stripe on Hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-transparent group-hover:bg-gradient-to-r group-hover:from-[#0B2E59] group-hover:via-[#D4AF37] group-hover:to-[#0B2E59] transition-all duration-300" />

      <div>
        {/* Header Icon & Category Badge */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-[#0B2E59]/5 group-hover:bg-[#0B2E59] text-[#0B2E59] group-hover:text-amber-400 flex items-center justify-center transition-colors duration-300 shadow-xs">
            <IconComponent className="w-6 h-6" />
          </div>

          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 uppercase tracking-wider">
            {service.category}
          </span>
        </div>

        {/* Title & Short Description */}
        <h3 className="font-serif font-bold text-lg text-[#0B2E59] group-hover:text-[#071C38] mb-2 leading-snug">
          {service.title[language]}
        </h3>

        <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
          {service.shortDesc[language]}
        </p>

        {/* Estimated Timeline Tag */}
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 mb-6 bg-slate-50 p-2 rounded-lg border border-slate-100">
          <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span>{service.estimatedTimeline[language]}</span>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
        <Link
          to={`/services/${service.slug}`}
          className="flex-1 bg-slate-100 hover:bg-[#0B2E59] text-[#0B2E59] hover:text-white py-2.5 px-3 rounded-lg text-xs font-bold transition-all duration-200 text-center flex items-center justify-center gap-1.5 group/btn"
        >
          <span>{language === 'en' ? 'Service Details' : 'Detail Layanan'}</span>
          <ArrowRight className="w-3.5 h-3.5 text-amber-500 group-hover/btn:translate-x-0.5 transition-transform" />
        </Link>

        <a
          href={getWhatsAppUrl(buildServiceWaMessage(service.title[language], language))}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleWaClick}
          className="bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white p-2.5 rounded-lg transition-colors duration-200 shrink-0"
          title={language === 'en' ? 'Consult via WhatsApp' : 'Konsultasi via WhatsApp'}
        >
          <MessageSquare className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
