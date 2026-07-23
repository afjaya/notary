import { FAQItem } from '../types';

export const faqData: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'company',
    categoryLabel: { id: 'Pendirian & Hukum PT', en: 'Company & Corporate' },
    question: {
      id: 'Berapa lama proses pendirian PT di Kantor Notaris sampai SK Menkumham terbit?',
      en: 'How long does local PT incorporation take until SK Menkumham issuance?'
    },
    answer: {
      id: 'Proses pendirian PT lokal membutuhkan waktu sekitar 3-5 hari kerja sejak dokumen identitas seluruh pendiri lengkap dan nama PT disetujui pada sistem AHU Kemenkumham.',
      en: 'Local PT incorporation takes approximately 3-5 working days once all founder identification documents are verified and name approval is granted by Ministry system.'
    }
  },
  {
    id: 'faq-2',
    category: 'company',
    categoryLabel: { id: 'Pendirian & Hukum PT', en: 'Company & Corporate' },
    question: {
      id: 'Apakah wirausaha pemula dapat mendirikan PT Perorangan?',
      en: 'Can a single founder register a PT Perorangan (Individual Company)?'
    },
    answer: {
      id: 'Ya, UMK (Usaha Mikro dan Kecil) yang memenuhi kriteria dapat mendirikan PT Perorangan dengan 1 orang pendiri yang bertindak sebagai Direktur sekaligus Pemegang Saham.',
      en: 'Yes, qualifying Micro and Small Enterprises (UMK) can establish an Individual PT (PT Perorangan) with 1 founder serving as both Director and Shareholder.'
    }
  },
  {
    id: 'faq-3',
    category: 'property',
    categoryLabel: { id: 'Transaksi Properti & AJB', en: 'Property & AJB' },
    question: {
      id: 'Mengapa pengecekan sertifikat di BPN wajib dilakukan sebelum penandatanganan AJB?',
      en: 'Why is official BPN title checking mandatory prior to AJB execution?'
    },
    answer: {
      id: 'Pengecekan BPN memastikan sertifikat asli, tidak sedang berada dalam sengketa pengadilan, tidak terbeban Hak Tanggungan aktif, dan tidak dalam status blokir perkara.',
      en: 'BPN verification confirms title authenticity, absence of active mortgages, court disputes, or administrative encumbrance blocks.'
    }
  },
  {
    id: 'faq-4',
    category: 'property',
    categoryLabel: { id: 'Transaksi Properti & AJB', en: 'Property & AJB' },
    question: {
      id: 'Bagaimana cara perhitungan pajak PPh dan BPHTB transaksi jual beli tanah?',
      en: 'How are Seller (PPh) and Buyer (BPHTB) taxes calculated?'
    },
    answer: {
      id: 'PPh Penjual = 2.5% x Nilai Transaksi / NJOP. BPHTB Pembeli = 5% x (Nilai Transaksi - NOPTKP Nilai Perolehan Objek Pajak Tidak Kena Pajak daerah setempat).',
      en: 'Seller PPh = 2.5% x Transaction/NJOP value. Buyer BPHTB = 5% x (Transaction Value - Local Tax-Free NOPTKP Threshold).'
    }
  },
  {
    id: 'faq-5',
    category: 'inheritance',
    categoryLabel: { id: 'Ahli Waris & Hibah', en: 'Inheritance & Grant' },
    question: {
      id: 'Siapa saja yang berwenang menerbitkan Surat Keterangan Ahli Waris (SKAW)?',
      en: 'Who is legally authorized to issue Heirship Certificates (SKAW)?'
    },
    answer: {
      id: 'Untuk WNI Keturunan / Tionghoa / Eropa / Timur Foreign dibuat oleh Notaris. Untuk WNI Pribumi / Bumiputera dibuat oleh Para Ahli Waris disaksikan Lurah & Camat.',
      en: 'Under Indonesian civil customary rules, Notaries draft Heirship Deeds for foreign descendant citizens, while village heads (Lurah & Camat) endorse local native customary heirs.'
    }
  },
  {
    id: 'faq-6',
    category: 'legalization',
    categoryLabel: { id: 'Legalisasi & Waarmerking', en: 'Legalization & Waarmerking' },
    question: {
      id: 'Apa perbedaan Legalisasi, Waarmerking, dan Legal Fotokopi Notaris?',
      en: 'What is the distinction between Legalization, Waarmerking, and Certified Copy?'
    },
    answer: {
      id: 'Legalisasi: TTD dilakukan di hadapan Notaris. Waarmerking: Dokumen pra-TTD didaftarkan ke buku Notaris. Copy Conform: Notaris memverifikasi kesesuaian fotokopi dengan dokumen asli.',
      en: 'Legalization: Signing witnessed live by Notary. Waarmerking: Pre-signed document logged into Notary register. Copy Conform: Notary certifies photocopy matches original.'
    }
  },
  {
    id: 'faq-7',
    category: 'general',
    categoryLabel: { id: 'Umum & Konsultasi', en: 'General & Consultation' },
    question: {
      id: 'Apakah Kantor Notaris menyediakan layanan konsultasi awal?',
      en: 'Does the Notary Office offer initial legal consultations?'
    },
    answer: {
      id: 'Ya. Kami memberikan konsultasi awal gratis melalui WhatsApp atau tatap muka langsung di kantor kami dengan perjanjian terlebih dahulu.',
      en: 'Yes. We provide complementary initial consultations via WhatsApp or direct in-person appointment at our office.'
    }
  }
];
