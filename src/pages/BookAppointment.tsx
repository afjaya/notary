import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AppointmentForm } from '../components/AppointmentForm';
import { Calendar, ShieldCheck } from 'lucide-react';

export const BookAppointment: React.FC = () => {
  const { language } = useLanguage();

  return (
    <>
      <SEO
        title={language === 'en' ? 'Book Consultation Appointment' : 'Jadwal Konsultasi Notaris'}
        description={
          language === 'en'
            ? 'Schedule an office or online consultation with Notary & PPAT Dr. H. Herman Wijaya, S.H., M.Kn.'
            : 'Pendaftaran jadwal konsultasi tatap muka / online di Kantor Notaris & PPAT Dr. H. Herman Wijaya, S.H., M.Kn.'
        }
      />

      {/* Header Banner */}
      <div className="bg-[#071C38] text-white py-12 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: language === 'en' ? 'Book Appointment' : 'Buat Janji Temu' }]} />
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            {language === 'en' ? 'Official Scheduling' : 'Pendaftaran Janji Temu Resmi'}
          </span>
          <h1 className="font-serif font-bold text-3xl sm:text-5xl text-white mt-3">
            {language === 'en' ? 'Schedule a Consultation' : 'Buat Janji Temu Notaris & PPAT'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl">
            {language === 'en' ? 'Select your preferred date, time, and legal topic to confirm your consultation.' : 'Pilih tanggal, pilihan waktu, serta topik layanan hukum yang Anda butuhkan.'}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <AppointmentForm />

        <div className="bg-white p-6 rounded-2xl border border-slate-200 flex items-start gap-4 text-xs text-slate-600">
          <ShieldCheck className="w-6 h-6 text-amber-500 shrink-0 mt-1" />
          <p className="leading-relaxed">
            {language === 'en'
              ? 'Privacy Notice: Your personal identity and consultation details are protected under Notary Law secrecy obligations and will never be shared with third parties.'
              : 'Jaminan Kerahasiaan: Seluruh identitas dan dokumen konsultasi Anda dilindungi sepenuhnya berdasarkan UU Jabatan Notaris dan etika profesi.'}
          </p>
        </div>
      </div>
    </>
  );
};
