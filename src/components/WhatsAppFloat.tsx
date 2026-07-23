import React, { useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../hooks/useLanguage';
import { useToast } from '../context/ToastContext';
import { getWhatsAppUrl, buildServiceWaMessage } from '../utils/whatsapp';
import { MessageSquare, X, Send, Shield, ChevronRight } from 'lucide-react';

export const WhatsAppFloat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language } = useLanguage();
  const { toast } = useToast();

  const handleTopicClick = (topicTitle: string) => {
    setIsOpen(false);
    toast.whatsapp(
      language === 'en'
        ? `Opening WhatsApp for ${topicTitle}...`
        : `Membuka WhatsApp untuk konsultasi ${topicTitle}...`,
      language === 'en' ? 'WhatsApp Consultation' : 'Konsultasi WhatsApp'
    );
  };

  const quickTopics = [
    {
      title: language === 'en' ? 'Company Establishment (PT/CV)' : 'Pendirian PT / CV',
      messageTitle: 'Pendirian PT / CV'
    },
    {
      title: language === 'en' ? 'Property Transfer & AJB' : 'Jual Beli Tanah & AJB',
      messageTitle: 'Jual Beli Tanah / AJB PPAT'
    },
    {
      title: language === 'en' ? 'Inheritance Certificate' : 'Keterangan Ahli Waris',
      messageTitle: 'Keterangan Ahli Waris'
    },
    {
      title: language === 'en' ? 'General Legal Consultation' : 'Konsultasi Hukum Umum',
      messageTitle: 'Konsultasi Hukum Umums'
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Quick Popover */}
      {isOpen && (
        <div className="mb-4 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="bg-[#0B2E59] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold">
                  WA
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#0B2E59] rounded-full" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-white">
                  {siteConfig.notaryName}
                </h4>
                <p className="text-[11px] text-amber-300 flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  {language === 'en' ? 'Online Consultation' : 'Layanan Konsultasi Respon Cepat'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-300 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 bg-slate-50 space-y-3">
            <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed shadow-sm">
              <p>
                {language === 'en'
                  ? 'Welcome to the Office of Notary & PPAT. Please select a topic to start a direct consultation via WhatsApp:'
                  : 'Selamat datang di Kantor Notaris & PPAT. Silakan pilih topik layanan untuk konsultasi langsung via WhatsApp:'}
              </p>
            </div>

            <div className="space-y-2">
              {quickTopics.map((topic, idx) => (
                <a
                  key={idx}
                  href={getWhatsAppUrl(buildServiceWaMessage(topic.messageTitle, language))}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleTopicClick(topic.title)}
                  className="w-full bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 p-2.5 rounded-xl text-xs font-semibold text-slate-800 hover:text-emerald-700 flex items-center justify-between group transition-all shadow-xs"
                >
                  <span className="flex items-center gap-2">
                    <Send className="w-3.5 h-3.5 text-emerald-600 group-hover:scale-110 transition-transform" />
                    {topic.title}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative group bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2.5"
        aria-label="Contact via WhatsApp"
      >
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-300"></span>
        </span>
        <MessageSquare className="w-6 h-6 fill-white stroke-emerald-600" />
        <span className="hidden sm:inline font-bold text-xs pr-1">
          {language === 'en' ? 'WhatsApp Consultation' : 'Konsultasi WhatsApp'}
        </span>
      </button>
    </div>
  );
};
