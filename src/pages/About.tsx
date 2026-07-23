import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../hooks/useLanguage';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ShieldCheck, Award, GraduationCap, Briefcase, Heart, BookOpen, CheckCircle } from 'lucide-react';

export const About: React.FC = () => {
  const { language } = useLanguage();

  return (
    <>
      <SEO
        title={language === 'en' ? 'About Notary & PPAT' : 'Tentang Notaris & PPAT'}
        description={
          language === 'en'
            ? 'Professional profile of Notary & Land Title Registrar (PPAT) Dr. H. Herman Wijaya, S.H., M.Kn.'
            : 'Profil profesional Notaris & PPAT Dr. H. Herman Wijaya, S.H., M.Kn. Visi, Misi, Etika Profesi, dan Pengalaman Hukum.'
        }
      />

      {/* Header Banner */}
      <div className="bg-[#071C38] text-white py-12 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: language === 'en' ? 'About Us' : 'Tentang Kami' }]} />
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            {siteConfig.tagline[language]}
          </span>
          <h1 className="font-serif font-bold text-3xl sm:text-5xl text-white mt-3">
            {siteConfig.notaryName}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl">
            {language === 'en'
              ? 'Over 18 years of dedicated legal craftsmanship in drafting authentic deeds, corporate structures, and property title conveyances.'
              : 'Lebih dari 18 tahun memberikan kepastian hukum melalui penyusunan akta otentik, pendirian badan usaha, dan pertanahan.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Profile Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80"
                alt={siteConfig.notaryName}
                className="w-full h-[400px] object-cover"
              />
              <div className="p-4 bg-[#0B2E59] text-white text-center">
                <h3 className="font-serif font-bold text-base">{siteConfig.notaryName}</h3>
                <p className="text-xs text-amber-300">{siteConfig.degrees}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#0B2E59]">
              {language === 'en' ? 'Professional Profile' : 'Profil & Rekam Jejak Profesional'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {language === 'en'
                ? 'Dr. H. Herman Wijaya, S.H., M.Kn. is an officially appointed Notary and Land Title Registrar (PPAT) operating under official Decrees from the Ministry of Law and Human Rights RI and the National Land Agency (BPN RI).'
                : 'Dr. H. Herman Wijaya, S.H., M.Kn. adalah Notaris dan Pejabat Pembuat Akta Tanah (PPAT) yang diangkat secara resmi berdasarkan Surat Keputusan Menteri Hukum & HAM RI dan Kepala Badan Pertanahan Nasional RI (BPN).'}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {language === 'en'
                ? 'With extensive academic and practical experience in corporate law, commercial banking facilities, and property conveyance, our office serves multinational corporations, state-owned enterprises, property developers, and high-net-worth family clients.'
                : 'Dengan latar belakang pendidikan doktor hukum dan pengalaman praktis menangani transaksi korporasi, perbankan, serta pertanahan skala besar, beliau memimpin tim sekretariat hukum yang berdedikasi tinggi.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/60 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-bold text-[#0B2E59]">{siteConfig.skMenkumham}</p>
                  <p className="text-slate-500 text-[11px] mt-0.5">{language === 'en' ? 'Ministry SK License' : 'SK Menkumham RI'}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/60 flex items-start gap-3">
                <Award className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-bold text-[#0B2E59]">{siteConfig.skBpn}</p>
                  <p className="text-slate-500 text-[11px] mt-0.5">{language === 'en' ? 'BPN PPAT SK License' : 'SK PPAT BPN RI'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vision, Mission & Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#0B2E59]/5 text-[#0B2E59] flex items-center justify-center font-bold">
              <BookOpen className="w-6 h-6 text-amber-500" />
            </div>
            <h3 className="font-serif font-bold text-xl text-[#0B2E59]">
              {language === 'en' ? 'Vision' : 'Visi Utama'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {language === 'en'
                ? 'To be the most trusted, modern, and legally rigorous Notary & PPAT office in Indonesia, setting the benchmark for corporate integrity and client satisfaction.'
                : 'Menjadi kantor Notaris & PPAT yang paling terpercaya, modern, dan teliti di Indonesia, yang memberikan kepastian hukum otentik bagi seluruh masyarakat dan dunia usaha.'}
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#0B2E59]/5 text-[#0B2E59] flex items-center justify-center font-bold">
              <Briefcase className="w-6 h-6 text-amber-500" />
            </div>
            <h3 className="font-serif font-bold text-xl text-[#0B2E59]">
              {language === 'en' ? 'Mission' : 'Misi Layanan'}
            </h3>
            <ul className="text-xs text-slate-600 leading-relaxed space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">•</span>
                <span>{language === 'en' ? 'Deliver flawless authentic deeds adhering strictly to laws.' : 'Menyusun akta otentik yang cermat dan sesuai peraturan perundang-undangan.'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">•</span>
                <span>{language === 'en' ? 'Provide transparent tax and fee breakdowns.' : 'Transparansi biaya dan perhitungan pajak transaksi.'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">•</span>
                <span>{language === 'en' ? 'Accelerate document filing via official digital systems.' : 'Mempercepat pengurusan melalui integrasi digital Kemenkumham & BPN.'}</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#0B2E59]/5 text-[#0B2E59] flex items-center justify-center font-bold">
              <Heart className="w-6 h-6 text-amber-500" />
            </div>
            <h3 className="font-serif font-bold text-xl text-[#0B2E59]">
              {language === 'en' ? 'Professional Ethics' : 'Etika & Nilai Utama'}
            </h3>
            <ul className="text-xs text-slate-600 leading-relaxed space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{language === 'en' ? 'Independency & Neutrality' : 'Independensi & Netralitas'}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{language === 'en' ? 'Absolute Confidentiality' : 'Kerahasiaan Jabatan Notaris'}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{language === 'en' ? 'Accuracy & Due Diligence' : 'Ketelitian Sempurna'}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Education & Organizations */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 space-y-8">
          <h3 className="font-serif font-bold text-2xl text-[#0B2E59]">
            {language === 'en' ? 'Education & Memberships' : 'Latar Belakang Pendidikan & Keanggotaan'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="font-serif font-bold text-sm text-amber-600 uppercase tracking-wider flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                {language === 'en' ? 'Education History' : 'Riwayat Pendidikan Academic'}
              </h4>
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="font-bold text-[#0B2E59]">Doktor Ilmu Hukum (S3)</p>
                  <p className="text-slate-500">Universitas Indonesia (UI)</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="font-bold text-[#0B2E59]">Magister Kenotariatan / M.Kn. (S2)</p>
                  <p className="text-slate-500">Universitas Indonesia (UI)</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="font-bold text-[#0B2E59]">Sarjana Hukum / S.H. (S1)</p>
                  <p className="text-slate-500">Universitas Indonesia (UI)</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-serif font-bold text-sm text-amber-600 uppercase tracking-wider flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                {language === 'en' ? 'Professional Organization Membership' : 'Keanggotaan Organisasi Resmi'}
              </h4>
              <div className="space-y-3 text-xs">
                {siteConfig.memberships.map((m, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2.5 font-bold text-[#0B2E59]">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
