import React, { useState } from 'react';
import { servicesData } from '../data/servicesData';
import { useLanguage } from '../hooks/useLanguage';
import { useToast } from '../context/ToastContext';
import { buildAppointmentWaMessage, getWhatsAppUrl } from '../utils/whatsapp';
import { Calendar, Clock, User, Phone, Mail, FileText, Send, CheckCircle2 } from 'lucide-react';

interface AppointmentFormProps {
  initialServiceSlug?: string;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({ initialServiceSlug }) => {
  const { language } = useLanguage();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    serviceSlug: initialServiceSlug || servicesData[0].slug,
    preferredDate: new Date().toISOString().split('T')[0],
    preferredTime: '10:00 WIB',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const selectedService =
    servicesData.find((s) => s.slug === formData.serviceSlug) || servicesData[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const waText = buildAppointmentWaMessage(
      {
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        serviceTitle: selectedService.title[language],
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
        message: formData.message
      },
      language
    );

    const waUrl = getWhatsAppUrl(waText);
    setSubmitted(true);

    toast.whatsapp(
      language === 'en'
        ? 'Form submitted! Opening WhatsApp consultation...'
        : 'Formulir berhasil terkirim! Mengarahkan ke WhatsApp...',
      language === 'en' ? 'Appointment Request' : 'Janji Temu Notaris'
    );

    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 400);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xl overflow-hidden">
      <div className="bg-[#0B2E59] text-white p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[#071C38]/40 skew-x-12 transform translate-x-12" />
        <div className="relative z-10">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            {language === 'en' ? 'Online Consultation Booking' : 'Pendaftaran Janji Temu Konsultasi'}
          </span>
          <h3 className="font-serif font-bold text-2xl sm:text-3xl text-white mt-3">
            {language === 'en' ? 'Book a Consultation' : 'Buat Janji Temu Notaris & PPAT'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-xl leading-relaxed">
            {language === 'en'
              ? 'Schedule an in-person office consultation or online review with Dr. H. Herman Wijaya, S.H., M.Kn. and our legal team.'
              : 'Pilih tanggal dan waktu konsultasi tatap muka di kantor kami atau peninjauan dokumen via online bersama tim Notaris & PPAT.'}
          </p>
        </div>
      </div>

      {submitted ? (
        <div className="p-8 text-center space-y-4 animate-in fade-in duration-300">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h4 className="font-serif font-bold text-xl text-[#0B2E59]">
            {language === 'en' ? 'Redirecting to WhatsApp...' : 'Mengarahkan ke WhatsApp...'}
          </h4>
          <p className="text-xs text-slate-600 max-w-md mx-auto">
            {language === 'en'
              ? 'Your booking request details have been formatted. Click below if WhatsApp did not open automatically.'
              : 'Data pendaftaran janji temu Anda telah disiapkan. Klik tombol di bawah ini jika aplikasi WhatsApp tidak terbuka otomatis.'}
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="text-xs font-bold text-[#0B2E59] underline hover:text-amber-600"
          >
            {language === 'en' ? 'Book another appointment' : 'Isi formulir kembali'}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {language === 'en' ? 'Full Name' : 'Nama Lengkap'} <span className="text-amber-600">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  placeholder={language === 'en' ? 'e.g. Budi Santoso' : 'contoh: Budi Santoso, S.E.'}
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B2E59] focus:ring-2 focus:ring-[#0B2E59]/20 text-xs transition-all outline-none"
                />
              </div>
            </div>

            {/* Phone / WhatsApp */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {language === 'en' ? 'WhatsApp Phone Number' : 'Nomor WhatsApp / HP'} <span className="text-amber-600">*</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="tel"
                  required
                  placeholder="085878894544"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B2E59] focus:ring-2 focus:ring-[#0B2E59]/20 text-xs transition-all outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {language === 'en' ? 'Email Address' : 'Alamat Email'} <span className="text-amber-600">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B2E59] focus:ring-2 focus:ring-[#0B2E59]/20 text-xs transition-all outline-none"
                />
              </div>
            </div>

            {/* Service Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {language === 'en' ? 'Legal Service Required' : 'Layanan Hukum Yang Dibutuhkan'} <span className="text-amber-600">*</span>
              </label>
              <div className="relative">
                <FileText className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <select
                  value={formData.serviceSlug}
                  onChange={(e) => setFormData({ ...formData, serviceSlug: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B2E59] focus:ring-2 focus:ring-[#0B2E59]/20 text-xs transition-all outline-none bg-white"
                >
                  {servicesData.map((s) => (
                    <option key={s.id} value={s.slug}>
                      {s.title[language]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Preferred Date */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {language === 'en' ? 'Preferred Date' : 'Rencana Tanggal Konsultasi'} <span className="text-amber-600">*</span>
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="date"
                  required
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B2E59] focus:ring-2 focus:ring-[#0B2E59]/20 text-xs transition-all outline-none"
                />
              </div>
            </div>

            {/* Preferred Time */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {language === 'en' ? 'Preferred Time Slot' : 'Pilihan Waktu Konsultasi'} <span className="text-amber-600">*</span>
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <select
                  value={formData.preferredTime}
                  onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0B2E59] focus:ring-2 focus:ring-[#0B2E59]/20 text-xs transition-all outline-none bg-white"
                >
                  <option value="09:30 WIB">09:30 WIB ({language === 'en' ? 'Morning' : 'Pagi'})</option>
                  <option value="11:00 WIB">11:00 WIB ({language === 'en' ? 'Late Morning' : 'Siang'})</option>
                  <option value="14:00 WIB">14:00 WIB ({language === 'en' ? 'Afternoon' : 'Sore'})</option>
                  <option value="15:30 WIB">15:30 WIB ({language === 'en' ? 'Late Afternoon' : 'Sore Hari'})</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              {language === 'en' ? 'Consultation Topic / Message Notes' : 'Catatan / Ringkasan Permasalahan Hukum'}
            </label>
            <textarea
              rows={3}
              placeholder={
                language === 'en'
                  ? 'Briefly describe your property location, company scope, or document status...'
                  : 'Tuliskan secara singkat perihal lokasi properti, rencana PT, atau status dokumen Anda...'
              }
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full p-3 rounded-xl border border-slate-200 focus:border-[#0B2E59] focus:ring-2 focus:ring-[#0B2E59]/20 text-xs transition-all outline-none"
            />
          </div>

          {/* Submit Action */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-slate-500">
              * {language === 'en' ? 'Your booking will be confirmed immediately by our office coordinator.' : 'Pendaftaran akan langsung dikonfirmasi oleh sekretariat Notaris & PPAT.'}
            </p>

            <button
              type="submit"
              className="w-full sm:w-auto gold-gradient hover:brightness-110 text-[#071C38] font-bold py-3 px-8 rounded-xl text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>{language === 'en' ? 'Confirm via WhatsApp' : 'Kirim via WhatsApp'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
