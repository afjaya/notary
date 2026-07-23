import React, { useState } from 'react';
import { ChecklistItem } from '../types';
import { useLanguage } from '../hooks/useLanguage';
import { useToast } from '../context/ToastContext';
import { getWhatsAppUrl, buildChecklistWaMessage } from '../utils/whatsapp';
import {
  FileCheck2,
  Clock,
  AlertCircle,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Printer
} from 'lucide-react';

interface ChecklistCardProps {
  checklist: ChecklistItem;
}

export const ChecklistCard: React.FC<ChecklistCardProps> = ({ checklist }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { language } = useLanguage();
  const { toast } = useToast();

  const handlePrint = () => {
    window.print();
  };

  const handleWaClick = () => {
    toast.whatsapp(
      language === 'en'
        ? `Opening WhatsApp to verify documents for ${checklist.title[language]}...`
        : `Membuka WhatsApp untuk verifikasi berkas ${checklist.title[language]}...`,
      language === 'en' ? 'Verifying Documents' : 'Verifikasi Dokumen'
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      {/* Card Header */}
      <div className="p-6 bg-gradient-to-r from-slate-50 to-white border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full uppercase tracking-wider mb-2 inline-block border border-amber-200/50">
            {checklist.category}
          </span>
          <h3 className="font-serif font-bold text-xl text-[#0B2E59]">
            {checklist.title[language]}
          </h3>
          <p className="text-xs text-slate-600 mt-1">
            {checklist.description[language]}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={getWhatsAppUrl(buildChecklistWaMessage(checklist.title[language], language))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWaClick}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{language === 'en' ? 'Verify Documents' : 'Verifikasi Berkas'}</span>
          </a>

          <button
            onClick={handlePrint}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            title="Print Checklist"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Checklist Body */}
      <div className="p-6 space-y-6">
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-serif font-bold text-sm text-[#0B2E59] flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-amber-500" />
              {language === 'en' ? 'Required Documents' : 'Daftar Dokumen Wajib'}
            </h4>
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
              {checklist.documents.length} {language === 'en' ? 'Items' : 'Dokumen'}
            </span>
          </div>

          <ul className="space-y-2.5">
            {checklist.documents.slice(0, isExpanded ? checklist.documents.length : 4).map((doc, idx) => (
              <li
                key={idx}
                className="flex items-start justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs"
              >
                <div className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
                    ✓
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800">
                      {doc.name[language]}
                    </span>
                    {doc.note && (
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {doc.note[language]}
                      </p>
                    )}
                  </div>
                </div>

                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shrink-0 ${
                    doc.isRequired
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {doc.isRequired
                    ? language === 'en' ? 'Required' : 'Wajib'
                    : language === 'en' ? 'Optional' : 'Opsional'}
                </span>
              </li>
            ))}
          </ul>

          {checklist.documents.length > 4 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-3 text-xs font-bold text-[#0B2E59] hover:text-amber-600 flex items-center gap-1 transition-colors"
            >
              {isExpanded
                ? language === 'en' ? 'Show Less' : 'Tampilkan Lebih Sedikit'
                : `${language === 'en' ? 'Show All' : 'Lihat Seluruh'} (${checklist.documents.length}) ${language === 'en' ? 'Requirements' : 'Persyaratan'}`}
              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>

        {/* Processing Time & Important Notes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-3 bg-amber-50/60 p-3 rounded-xl border border-amber-200/50">
            <Clock className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <p className="text-[11px] font-bold text-amber-900 uppercase tracking-wider">
                {language === 'en' ? 'Estimated Processing Time' : 'Estimasi Waktu Proses'}
              </p>
              <p className="text-xs font-semibold text-slate-800">
                {checklist.estimatedProcessingTime[language]}
              </p>
            </div>
          </div>

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#0B2E59]">
              <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
              <span>{language === 'en' ? 'Important Notes' : 'Catatan Penting'}</span>
            </div>
            <ul className="list-disc list-inside text-[11px] space-y-0.5 text-slate-600">
              {checklist.importantNotes[language].map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
