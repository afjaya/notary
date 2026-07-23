import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../hooks/useLanguage';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const PrivacyPolicy: React.FC = () => {
  const { language } = useLanguage();

  return (
    <>
      <SEO title="Privacy Policy" />

      <div className="bg-[#071C38] text-white py-12 border-b border-amber-500/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-white mt-3">
            Kebijakan Kerahasiaan & Privasi
          </h1>
          <p className="text-xs text-slate-300 mt-2">
            Kebijakan Perlindungan Data & Kerahasiaan Jabatan Notaris & PPAT
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-6">
          <h2 className="font-serif font-bold text-xl text-[#0B2E59]">1. Kerahasiaan Jabatan Notaris</h2>
          <p>
            Berdasarkan Undang-Undang No. 30 Tahun 2004 tentang Jabatan Notaris jo. UU No. 2 Tahun 2014, Notaris wajib merahasiakan segala sesuatu mengenai akta yang dibuatnya dan segala keterangan yang diperoleh guna pembuatan akta sesuai dengan sumpah/janji jabatan.
          </p>

          <h2 className="font-serif font-bold text-xl text-[#0B2E59]">2. Pengumpulan Informasi Klien</h2>
          <p>
            Kami mengumpulkan data pribadi berupa nama lengkap, nomor KTP/Paspor, NPWP, nomor telepon, email, serta berkas pendukung semata-mata untuk verifikasi legalitas, pembuatan Minuta Akta, serta pendaftaran ke sistem Kemenkumham RI dan BPN RI.
          </p>

          <h2 className="font-serif font-bold text-xl text-[#0B2E59]">3. Keamanan Data</h2>
          <p>
            Seluruh data elektronik dan fisik disimpan dalam arsip khusus dengan standar keamanan tertinggi. Kami tidak menjual atau membagikan data Anda kepada pihak ketiga mana pun di luar kewajiban pendaftaran ke instansi pemerintah RI yang berwenang.
          </p>
        </div>
      </div>
    </>
  );
};
