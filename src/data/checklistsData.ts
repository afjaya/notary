import { ChecklistItem } from '../types';

export const checklistsData: ChecklistItem[] = [
  {
    id: 'c1',
    slug: 'pt-establishment-checklist',
    title: {
      id: 'Persyaratan Pendirian PT (Perseroan Terbatas)',
      en: 'PT Establishment Document Requirements'
    },
    category: 'Corporate Legal',
    description: {
      id: 'Daftar dokumen wajib untuk pembuatan Akta Pendirian PT, SK Menkumham, NPWP Badan, dan NIB OSS RBA.',
      en: 'Required checklist for PT Deed of Incorporation, Ministry Approval, Corporate Tax ID, and OSS License.'
    },
    documents: [
      {
        name: { id: 'KTP Asli / Scan Seluruh Pendiri, Direksi, & Komisaris', en: 'Clear ID Card (KTP) scan of Founders, Directors, & Commissioners' },
        isRequired: true,
        note: { id: 'Wajib masih berlaku / KTP Elektronik', en: 'Must be valid e-KTP' }
      },
      {
        name: { id: 'NPWP Pribadi Seluruh Pendiri & Pengurus', en: 'Personal Tax ID (NPWP) of all Founders & Officers' },
        isRequired: true,
        note: { id: 'Status NPWP harus Valid / Lapor SPT', en: 'Tax status must be active' }
      },
      {
        name: { id: 'Pilihan 3 Nama PT (Min. 3 Kata Bahasa Indonesia)', en: 'Three Proposed PT Names (Min. 3 Indonesian words)' },
        isRequired: true,
        note: { id: 'Contoh: PT Wijaya Karya Mandiri', en: 'Example: PT Wijaya Karya Mandiri' }
      },
      {
        name: { id: 'Bukti Alamat Domisili Kantor / Perjanjian Sewa', en: 'Office Domicile Proof / Lease Agreement' },
        isRequired: true,
        note: { id: 'Ruko / Gedung / Virtual Office berizin', en: 'Commercial building or licensed Virtual Office' }
      },
      {
        name: { id: 'Nomor HP & Email Resmi Perusahaan', en: 'Official Company Phone & Email Address' },
        isRequired: true,
        note: { id: 'Digunakan untuk pendaftaran akun OSS RBA', en: 'Required for OSS RBA registration' }
      },
      {
        name: { id: 'PBB & Bukti Lunas PBB Kantor (jika sewa)', en: 'Property Tax (PBB) Receipt of Office' },
        isRequired: false,
        note: { id: 'Diperlukan jika lokasi kantor fisik milik pribadi/sewa', en: 'Required for physical premises' }
      }
    ],
    estimatedProcessingTime: {
      id: '3 - 5 Hari Kerja',
      en: '3 - 5 Working Days'
    },
    importantNotes: {
      id: [
        'Sesuai ketentuan UU Cipta Kerja, nama PT lokal wajib terdiri dari minimal 3 kata.',
        'Seluruh pengurus wajib tidak memiliki tunggakan pajak pribadi.',
        'Virtual Office diperbolehkan untuk domisili usaha di DKI Jakarta.'
      ],
      en: [
        'Under Job Creation Law, local PT names must consist of at least 3 words.',
        'All board members must have clear personal tax compliance.',
        'Virtual Office is permitted in DKI Jakarta for non-zonation restricted businesses.'
      ]
    }
  },
  {
    id: 'c2',
    slug: 'cv-establishment-checklist',
    title: {
      id: 'Persyaratan Pendirian CV (Commanditaire Vennootschap)',
      en: 'CV Establishment Requirements'
    },
    category: 'Corporate Legal',
    description: {
      id: 'Dokumen kelengkapan pendirian CV dengan pendaftaran Sistem Informasi Badan Usaha (SABU) Kemenkumham.',
      en: 'Document checklist for CV incorporation registered in the Ministry SABU system.'
    },
    documents: [
      {
        name: { id: 'KTP & NPWP Sekutu Aktif (Pesero Pengurus) & Sekutu Pasif (Pesero Komanditer)', en: 'IDs & Tax Cards of Active & Passive Partners' },
        isRequired: true
      },
      {
        name: { id: 'Opsi Nama CV', en: 'Proposed CV Name Options' },
        isRequired: true
      },
      {
        name: { id: 'Alamat Domisili CV & Email Usaha', en: 'Business Domicile Address & Email' },
        isRequired: true
      }
    ],
    estimatedProcessingTime: {
      id: '2 - 3 Hari Kerja',
      en: '2 - 3 Working Days'
    },
    importantNotes: {
      id: [
        'CV membutuhkan minimal 2 orang (1 Sekutu Aktif & 1 Sekutu Pasif).',
        'Sekutu Aktif bertanggung jawab hingga harta pribadi.'
      ],
      en: [
        'CV requires a minimum of 2 partners (1 Active & 1 Passive).',
        'Active partner carries unlimited personal liability.'
      ]
    }
  },
  {
    id: 'c3',
    slug: 'foundation-checklist',
    title: {
      id: 'Persyaratan Pendirian Yayasan',
      en: 'Foundation (Yayasan) Requirements'
    },
    category: 'Non-Profit & Social',
    description: {
      id: 'Berkas pendirian Yayasan sosial, keagamaan, atau pendidikan berbadan hukum.',
      en: 'Requirements for establishing social, educational, or religious Foundations.'
    },
    documents: [
      {
        name: { id: 'KTP & NPWP Pembina, Pengurus, & Pengawas', en: 'IDs & Tax Cards of Trustees, Executives, & Supervisors' },
        isRequired: true
      },
      {
        name: { id: 'Surat Pernyataan Pemisahan Harta Kekayaan Awal (Min. Rp 10 Juta)', en: 'Initial Asset Separation Declaration (Min. IDR 10m)' },
        isRequired: true
      },
      {
        name: { id: 'Draf Maksud & Tujuan Kegiatan Yayasan', en: 'Statement of Purpose & Educational/Social Scope' },
        isRequired: true
      }
    ],
    estimatedProcessingTime: {
      id: '3 - 5 Hari Kerja',
      en: '3 - 5 Working Days'
    },
    importantNotes: {
      id: [
        'Pengurus (Ketua, Sekretaris, Bendahara) tidak boleh merangkap sebagai Pembina atau Pengawas.'
      ],
      en: [
        'Executives (Chair, Secretary, Treasurer) cannot concurrently serve as Trustees or Supervisors.'
      ]
    }
  },
  {
    id: 'c4',
    slug: 'land-sale-checklist',
    title: {
      id: 'Persyaratan Jual Beli Tanah & Rumah (AJB PPAT)',
      en: 'Land & House Purchase (AJB PPAT) Requirements'
    },
    category: 'Property & PPAT',
    description: {
      id: 'Berkas lengkap transaksi jual beli properti di hadapan Pejabat Pembuat Akta Tanah (PPAT).',
      en: 'Complete documents for property sale transaction before PPAT.'
    },
    documents: [
      {
        name: { id: 'Sertifikat Tanah Asli (SHM / SHGB / SHMSRS)', en: 'Original Land Title Certificate' },
        isRequired: true,
        note: { id: 'Wajib diserahkan ke PPAT untuk checking BPN', en: 'Must be submitted for BPN verification' }
      },
      {
        name: { id: 'KTP & NPWP Penjual (beserta Suami/Istri)', en: 'IDs & Tax Cards of Seller (+ Spouse)' },
        isRequired: true
      },
      {
        name: { id: 'KTP & NPWP Pembeli (beserta Suami/Istri)', en: 'IDs & Tax Cards of Buyer (+ Spouse)' },
        isRequired: true
      },
      {
        name: { id: 'Surat Nikah / Akta Perkawinan Penjual & Pembeli', en: 'Marriage Certificate of Seller & Buyer' },
        isRequired: true
      },
      {
        name: { id: 'Kartu Keluarga (KK) Penjual & Pembeli', en: 'Family Cards (KK) of Seller & Buyer' },
        isRequired: true
      },
      {
        name: { id: 'SPPT PBB & STTS Lunas PBB 5 Tahun Terakhir', en: 'SPPT & Proof of PBB Payment 5 Years' },
        isRequired: true
      },
      {
        name: { id: 'Bukti Pembayaran PPh Penjual & BPHTB Pembeli', en: 'Tax Receipts (PPh Seller & BPHTB Buyer)' },
        isRequired: true,
        note: { id: 'Divolidasi oleh instansi pajak terkait', en: 'Validated by Tax Bureau' }
      }
    ],
    estimatedProcessingTime: {
      id: '7 - 14 Hari Kerja',
      en: '7 - 14 Working Days'
    },
    importantNotes: {
      id: [
        'Penjual yang telah menikah wajib mendapat persetujuan tertulis dari suami/istri.',
        'Sertifikat akan divalidasi keasliannya di Kantor Pertanahan (BPN) sebelum TTD AJB.'
      ],
      en: [
        'Married sellers must have written spousal consent.',
        'Certificate authenticity is verified at BPN prior to AJB signing.'
      ]
    }
  },
  {
    id: 'c5',
    slug: 'inheritance-checklist',
    title: {
      id: 'Persyaratan Keterangan Ahli Waris & Waris Tanah',
      en: 'Inheritance & Heirship Document Checklist'
    },
    category: 'Family & Estate',
    description: {
      id: 'Kelengkapan berkas penetapan ahli waris dan balik nama sertifikat tanah warisan.',
      en: 'Requirements for heirship determination and inherited title registration.'
    },
    documents: [
      {
        name: { id: 'Surat Kematian Almarhum/Almarhumah dari Kelurahan', en: 'Death Certificate from Registry' },
        isRequired: true
      },
      {
        name: { id: 'Surat Nikah Almarhum/Almarhumah', en: 'Marriage Certificate of Deceased' },
        isRequired: true
      },
      {
        name: { id: 'Kartu Keluarga (KK) Almarhum & Seluruh Ahli Waris', en: 'Family Cards (KK) of Deceased & Heirs' },
        isRequired: true
      },
      {
        name: { id: 'KTP Seluruh Ahli Waris', en: 'ID Cards of All Heirs' },
        isRequired: true
      },
      {
        name: { id: 'Sertifikat Tanah / Dokumen Waris Asli', en: 'Original Land Title Certificate' },
        isRequired: true
      }
    ],
    estimatedProcessingTime: {
      id: '5 - 10 Hari Kerja',
      en: '5 - 10 Working Days'
    },
    importantNotes: {
      id: [
        'Seluruh ahli waris yang berhak wajib menyetujui pembagian harta waris.',
        'Pemeriksaan Pusat Daftar Wasiat Kemenkumham akan dilakukan oleh Notaris.'
      ],
      en: [
        'All legal heirs must consent to estate distribution.',
        'Central Will Registry check will be conducted by the Notary.'
      ]
    }
  },
  {
    id: 'c6',
    slug: 'grant-checklist',
    title: {
      id: 'Persyaratan Akta Hibah (Tanah & Rumah)',
      en: 'Grant Deed (Hibah) Requirements'
    },
    category: 'Property & Family',
    description: {
      id: 'Dokumen hibah properti antar keluarga sedarah.',
      en: 'Property gift documents between linear family members.'
    },
    documents: [
      {
        name: { id: 'Sertifikat Asli Properti', en: 'Original Property Certificate' },
        isRequired: true
      },
      {
        name: { id: 'KTP, KK, NPWP Pemberi Hibah & Penerima Hibah', en: 'IDs, KK, & Tax Cards of Donor and Recipient' },
        isRequired: true
      },
      {
        name: { id: 'Dokumen Hubungan Keluarga (Akta Kelahiran)', en: 'Proof of Family Relation (Birth Certificate)' },
        isRequired: true
      }
    ],
    estimatedProcessingTime: {
      id: '7 - 10 Hari Kerja',
      en: '7 - 10 Working Days'
    },
    importantNotes: {
      id: [
        'Hibah dalam garis lurus sedarah (Orang tua ke Anak) berhak atas keringanan pajak.'
      ],
      en: [
        'Linear bloodline grants (Parent to Child) qualify for preferential tax rates.'
      ]
    }
  },
  {
    id: 'c7',
    slug: 'mortgage-checklist',
    title: {
      id: 'Persyaratan APHT & Hak Tanggungan Bank',
      en: 'Mortgage Deed (APHT) Requirements'
    },
    category: 'Property & Banking',
    description: {
      id: 'Persyaratan pemasangan jaminan sertifikat tanah untuk kredit bank.',
      en: 'Property collateral pledging for bank loan facility.'
    },
    documents: [
      {
        name: { id: 'Sertifikat Tanah Asli Jaminan', en: 'Original Collateral Certificate' },
        isRequired: true
      },
      {
        name: { id: 'Surat Penawaran Kredit (PK) dari Bank / Kreditor', en: 'Bank Facility / Offer Letter' },
        isRequired: true
      },
      {
        name: { id: 'KTP & NPWP Debitur & Pasangan', en: 'ID Cards & Tax IDs of Debtor & Spouse' },
        isRequired: true
      }
    ],
    estimatedProcessingTime: {
      id: '3 - 5 Hari Kerja',
      en: '3 - 5 Working Days'
    },
    importantNotes: {
      id: [
        'Pendaftaran Hak Tanggungan diproses secara elektronik di BPN (HT-el).'
      ],
      en: [
        'Mortgage registration is processed digitally via BPN HT-el portal.'
      ]
    }
  },
  {
    id: 'c8',
    slug: 'lease-checklist',
    title: {
      id: 'Persyaratan Akta Sewa Menyewa Properti',
      en: 'Property Lease Agreement Checklist'
    },
    category: 'Commercial Contracts',
    description: {
      id: 'Berkas penyusunan perjanjian sewa menyewa ruko, rumah, atau gedung.',
      en: 'Requirements for commercial property and house tenancy agreement.'
    },
    documents: [
      {
        name: { id: 'Fotokopi Sertifikat Tanah / Bukti Kepemilikan', en: 'Copy of Title Certificate' },
        isRequired: true
      },
      {
        name: { id: 'KTP & NPWP Pemilik & Penyewa', en: 'IDs & Tax Cards of Lessor & Lessee' },
        isRequired: true
      },
      {
        name: { id: 'Draft Kesepakatan Harga Sewa & Jangka Waktu', en: 'Agreed Rent Price & Duration Terms' },
        isRequired: true
      }
    ],
    estimatedProcessingTime: {
      id: '1 - 2 Hari Kerja',
      en: '1 - 2 Working Days'
    },
    importantNotes: {
      id: [
        'Akta Notaris memberikan perlindungan eksekutorial jika terjadi wanprestasi sewa.'
      ],
      en: [
        'Notarial Deed provides strong legal remedies in case of rent default.'
      ]
    }
  }
];
