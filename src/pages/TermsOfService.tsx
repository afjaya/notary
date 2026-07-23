import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const TermsOfService: React.FC = () => {
  const { language } = useLanguage();

  return (
    <>
      <SEO title="Terms of Service" />

      <div className="bg-[#071C38] text-white py-12 border-b border-amber-500/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Terms of Service' }]} />
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-white mt-3">
            Syarat & Ketentuan Ketentuan Hukum
          </h1>
          <p className="text-xs text-slate-300 mt-2">
            Ketentuan Penggunaan Layanan Website & Konsultasi Notaris & PPAT
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-6">
          <h2 className="font-serif font-bold text-xl text-[#0B2E59]">1. Ketentuan Umum</h2>
          <p>
            Informasi yang disediakan di website ini bertujuan sebagai sarana informasi awal dan literasi hukum. Penetapan akta otentik serta hubungan hukum Notaris dan Klien secara resmi berlaku setelah penandatanganan Minuta Akta di hadapan Notaris.
          </p>

          <h2 className="font-serif font-bold text-xl text-[#0B2E59]">2. Keaslian Dokumen Klien</h2>
          <p>
            Klien bertanggung jawab penuh atas keabsahan, keaslian, dan kebenaran materiil seluruh dokumen identitas, sertifikat tanah, serta berkas yang diserahkan kepada Kantor Notaris & PPAT.
          </p>

          <h2 className="font-serif font-bold text-xl text-[#0B2E59]">3. Pajak Transaksi & PNBP</h2>
          <p>
            Seluruh biaya Penerimaan Negara Bukan Pajak (PNBP), Pajak Penghasilan (PPh), dan Pajak BPHTB dihitung berdasarkan peraturan perundang-undangan dan instansi pajak yang berlaku.
          </p>
        </div>
      </div>
    </>
  );
};
