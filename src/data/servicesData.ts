import { ServiceItem } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: '1',
    slug: 'company-establishment',
    title: {
      id: 'Pendirian Badan Usaha (PT / CV / PT PMA)',
      en: 'Company Establishment (PT / CV / Foreign Investment PMA)'
    },
    category: 'corporate',
    icon: 'Building2',
    isFeatured: true,
    shortDesc: {
      id: 'Pembuatan Akta Pendirian Perseroan Terbatas (PT), CV, maupun PT PMA secara resmi hingga mendapatkan pengesahan SK Menkumham.',
      en: 'Official drafting of Deed of Incorporation for Limited Liability Companies (PT), CV, and PMA with Menkumham approval.'
    },
    overview: {
      id: 'Layanan pemesanan nama perseroan, penyusunan Anggaran Dasar dalam Akta Notaris, hingga proses integrasi ke Sistem AHU Online Kemenkumham RI dan NIB OSS RBA.',
      en: 'Comprehensive corporate formation services including company name reservation, Deed drafting, Ministry of Law approval, and OSS RBA Business Identification Number (NIB).'
    },
    benefits: {
      id: [
        'Perlindungan hukum maksimal untuk kekayaan pribadi pendiri',
        'Persyaratan lengkap legalitas usaha sesuai regulasi OSS RBA',
        'Kredibilitas tinggi dalam pengajuan tender dan perbankan',
        'Proses cepat dengan asistensi penuh tim Notaris profesional'
      ],
      en: [
        'Maximum legal protection separating personal and company assets',
        'Full compliance with OSS RBA risk-based business licensing',
        'High credibility for corporate tenders and bank facilities',
        'Swift execution with dedicated professional notary guidance'
      ]
    },
    requiredDocuments: {
      id: [
        'KTP & NPWP Pengurus (Direksi & Komisaris) serta para Pemegang Saham',
        'Pas Foto Direktur Utama (Format Digital)',
        'Bukti Alamat Kantor / Surat Keterangan Domisili Usaha / Perjanjian Sewa Kantor',
        'Draft Nama Perseroan (3 Pilihan Nama PT)',
        'Struktur Permodalan & Pembagian Persentase Saham'
      ],
      en: [
        'ID Cards (KTP/Passport) & Tax ID (NPWP) of Founders, Directors, and Commissioners',
        'Digital Photo of Managing Director',
        'Proof of Office Address / Lease Agreement / Virtual Office Certificate',
        'Three Proposed Company Names',
        'Capital Structure and Shareholding Breakdown'
      ]
    },
    processFlow: [
      {
        stepNumber: 1,
        title: { id: 'Pengecekan & Pemesanan Nama', en: 'Name Verification & Reservation' },
        description: { id: 'Pengecekan ketersediaan nama PT pada sistem AHU Online Kemenkumham.', en: 'Checking name availability on the Ministry system and securing reservation.' }
      },
      {
        stepNumber: 2,
        title: { id: 'Penandatanganan Akta Notaris', en: 'Signing of Notarial Deed' },
        description: { id: 'Para pendiri menandatangani Minuta Akta Pendirian di hadapan Notaris.', en: 'Founders execute the Deed of Incorporation before the Notary.' }
      },
      {
        stepNumber: 3,
        title: { id: 'Pengesahan Menkumham', en: 'Ministry Approval (SK Menkumham)' },
        description: { id: 'Pengajuan pengesahan status badan hukum ke Kemenkumham RI.', en: 'Filing for legal entity status confirmation from the Ministry.' }
      },
      {
        stepNumber: 4,
        title: { id: 'Penerbitan NIB & Izin Usaha', en: 'Issuance of NIB & Licensing' },
        description: { id: 'Integrasi NPWP Badan dan pendaftaran NIB via Portal OSS RBA.', en: 'Corporate tax registration and OSS RBA business license issuance.' }
      }
    ],
    estimatedTimeline: {
      id: '3 - 5 Hari Kerja (Setelah dokumen lengkap)',
      en: '3 - 5 Working Days (Upon complete document submission)'
    },
    faqs: [
      {
        question: { id: 'Berapa modal minimal untuk mendirikan PT di Indonesia?', en: 'What is the minimum capital required for a local PT?' },
        answer: { id: 'Berdasarkan UU Cipta Kerja, besaran modal disetor ditentukan oleh kesepakatan para pendiri yang dituangkan dalam Anggaran Dasar PT.', en: 'Under the Job Creation Law, paid-up capital requirement is determined by the mutual agreement of the founders recorded in the Articles of Association.' }
      },
      {
        question: { id: 'Apakah pendirian PT dapat dilakukan secara online?', en: 'Can company establishment be arranged remotely?' },
        answer: { id: 'Verifikasi identitas dan draf dapat diproses secara hybrid, namun penandatanganan minuta akta wajib dihadiri langsung atau melalui kuasa sah.', en: 'Identity checks and drafting can be handled remotely, but deed signing requires physical attendance or valid power of attorney.' }
      }
    ]
  },
  {
    id: '2',
    slug: 'company-amendment',
    title: {
      id: 'Perubahan Anggaran Dasar PT / CV',
      en: 'Company Amendment (Articles of Association Change)'
    },
    category: 'corporate',
    icon: 'FileEdit',
    shortDesc: {
      id: 'Pengurusan Akta Perubahan Direksi, Komisaris, Susunan Pemegang Saham, Maksud & Tujuan KBLI, serta Peningkatan Modal.',
      en: 'Legal amendments for changes in Board of Directors, Shareholding, Company Purpose (KBLI), and Capital Structure.'
    },
    overview: {
      id: 'Penyusunan Akta Risalah RUPS atau Akta Pernyataan Keputusan Rapat (PKR) untuk perubahan struktur internal maupun modal perseroan yang dilaporkan/diberitahukan ke Kemenkumham.',
      en: 'Drafting Minutes of GMS or Deed of Statement of Meeting Resolutions for changes in corporate structure, capital, or business scope with Ministry notification.'
    },
    benefits: {
      id: [
        'Legalitas pembaruan manajemen dan pemegang saham yang sah',
        'Kesesuaian Kode KBLI dengan kegiatan operasional terbaru',
        'Kepastian hukum transaksi pengalihan saham (Jual Beli / Hibah Saham)',
        'Update data otomatis pada portal OSS RBA dan Ditjen AHU'
      ],
      en: [
        'Official legal validity for updated management and shareholders',
        'Alignment of KBLI business classification codes with current operations',
        'Legal certainty for share transfers and capital injections',
        'Automatic data sync across OSS RBA and Ditjen AHU portals'
      ]
    },
    requiredDocuments: {
      id: [
        'Akta Pendirian PT & Seluruh Akta Perubahan Terakhir beserta SK Kemenkumham',
        'KTP & NPWP Seluruh Pengurus dan Pemegang Saham Baru & Lama',
        'Absensi RUPS / Surat Kuasa RUPS',
        'NPWP Perusahaan & NIB OSS'
      ],
      en: [
        'Deed of Incorporation & All Previous Amendment Deeds with Ministry Approvals',
        'ID & Tax Cards of Directors, Commissioners, and Shareholders (Incoming & Outgoing)',
        'GMS Attendance Sheet / Proxy Forms',
        'Corporate Tax ID (NPWP) & NIB'
      ]
    },
    processFlow: [
      {
        stepNumber: 1,
        title: { id: 'Penyelenggaraan RUPS', en: 'Holding of General Meeting (GMS)' },
        description: { id: 'Pelaksanaan RUPS atau pembuatan Keputusan Para Pemegang Saham Pengganti RUPS (Circular Resolution).', en: 'Convening GMS or executing a Circular Resolution signed by all shareholders.' }
      },
      {
        stepNumber: 2,
        title: { id: 'Pembuatan Akta Pernyataan Rapat', en: 'Notarial Deed Drafting' },
        description: { id: 'Notaris menyusun Akta Pernyataan Keputusan Rapat (PKR) sesuai hasil RUPS.', en: 'Notary drafts the Deed of Statement of Meeting Resolutions.' }
      },
      {
        stepNumber: 3,
        title: { id: 'Pemberitahuan / Persetujuan Kemenkumham', en: 'Ministry Notification / Approval' },
        description: { id: 'Pelaporan perubahan data ke Ditjen AHU Kemenkumham RI.', en: 'Filing changes with the Ministry of Law and Human Rights.' }
      }
    ],
    estimatedTimeline: {
      id: '2 - 4 Hari Kerja',
      en: '2 - 4 Working Days'
    },
    faqs: [
      {
        question: { id: 'Apakah perubahan Direksi wajib persetujuan Menkumham?', en: 'Does a change of Directors require Ministry approval?' },
        answer: { id: 'Perubahan direksi merupakan jenis perubahan data yang cukup *diberitahukan* ke Menkumham dan akan diterbitkan Surat Penerimaan Pemberitahuan.', en: 'Change of directors requires a official Notification Receipt (Surat Penerimaan Pemberitahuan) issued by the Ministry.' }
      }
    ]
  },
  {
    id: '3',
    slug: 'property-transfer',
    title: {
      id: 'Peralihan Hak Atas Tanah & Bangunan (PPAT)',
      en: 'Property Rights Transfer (PPAT)'
    },
    category: 'property',
    icon: 'Home',
    isFeatured: true,
    shortDesc: {
      id: 'Layanan PPAT resmi untuk balik nama sertifikat tanah/rumah karena Jual Beli, Hibah, Tukar Menukar, atau Pembagian Hak Bersama (APHB).',
      en: 'Official PPAT service for title deed transfer (Certifikat) due to Sale & Purchase, Grant, Exchange, or Joint Right Division (APHB).'
    },
    overview: {
      id: 'Proses pemeriksaan keabsahan sertifikat di Kantor Pertanahan (BPN), perhitungan & penyetoran Pajak PPH/BPHTB, pembuatan Akta PPAT, hingga balik nama sertifikat atas nama pemilik baru.',
      en: 'Comprehensive property title transfer including BPN title check, BPHTB & PPh tax calculation & payment verification, PPAT Deed execution, and BPN registration.'
    },
    benefits: {
      id: [
        'Jaminan sertifikat asli dan bebas sengketa / blokir BPN',
        'Perhitungan pajak (PPh & BPHTB) yang akurat dan transparan',
        'Penyelesaian balik nama langsung di Kantor Pertanahan (BPN)',
        'Pendampingan penuh oleh Pejabat Pembuat Akta Tanah (PPAT) berizin'
      ],
      en: [
        'Guaranteed authentic title deed, free from legal encumbrance or BPN block',
        'Accurate and transparent calculation of seller (PPh) and buyer (BPHTB) taxes',
        'Direct registration processing at the local Land Office (BPN)',
        'Full guidance by licensed Land Title Registrar (PPAT)'
      ]
    },
    requiredDocuments: {
      id: [
        'Sertifikat Tanah Asli (SHM / SHGB / SHMSRS)',
        'KTP & NPWP Penjual dan Pembeli (serta Suami/Istri)',
        'Surat Nikah / Kartu Keluarga Penjual & Pembeli',
        'SPPT PBB & Bukti Lunas PBB 5 Tahun Terakhir',
        'Surat Persetujuan Suami/Istri (jika harta bersama)'
      ],
      en: [
        'Original Land Title Certificate (SHM / SHGB / SHMSRS)',
        'ID Cards & Tax IDs of Seller and Buyer (and Spouses)',
        'Marriage Certificate & Family Card (KK) of both parties',
        'SPPT PBB Tax Receipts for the past 5 years',
        'Spousal Consent Document for joint matrimonial property'
      ]
    },
    processFlow: [
      {
        stepNumber: 1,
        title: { id: 'Pengecekan Sertifikat di BPN', en: 'BPN Certificate Verification' },
        description: { id: 'Validasi keaslian sertifikat dan kesesuaian data tanah di sistem BPN.', en: 'Validating certificate authenticity and land records at the Land Office.' }
      },
      {
        stepNumber: 2,
        title: { id: 'Validasi Pajak PPh & BPHTB', en: 'Tax Validation (PPh & BPHTB)' },
        description: { id: 'Perhitungan dan validasi SSP PPh ke KPP & SSB BPHTB ke Bapenda.', en: 'Tax filing and validation with Tax Office (KPP) and Regional Tax Bureau (Bapenda).' }
      },
      {
        stepNumber: 3,
        title: { id: 'Penandatanganan Akta PPAT', en: 'Signing of PPAT Deed' },
        description: { id: 'Para pihak menandatangani Akta di hadapan PPAT.', en: 'Seller and buyer execute the Deed before the PPAT.' }
      },
      {
        stepNumber: 4,
        title: { id: 'Proses Balik Nama BPN', en: 'BPN Title Transfer Registration' },
        description: { id: 'Pendaftaran balik nama sertifikat di Kantor Pertanahan setempat.', en: 'Submitting Deed and certificate for official title change at BPN.' }
      }
    ],
    estimatedTimeline: {
      id: '10 - 14 Hari Kerja',
      en: '10 - 14 Working Days'
    },
    faqs: [
      {
        question: { id: 'Siapa yang menanggung pajak PPh dan BPHTB?', en: 'Who pays PPh and BPHTB taxes?' },
        answer: { id: 'Sesuai regulasi, PPh (2.5%) ditanggung oleh Penjual, sedangkan BPHTB (5% setelah NOPTKP) ditanggung oleh Pembeli.', en: 'By law, Income Tax PPh (2.5%) is borne by the Seller, while Land Acquisition Tax BPHTB (5% post tax-free deduction) is borne by the Buyer.' }
      }
    ]
  },
  {
    id: '4',
    slug: 'sale-purchase-deed',
    title: {
      id: 'Akta Jual Beli Tanah & Bangunan (AJB)',
      en: 'Sale & Purchase Deed (AJB PPAT)'
    },
    category: 'property',
    icon: 'FileCheck',
    isFeatured: true,
    shortDesc: {
      id: 'Pembuatan Akta Jual Beli (AJB) oleh PPAT sebagai bukti sah peralihan hak atas tanah dan bangunan.',
      en: 'Official Sale & Purchase Deed (AJB) executed before PPAT as proof of valid property title conveyance.'
    },
    overview: {
      id: 'Akta Otentik PPAT yang membuktikan telah terjadinya perbuatan hukum jual beli tanah dan/atau bangunan yang memenuhi asas terang dan tunai.',
      en: 'Authentic Deed executed by PPAT evidencing the legal act of property purchase meeting the principles of openness and cash payment.'
    },
    benefits: {
      id: [
        'Bukti hukum paling kuat atas transaksi jual beli properti',
        'Syarat mutlak untuk proses balik nama sertifikat di BPN',
        'Melindungi pembeli dan penjual dari klaim sepihak di kemudian hari',
        'Dilakukan pemeriksaan awal legalitas tanah secara cermat'
      ],
      en: [
        'Strongest legal evidence of real estate purchase transactions',
        'Absolute prerequisite for registration of title change at BPN',
        'Protects both buyer and seller against future third-party claims',
        'Thorough preliminary legal due diligence on the property'
      ]
    },
    requiredDocuments: {
      id: [
        'Sertifikat Asli (SHM / SHGB)',
        'KTP, KK, & NPWP Penjual + Suami/Istri',
        'KTP, KK, & NPWP Pembeli + Suami/Istri',
        'Bukti Bayar PPh & BPHTB Valid',
        'Surat Persetujuan Pasangan Penjual'
      ],
      en: [
        'Original Certificate (SHM / SHGB)',
        'ID, KK, & Tax Cards of Seller + Spouse',
        'ID, KK, & Tax Cards of Buyer + Spouse',
        'Validated Tax Payment Receipts (PPh & BPHTB)',
        'Spousal Consent Letter from Seller'
      ]
    },
    processFlow: [
      {
        stepNumber: 1,
        title: { id: 'Checking & Validasi', en: 'Due Diligence & Tax Check' },
        description: { id: 'Checking BPN dan validasi pembayaran pajak.', en: 'Land office verification and tax payment clearance.' }
      },
      {
        stepNumber: 2,
        title: { id: 'Pembacaan Akta', en: 'Deed Reading' },
        description: { id: 'PPAT membacakan dan menjelaskan isi AJB kepada para pihak.', en: 'PPAT reads and clarifies terms of AJB to all parties.' }
      },
      {
        stepNumber: 3,
        title: { id: 'Penandatanganan', en: 'Execution' },
        description: { id: 'Penandatanganan AJB oleh Penjual, Pembeli, Saksi, dan PPAT.', en: 'Signing of AJB by Seller, Buyer, Witnesses, and PPAT.' }
      }
    ],
    estimatedTimeline: {
      id: '5 - 7 Hari Kerja',
      en: '5 - 7 Working Days'
    },
    faqs: [
      {
        question: { id: 'Apakah AJB dapat dibuat jika PBB belum lunas?', en: 'Can AJB be signed if PBB tax is outstanding?' },
        answer: { id: 'Tidak. Seluruh tunggakan PBB wajib dilunasi terlebih dahulu sebelum AJB ditandatangani.', en: 'No. All outstanding PBB property tax arrears must be cleared prior to AJB execution.' }
      }
    ]
  },
  {
    id: '5',
    slug: 'grant-deed',
    title: {
      id: 'Akta Hibah (Tanah, Bangunan, & Saham)',
      en: 'Grant Deed (Hibah Property & Shares)'
    },
    category: 'property',
    icon: 'Gift',
    shortDesc: {
      id: 'Pembuatan Akta Hibah tanah/rumah antar keluarga atau pihak ketiga serta penetapan kewajiban pajak hibah.',
      en: 'Drafting of Grant Deed (Hibah) for real estate or shares between family members or third parties.'
    },
    overview: {
      id: 'Pemberian tanah atau benda bergerak/tidak bergerak secara cuma-cuma tanpa penggantian nilai. Akta Hibah Tanah dibuat oleh PPAT, sedangkan Hibah Saham/Uang dibuat oleh Notaris.',
      en: 'Gratuitous conveyance of property rights. Land Grant Deeds are executed by PPAT, while Share or Asset Grants are executed by Notary.'
    },
    benefits: {
      id: [
        'Kepastian hukum pengalihan harta keluarga secara sah',
        'Fasilitas pengurangan / pembebasan pajak BPHTB Hibah Wasiat/Sedarah',
        'Mencegah perselisihan harta di masa mendatang',
        'Proses pendaftaran balik nama sertifikat hibah di BPN'
      ],
      en: [
        'Legal certainty for inter-family asset gifts and distribution',
        'Tax relief / discount eligibility for direct linear family grants',
        'Prevents potential inheritance disputes in the future',
        'Official registration of grant title transfer at the Land Office'
      ]
    },
    requiredDocuments: {
      id: [
        'Sertifikat Tanah Asli',
        'KTP, KK, NPWP Pemberi Hibah & Penerima Hibah',
        'Surat Nikah & Persetujuan Suami/Istri Pemberi Hibah',
        'Surat Pernyataan Penyerahan Hibah',
        'SPPT PBB Terakhir'
      ],
      en: [
        'Original Land Title Certificate',
        'ID, KK, & Tax Cards of Donor and Donee',
        'Marriage Certificate & Spousal Consent of Donor',
        'Signed Grant Intent Declaration',
        'Latest PBB Tax Payment Receipt'
      ]
    },
    processFlow: [
      {
        stepNumber: 1,
        title: { id: 'Pemeriksaan Silsilah Keluarga', en: 'Family Lineage Verification' },
        description: { id: 'Memastikan hubungan sedarah garis lurus untuk penentuan tarif pajak BPHTB.', en: 'Verifying direct bloodline relation for preferential tax rating.' }
      },
      {
        stepNumber: 2,
        title: { id: 'Pembuatan Akta Hibah PPAT', en: 'Grant Deed Signing' },
        description: { id: 'Penandatanganan Akta Hibah di hadapan PPAT.', en: 'Signing the Grant Deed before the PPAT.' }
      }
    ],
    estimatedTimeline: {
      id: '7 - 10 Hari Kerja',
      en: '7 - 10 Working Days'
    },
    faqs: [
      {
        question: { id: 'Apakah hibah kepada anak kandung dikenakan pajak?', en: 'Are grants to biological children taxed?' },
        answer: { id: 'Hibah kepada anak kandung mendapat tarif PPh 0% (dengan SKB) dan keringanan BPHTB sesuai Perda setempat.', en: 'Grants to biological children are eligible for 0% PPh (with Tax Exemption Certificate) and discounted BPHTB rates.' }
      }
    ]
  },
  {
    id: '6',
    slug: 'inheritance',
    title: {
      id: 'Surat Keterangan & Akta Ahli Waris',
      en: 'Inheritance Rights & Heirship Deed'
    },
    category: 'personal',
    icon: 'Users',
    isFeatured: true,
    shortDesc: {
      id: 'Penerbitan Surat Keterangan Ahli Waris (SKAW) dan Akta Pembagian Hak Bersama (APHB) untuk pengurusan harta peninggalan.',
      en: 'Issuance of Heirship Certificate (SKAW) and Deed of Partition of Inheritance (APHB) for estate settlement.'
    },
    overview: {
      id: 'Penetapan susunan ahli waris yang sah secara hukum serta pembuatan Akta Pembagian Waris untuk balik nama sertifikat, pencairan rekening bank, atau pengalihan saham almarhum.',
      en: 'Legal determination of lawful heirs and drafting of Partition Deeds for real estate title transfer, bank account liquidation, or share transfers.'
    },
    benefits: {
      id: [
        'Legitimasi sah seluruh ahli waris di mata perbankan, BPN, & Pengadilan',
        'Proses pendaftaran peralihan hak waris tanah di BPN',
        'Pembagian harta peninggalan yang adil dan disepakati bersama',
        'Penangan profesional dan bijaksana atas urusan keluarga'
      ],
      en: [
        'Full legal legitimacy for all heirs recognized by Banks, BPN, and Courts',
        'Seamless title registration transfer for inherited property',
        'Equitable and mutually agreed division of estate assets',
        'Sensitive and professional handling of family legacy matters'
      ]
    },
    requiredDocuments: {
      id: [
        'Surat Kematian Almarhum/Almarhumah dari Kelurahan / Rumah Sakit',
        'Surat Nikah Almarhum/Almarhumah',
        'Kartu Keluarga (KK) Almarhum & Seluruh Ahli Waris',
        'KTP Seluruh Ahli Waris',
        'Dokumen Harta Waris (Sertifikat / BPKB / Buku Tabungan)'
      ],
      en: [
        'Death Certificate from Civil Registry / Hospital',
        'Marriage Certificate of Deceased',
        'Family Card (KK) of Deceased & All Heirs',
        'ID Cards (KTP) of All Lawful Heirs',
        'Estate Asset Documents (Title Certificate / Bank Books / Share Certificates)'
      ]
    },
    processFlow: [
      {
        stepNumber: 1,
        title: { id: 'Pemeriksaan Wasiat di Pusat Daftar Wasiat Kemenkumham', en: 'Will Register Search' },
        description: { id: 'Pengecekan apakah almarhum pernah membuat Wasiat Notaris.', en: 'Searching the Central Will Registry to confirm existence of any registered Will.' }
      },
      {
        stepNumber: 2,
        title: { id: 'Pembuatan Akta Keterangan Hak Waris', en: 'Drafting Heirship Deed' },
        description: { id: 'Penyusunan Keterangan Ahli Waris beserta lampiran silsilah waris.', en: 'Compiling Heirship Certificate with verified family lineage chart.' }
      }
    ],
    estimatedTimeline: {
      id: '3 - 7 Hari Kerja',
      en: '3 - 7 Working Days'
    },
    faqs: [
      {
        question: { id: 'Bagaimana jika ada ahli waris yang berada di luar negeri?', en: 'What if an heir resides overseas?' },
        answer: { id: 'Ahli waris dapat membuat Surat Kuasa Waris yang dilegalisasi oleh KBRI/KJRI atau Apostille negara setempat.', en: 'The overseas heir may execute an Inheritance Power of Attorney legalized by the Indonesian Embassy (KBRI) or Apostille.' }
      }
    ]
  },
  {
    id: '7',
    slug: 'mortgage',
    title: {
      id: 'Akta Pemberian Hak Tanggungan (APHT)',
      en: 'Mortgage Deed (APHT & Mortgage Certificate)'
    },
    category: 'property',
    icon: 'Landmark',
    shortDesc: {
      id: 'Pembuatan APHT PPAT untuk pembebanan hak atas tanah sebagai jaminan utang bank atau kreditur.',
      en: 'Execution of APHT Deed by PPAT for registering bank mortgage liens over property collateral.'
    },
    overview: {
      id: 'Layanan PPAT dalam pembuatan Akta Pemberian Hak Tanggungan (APHT) serta pendaftaran Sertifikat Hak Tanggungan (SHT) secara elektronik (HT-el) di BPN.',
      en: 'Execution of Mortgage Deed (APHT) and electronic Mortgage Certificate (HT-el) registration at BPN for banking facilities.'
    },
    benefits: {
      id: [
        'Memberikan kepastian hukum kreditor (Bank / Lembaga Keuangan)',
        'Penerbitan Sertifikat Hak Tanggungan (SHT) berirah-irah "Demi Keadilan berdasarkan Ketuhanan YME"',
        'Proses pendaftaran cepat melalui sistem HT Electronic BPN',
        'Syarat utama pencairan kredit pemilikan rumah (KPR) & modal kerja'
      ],
      en: [
        'Provides executionary legal security for Banks and Financial Lenders',
        'Electronic Mortgage Certificate (SHT) with full court enforcement authority',
        'Rapid digital filing via BPN Electronic HT portal',
        'Essential requirement for mortgage loan (KPR) and commercial financing disbursement'
      ]
    },
    requiredDocuments: {
      id: [
        'Sertifikat Tanah Asli yang dijadikan jaminan',
        'KTP, KK, NPWP Debitur & Pemilik Jaminan + Pasangan',
        'Surat Persetujuan Pasangan Pemilik Jaminan',
        'Surat Penawaran Kredit (PK / OL) dari Bank',
        'Surat Kuasa Membebankan Hak Tanggungan (SKMHT) jika ada'
      ],
      en: [
        'Original Title Certificate pledged as collateral',
        'ID, KK, Tax Cards of Debtor & Guarantor + Spouses',
        'Spousal Consent Document',
        'Official Credit Offer Letter / Facility Agreement from Bank',
        'Power of Attorney to Grant Mortgage (SKMHT) if applicable'
      ]
    },
    processFlow: [
      {
        stepNumber: 1,
        title: { id: 'Checking Sertifikat di BPN', en: 'BPN Certificate Check' },
        description: { id: 'Memastikan tanah tidak dalam sengketa atau terbeban HT lain.', en: 'Verifying property title is clean and unencumbered.' }
      },
      {
        stepNumber: 2,
        title: { id: 'Penandatanganan APHT', en: 'Signing of APHT Deed' },
        description: { id: 'Penandatanganan oleh Debitur, Kreditur/Bank, dan PPAT.', en: 'Signing by Debtor, Bank Representative, and PPAT.' }
      },
      {
        stepNumber: 3,
        title: { id: 'Pendaftaran HT-el BPN', en: 'Electronic Mortgage Registration' },
        description: { id: 'Unggah berkas ke sistem HT Elektronik BPN untuk penerbitan SHT.', en: 'Uploading files to BPN e-Mortgage portal to issue SHT.' }
      }
    ],
    estimatedTimeline: {
      id: '3 - 5 Hari Kerja (Penerbitan SHT Elektronik)',
      en: '3 - 5 Working Days (Electronic SHT Issuance)'
    },
    faqs: [
      {
        question: { id: 'Berapa lama Sertifikat Hak Tanggungan diterbitkan?', en: 'How long does the Electronic Mortgage Certificate take?' },
        answer: { id: 'Melalui sistem HT-el BPN, SHT elektronik diterbitkan dalam waktu 7 hari setelah dokumen diverifikasi BPN.', en: 'Through BPN HT-el digital system, SHT is issued within 7 days post BPN document verification.' }
      }
    ]
  },
  {
    id: '8',
    slug: 'fiduciary',
    title: {
      id: 'Akta Jaminan Fidusia',
      en: 'Fiduciary Guarantee Deed'
    },
    category: 'corporate',
    icon: 'ShieldCheck',
    shortDesc: {
      id: 'Pembuatan Akta Jaminan Fidusia Notaris untuk benda bergerak (kendaraan, mesin, piutang, persediaan barang).',
      en: 'Execution of Fiduciary Guarantee Deeds for movable assets (vehicles, machinery, receivables, inventory).'
    },
    overview: {
      id: 'Pembebanan jaminan atas benda bergerak baik bertubuh maupun tidak bertubuh sebagai agunan utang yang terdaftar di Sertifikat Jaminan Fidusia Kemenkumham.',
      en: 'Notarial pledge of movable assets registered with the Ministry of Law Fiduciary Registry.'
    },
    benefits: {
      id: [
        'Penguasaan benda tetap pada debitur untuk operasional bisnis',
        'Kreditur memiliki hak mendahulu (droit de preference)',
        'Kekuatan eksekutorial eksekusi langsung jika debitur wanprestasi',
        'Pendaftaran online instan ke AHU Fiduciary Online'
      ],
      en: [
        'Debtor retains physical possession for ongoing business operations',
        'Lender gains preferred creditor priority (droit de preference)',
        'Immediate execution authority upon default',
        'Instant digital filing via Ministry Fiduciary Online'
      ]
    },
    requiredDocuments: {
      id: [
        'Identitas Pemberi & Penerima Fidusia (KTP/NPWP/Legalitas PT)',
        'Perjanjian Kredit / Utang Piutang Pokok',
        'Daftar Rincian Benda Jaminan (BPKB, Invoice Mesin, Stok Barang)',
        'Nilai Penjaminan & Nilai Objek Fidusia'
      ],
      en: [
        'Identity Documents of Fiduciary Grantor & Beneficiary',
        'Primary Credit Agreement / Loan Agreement',
        'Itemized Inventory / Vehicle Registration (BPKB) / Invoice List',
        'Pledged Value and Object Valuation Details'
      ]
    },
    processFlow: [
      {
        stepNumber: 1,
        title: { id: 'Pembuatan Akta Notaris', en: 'Notarial Deed Execution' },
        description: { id: 'Penandatanganan Akta Jaminan Fidusia.', en: 'Execution of Fiduciary Guarantee Deed.' }
      },
      {
        stepNumber: 2,
        title: { id: 'Pendaftaran Online Kemenkumham', en: 'Ministry Online Registration' },
        description: { id: 'Registrasi dan pendaftaran Sertifikat Fidusia.', en: 'Filing and issuance of Fiduciary Certificate.' }
      }
    ],
    estimatedTimeline: {
      id: '1 - 2 Hari Kerja',
      en: '1 - 2 Working Days'
    },
    faqs: [
      {
        question: { id: 'Apakah piutang perusahaan bisa dijadikan jaminan fidusia?', en: 'Can company receivables be pledged under Fiduciary?' },
        answer: { id: 'Ya, piutang usaha yang teridentifikasi jelas dapat diagunkan dalam Akta Jaminan Fidusia.', en: 'Yes, clearly identified accounts receivable can be validly pledged under Fiduciary Deed.' }
      }
    ]
  },
  {
    id: '9',
    slug: 'lease-agreement',
    title: {
      id: 'Akta Perjanjian Sewa Menyewa',
      en: 'Lease & Tenancy Agreement Deed'
    },
    category: 'property',
    icon: 'Key',
    shortDesc: {
      id: 'Pembuatan Akta Sewa Menyewa Rumah, Ruko, Gedung, atau Tanah dengan ketentuan hukum otentik.',
      en: 'Execution of authentic Lease Deeds for commercial properties, offices, residential homes, or land.'
    },
    overview: {
      id: 'Penyusunan Akta Sewa Menyewa Notaris yang mengatur masa sewa, nilai sewa, pemeliharaan bangunan, opsi perpanjangan, serta penyelesaian wanprestasi.',
      en: 'Drafting authentic Lease Deeds governing tenure, rental payments, property maintenance, option to renew, and default remedies.'
    },
    benefits: {
      id: [
        'Melindungi pemilik properti dari penyewa yang tidak bertanggung jawab',
        'Menjamin kepastian penyewa atas penggunaan objek sewa selama masa perjanjian',
        'Dapat dijadikan bukti otentik dalam gugatan hukum jika terjadi sengketa',
        'Mencantumkan klausul khusus penyerahan kembali properti'
      ],
      en: [
        'Protects property owners from defaulting or unauthorized tenant actions',
        'Guarantees tenant quiet enjoyment for the agreed tenure',
        'Acts as authentic conclusive evidence in legal enforcement',
        'Includes explicit property vacant possession surrender clauses'
      ]
    },
    requiredDocuments: {
      id: [
        'Sertifikat Tanah / Bukti Kepemilikan Pemilik Properti',
        'KTP & NPWP Pemilik Properti & Penyewa',
        'SPPT PBB Terakhir',
        'Draft Kesepakatan Harga & Jangka Waktu Sewa'
      ],
      en: [
        'Land Title Certificate / Proof of Ownership',
        'ID & Tax Cards of Lessor and Lessee',
        'Latest PBB Tax Payment Receipt',
        'Agreed Commercial Terms (Rent Amount, Term, Deposit)'
      ]
    },
    processFlow: [
      {
        stepNumber: 1,
        title: { id: 'Drafting & Review', en: 'Drafting & Review' },
        description: { id: 'Penyusunan draf akta sesuai kesepakatan spesifik para pihak.', en: 'Customized deed drafting incorporating party specifications.' }
      },
      {
        stepNumber: 2,
        title: { id: 'Penandatanganan', en: 'Execution' },
        description: { id: 'Penandatanganan di hadapan Notaris.', en: 'Official execution before Notary.' }
      }
    ],
    estimatedTimeline: {
      id: '1 - 2 Hari Kerja',
      en: '1 - 2 Working Days'
    },
    faqs: [
      {
        question: { id: 'Mengapa sewa ruko sebaiknya menggunakan Akta Notaris?', en: 'Why use a Notarial Deed for commercial property leases?' },
        answer: { id: 'Akta Notaris memberikan kekuatan pembuktian sempurna dan kepastian hukum yang sangat penting untuk investasi bisnis jangka panjang.', en: 'A Notarial Deed provides conclusive evidentiary power and legal certainty vital for business investment protection.' }
      }
    ]
  },
  {
    id: '10',
    slug: 'power-of-attorney',
    title: {
      id: 'Surat Kuasa Otentik & SKMHT',
      en: 'Power of Attorney & SKMHT'
    },
    category: 'deeds',
    icon: 'FileText',
    shortDesc: {
      id: 'Pembuatan Surat Kuasa Mengurus, Surat Kuasa Menjual, dan Surat Kuasa Membebankan Hak Tanggungan (SKMHT).',
      en: 'Execution of Authentic Power of Attorney to Manage, Power to Sell, and Power to Grant Mortgage (SKMHT).'
    },
    overview: {
      id: 'Pemberian wewenang otentik dari pemberi kuasa kepada penerima kuasa untuk melakukan tindakan hukum tertentu secara sah.',
      en: 'Formal authentic delegation of legal authority empowering the attorney-in-fact to execute specified legal actions.'
    },
    benefits: {
      id: [
        'Kepastian kewenangan hukum penerima kuasa',
        'Mencegah penyalahgunaan wewenang karena klausul yang dibatasi secara tegas',
        'Memenuhi standar legalitas instansi perbankan dan BPN',
        'Dapat dipergunakan untuk pihak yang berada di luar kota / negeri'
      ],
      en: [
        'Absolute legal certainty of attorney authority',
        'Prevents power abuse through strict purpose constraints',
        'Complies with bank and BPN regulatory requirements',
        'Enables legal action when principal is located elsewhere'
      ]
    },
    requiredDocuments: {
      id: [
        'KTP & NPWP Pemberi Kuasa dan Penerima Kuasa',
        'Dokumen Objek Hukum (Sertifikat / Saham / BPKB)',
        'Surat Persetujuan Pasangan (jika terkait pengalihan harta bersama)'
      ],
      en: [
        'ID & Tax Cards of Principal and Attorney',
        'Subject Matter Documents (Title Certificate / Shares / Vehicles)',
        'Spousal Consent Letter (if dealing with joint assets)'
      ]
    },
    processFlow: [
      {
        stepNumber: 1,
        title: { id: 'Penyusunan Draf Kuasa', en: 'Drafting Scope of Power' },
        description: { id: 'Merumuskan batasan kewenangan kuasa.', en: 'Defining precise scope and restrictions of authority.' }
      },
      {
        stepNumber: 2,
        title: { id: 'Penandatanganan Minuta', en: 'Execution' },
        description: { id: 'Pemberi kuasa menandatangan di hadapan Notaris.', en: 'Principal signs the Deed before Notary.' }
      }
    ],
    estimatedTimeline: {
      id: '1 Hari Kerja',
      en: '1 Working Day'
    },
    faqs: [
      {
        question: { id: 'Apakah Surat Kuasa Menjual dapat berlaku selamanya?', en: 'Does a Power of Attorney to Sell last indefinitely?' },
        answer: { id: 'Surat Kuasa Mutlak tidak diperbolehkan dalam hukum pertanahan Indonesia. Jangka waktu dan syarat pembatalan disesuaikan dengan regulasi BPN.', en: 'Irrevocable absolute power of attorney is prohibited under Indonesian land law. Duration is governed by BPN regulations.' }
      }
    ]
  },
  {
    id: '11',
    slug: 'marriage-agreement',
    title: {
      id: 'Perjanjian Perkawinan (Pre-Nup / Post-Nup)',
      en: 'Marriage Agreement (Pre-Nuptial & Post-Nuptial)'
    },
    category: 'personal',
    icon: 'HeartHandshake',
    shortDesc: {
      id: 'Pembuatan Perjanjian Pemisahan Harta sebelum nikah (Prenup) atau selama dalam ikatan perkawinan (Postnup) yang terdaftar.',
      en: 'Execution and official registration of Pre-Nuptial and Post-Nuptial Asset Separation Agreements.'
    },
    overview: {
      id: 'Perjanjian Notariil untuk memisahkan harta bawaan dan harta pencarian antara suami dan istri, serta pendaftarannya di KUA atau Dinas Kependudukan & Pencatatan Sipil (Disdukcapil).',
      en: 'Notarial agreement establishing separate property regimes for spouses, registered at Civil Registry (Disdukcapil) or KUA.'
    },
    benefits: {
      id: [
        'Melindungi harta masing-masing dari risiko utang/kebangkrutan bisnis pasangan',
        'Memudahkan WNI yang menikah dengan WNA (Campuran) untuk membeli tanah Hak Milik di Indonesia',
        'Kebebasan pengurusan aset tanpa memerlukan persetujuan pasangan',
        'Mencegah potensi konflik ekonomi dalam rumah tangga'
      ],
      en: [
        'Protects individual assets from spouse business bankruptcy or debts',
        'Enables Indonesian citizens in mixed marriages (foreign spouse) to own Freehold Land (Hak Milik)',
        'Independent asset management without requiring spousal consent',
        'Prevents economic dispute in family life'
      ]
    },
    requiredDocuments: {
      id: [
        'KTP, KK, & Paspor Calon Suami & Calon Istri',
        'Draf Rincian Pemisahan Harta Bawaan (jika ada)',
        'Akta Nikah / Buku Nikah (untuk Postnup)',
        'Pas Foto Berdampingan (untuk pelaporan Disdukcapil/KUA)'
      ],
      en: [
        'ID Cards, KK, & Passports of Both Parties',
        'Detailed List of Individual Assets (if applicable)',
        'Marriage Certificate (for Post-Nuptial Agreements)',
        'Joint Photo for Civil Registry filing'
      ]
    },
    processFlow: [
      {
        stepNumber: 1,
        title: { id: 'Konsultasi & Drafting', en: 'Consultation & Drafting' },
        description: { id: 'Diskusi mendalam mengenai susunan pasal pemisahan harta.', en: 'Detailed consultation regarding asset separation clauses.' }
      },
      {
        stepNumber: 2,
        title: { id: 'Penandatanganan Akta', en: 'Deed Signing' },
        description: { id: 'Penandatanganan Akta Perjanjian Perkawinan di hadapan Notaris.', en: 'Execution of Marriage Agreement Deed before Notary.' }
      },
      {
        stepNumber: 3,
        title: { id: 'Pendaftaran di Disdukcapil / KUA', en: 'Civil Registry Filing' },
        description: { id: 'Pencatatan resmi di KUA atau Disdukcapil agar mengikat pihak ketiga.', en: 'Official filing with Civil Registry / KUA to enforce against third parties.' }
      }
    ],
    estimatedTimeline: {
      id: '2 - 3 Hari Kerja',
      en: '2 - 3 Working Days'
    },
    faqs: [
      {
        question: { id: 'Apakah Post-Nup (Perjanjian Perkawinan setelah menikah) sah?', en: 'Is a Post-Nuptial Agreement legally valid in Indonesia?' },
        answer: { id: 'Berdasarkan Putusan Mahkamah Konstitusi No. 69/PUU-XIII/2015, perjanjian perkawinan dapat dibuat sebelum atau selama ikatan perkawinan berlangsung.', en: 'Under Constitutional Court Decision No. 69/PUU-XIII/2015, marriage agreements can be legally executed prior to or during marriage.' }
      }
    ]
  },
  {
    id: '12',
    slug: 'foundation',
    title: {
      id: 'Pendirian & Perubahan Yayasan',
      en: 'Foundation (Yayasan) Establishment & Change'
    },
    category: 'corporate',
    icon: 'School',
    shortDesc: {
      id: 'Pendirian Yayasan Sosial, Pendidikan, Keagamaan, atau Kemanusiaan dengan pengesahan Badan Hukum Kemenkumham.',
      en: 'Formation and structural amendment of Non-Profit Foundations (Social, Educational, Religious).'
    },
    overview: {
      id: 'Penyusunan Akta Pendirian Yayasan yang memuat kekayaan awal yang dipisahkan, Organ Yayasan (Pembina, Pengurus, Pengawas), serta pendaftaran ke Ditjen AHU Kemenkumham RI.',
      en: 'Drafting Foundation Deed detailing initial separated assets, Governing Bodies (Trustees, Executives, Supervisors), and Ministry incorporation.'
    },
    benefits: {
      id: [
        'Status Badan Hukum resmi untuk penyelenggaraan sekolah, kampus, atau panti',
        'Kejelasan pemisahan harta pendiri dengan kekayaan yayasan',
        'Kemudahan penerimaan hibah, donasi, dan kerjasama instansi pemerintah/swasta',
        'Penyusunan anggaran dasar yang sesuai UU Yayasan'
      ],
      en: [
        'Official legal entity status for schools, universities, or social centers',
        'Clear separation of founder personal assets from foundation funds',
        'Eligibility for grants, donations, and government/corporate partnerships',
        'Compliance with national Foundation Law regulations'
      ]
    },
    requiredDocuments: {
      id: [
        'KTP & NPWP Pembina, Pengurus (Ketua, Sekretaris, Bendahara), & Pengawas',
        'Surat Pernyataan Pemisahan Kekayaan Awal Yayasan (min. Rp 10 Juta)',
        '3 Pilihan Nama Yayasan',
        'Surat Keterangan Domisili Organisasi'
      ],
      en: [
        'ID & Tax Cards of Trustees, Executive Board (Chair, Secretary, Treasurer), and Supervisors',
        'Initial Asset Separation Statement (Min. IDR 10 Million)',
        'Three Proposed Foundation Names',
        'Domicile Certificate of Organization'
      ]
    },
    processFlow: [
      {
        stepNumber: 1,
        title: { id: 'Pemesanan Nama Yayasan', en: 'Name Approval' },
        description: { id: 'Reservasi nama yayasan pada portal Ditjen AHU.', en: 'Reserving foundation name on AHU portal.' }
      },
      {
        stepNumber: 2,
        title: { id: 'Penandatanganan Akta', en: 'Deed Signing' },
        description: { id: 'Penandatanganan Akta Pendirian oleh Pembina & Pengurus.', en: 'Founding Trustees sign the Deed.' }
      },
      {
        stepNumber: 3,
        title: { id: 'Penerbitan SK Menkumham', en: 'Ministry Approval' },
        description: { id: 'Penerbitan Keputusan Kemenkumham tentang Pengesahan Badan Hukum Yayasan.', en: 'Issuance of Ministry Decree confirming legal entity status.' }
      }
    ],
    estimatedTimeline: {
      id: '3 - 5 Hari Kerja',
      en: '3 - 5 Working Days'
    },
    faqs: [
      {
        question: { id: 'Apakah Pembina Yayasan boleh menerima gaji?', en: 'Can Trustees receive a salary from the Foundation?' },
        answer: { id: 'Sesuai UU Yayasan, Pembina, Pengurus, dan Pengawas dilarang menerima gaji atau honorarium langsung dari kekayaan yayasan, kecuali pengurus yang bekerja secara penuh.', en: 'Under Foundation Law, Trustees and Supervisors are prohibited from receiving direct salary, except full-time executive officers subject to strict conditions.' }
      }
    ]
  },
  {
    id: '13',
    slug: 'association',
    title: {
      id: 'Pendirian Perkumpulan / Ormas / NPO',
      en: 'Association / Non-Profit Organization (NPO)'
    },
    category: 'corporate',
    icon: 'Network',
    shortDesc: {
      id: 'Pembuatan Akta Pendirian Perkumpulan Profesi, Komunitas, Organisasi Kemasyarakatan (Ormas), dan Asosiasi.',
      en: 'Establishment of Professional Associations, Community Coalitions, and Non-Profit Organizations.'
    },
    overview: {
      id: 'Pendirian organisasi berbasis keanggotaan dengan status Badan Hukum Kemenkumham RI.',
      en: 'Incorporation of membership-based non-profit organizations with official Ministry legal status.'
    },
    benefits: {
      id: [
        'Badan Hukum Perkumpulan yang diakui secara nasional',
        'Kemudahan pembukaan rekening bank organisasi',
        'Perlindungan hukum bagi para pengurus dan anggota'
      ],
      en: [
        'Nationally recognized legal entity status for associations',
        'Seamless opening of organizational bank accounts',
        'Legal protection for board members and associates'
      ]
    },
    requiredDocuments: {
      id: [
        'KTP & NPWP Pendiri dan Pengurus',
        'Draf Anggaran Dasar & Anggaran Rumah Tangga (AD/ART)',
        'Berita Acara Rapat Pembentukan Perkumpulan'
      ],
      en: [
        'ID & Tax Cards of Founders and Board Members',
        'Draft Constitution and By-Laws (AD/ART)',
        'Minutes of Organizational Formation Meeting'
      ]
    },
    processFlow: [
      {
        stepNumber: 1,
        title: { id: 'Drafting AD/ART', en: 'By-Laws Drafting' },
        description: { id: 'Penyusunan anggaran dasar asosiasi.', en: 'Drafting constitutional articles.' }
      },
      {
        stepNumber: 2,
        title: { id: 'Pendaftaran Menkumham', en: 'Ministry Registration' },
        description: { id: 'Pengesahan Perkumpulan Berbadan Hukum.', en: 'Issuance of Association Decree.' }
      }
    ],
    estimatedTimeline: {
      id: '3 - 5 Hari Kerja',
      en: '3 - 5 Working Days'
    },
    faqs: [
      {
        question: { id: 'Apa perbedaan Perkumpulan dengan Yayasan?', en: 'What is the difference between an Association and a Foundation?' },
        answer: { id: 'Perkumpulan berbasis keanggotaan (members), sedangkan Yayasan berbasis pemisahan kekayaan untuk tujuan sosial/pendidikan.', en: 'An Association is membership-driven, whereas a Foundation is an asset-dedicated entity for social/educational goals.' }
      }
    ]
  },
  {
    id: '14',
    slug: 'legalization',
    title: {
      id: 'Legalisasi Dokumen & Tanda Tangan',
      en: 'Document & Signature Legalization'
    },
    category: 'deeds',
    icon: 'Stamp',
    isFeatured: true,
    shortDesc: {
      id: 'Pengesahan tanda tangan dan kepastian tanggal pembuatan dokumen di hadapan Notaris (Legalisasi).',
      en: 'Official authentication of signatures and execution date before the Notary (Legalization).'
    },
    overview: {
      id: 'Proses di mana Notaris menyaksikan secara langsung penandatanganan suatu dokumen oleh para pihak, sehingga kepastian identitas, tanggal, dan tanda tangan terjamin secara hukum.',
      en: 'Process where the Notary witnesses the live signing of a document, legally certifying identity, date, and execution.'
    },
    benefits: {
      id: [
        'Kepastian hukum bahwa tanda tangan dibuat oleh orang yang bersangkutan',
        'Tanggal pembuatan dokumen tidak dapat dimundurkan / dimajukan (pasti)',
        'Diakui oleh instansi pemerintah, kedutaan asing, dan perbankan',
        'Dokumen dicatat dalam Buku Daftar Legalisasi Notaris'
      ],
      en: [
        'Absolute proof that signatures were executed by the verified signatory',
        'Immutability of execution date recorded in official Notary Register',
        'Accepted by government bodies, foreign embassies, and banks',
        'Officially indexed in the Notary Legalization Logbook'
      ]
    },
    requiredDocuments: {
      id: [
        'Dokumen Asli yang akan dilegalisasi (Belum Ditandatangani)',
        'KTP / Paspor Asli Para Pihak Penandatangan',
        'Kehadiran Fisik Para Pihak di Kantor Notaris'
      ],
      en: [
        'Original Unsigned Document to be Legalized',
        'Original ID Cards / Passports of Signatories',
        'Physical Attendance of Signatories at Notary Office'
      ]
    },
    processFlow: [
      {
        stepNumber: 1,
        title: { id: 'Verifikasi Identitas', en: 'Identity Verification' },
        description: { id: 'Notaris memeriksa KTP/Paspor asli penandatangan.', en: 'Notary verifies original identity documents.' }
      },
      {
        stepNumber: 2,
        title: { id: 'Penandatanganan Langsung', en: 'Live Execution' },
        description: { id: 'Para pihak membubuhkan tanda tangan di hadapan Notaris.', en: 'Parties sign the document in the presence of the Notary.' }
      },
      {
        stepNumber: 3,
        title: { id: 'Pemberian Stempel Legalisasi', en: 'Legalization Stamp' },
        description: { id: 'Notaris membubuhkan cap, nomor legalisasi, dan tanda tangan Notaris.', en: 'Notary applies official stamp, register number, and signature.' }
      }
    ],
    estimatedTimeline: {
      id: 'Selesai Hari Yang Sama (Sesuai Janji Temu)',
      en: 'Same Day Service (By Appointment)'
    },
    faqs: [
      {
        question: { id: 'Apakah legalisasi bisa dilakukan tanpa kehadiran penandatangan?', en: 'Can legalization be done without the signatory present?' },
        answer: { id: 'Tidak bisa. Legalisasi mensyaratkan Notaris menyaksikan secara langsung proses penandatanganan.', en: 'No. Legalization strictly mandates that the Notary personally witnesses the signature.' }
      }
    ]
  },
  {
    id: '15',
    slug: 'waarmerking',
    title: {
      id: 'Waarmerking (Pendaftaran Surat Bawah Tangan)',
      en: 'Waarmerking (Registration of Private Agreements)'
    },
    category: 'deeds',
    icon: 'FileCode',
    shortDesc: {
      id: 'Pendaftaran dokumen/surat di bawah tangan dalam buku khusus Notaris untuk kepastian tanggal.',
      en: 'Registration of private contracts into the Notary Official Register to certify execution date.'
    },
    overview: {
      id: 'Pencatatan dokumen yang telah ditandatangani para pihak sebelumnya ke dalam Buku Daftar Surat Bawah Tangan Notaris untuk memberikan kepastian tanggal (pembukuan).',
      en: 'Recording pre-signed private documents into the Notary Book of Private Deeds to guarantee certainty of date.'
    },
    benefits: {
      id: [
        'Memberikan kepastian tanggal bahwa dokumen sudah ada pada tanggal tersebut',
        'Biaya lebih efisien dibandingkan akta otentik penuh',
        'Terdaftar secara resmi dalam arsip register Notaris',
        'Cocok untuk perjanjian bisnis awal / MoU'
      ],
      en: [
        'Establishes indisputable proof that the document existed on the registered date',
        'Cost-efficient compared to full authentic deeds',
        'Officially archived in Notary register logs',
        'Ideal for preliminary commercial agreements / MoUs'
      ]
    },
    requiredDocuments: {
      id: [
        'Dokumen yang sudah ditandatangani para pihak (1 atau lebih contoh asli)',
        'Fotokopi KTP para pihak penandatangan'
      ],
      en: [
        'Original Pre-Signed Document(s)',
        'Copies of Signatory ID Cards'
      ]
    },
    processFlow: [
      {
        stepNumber: 1,
        title: { id: 'Penerimaan Dokumen', en: 'Document Submission' },
        description: { id: 'Penyerahan dokumen yang telah ditandatangani.', en: 'Submitting the signed document.' }
      },
      {
        stepNumber: 2,
        title: { id: 'Pencatatan Register', en: 'Register Logging' },
        description: { id: 'Notaris mencatat nomor waarmerking dan cap resmi.', en: 'Notary indexes and stamps the document.' }
      }
    ],
    estimatedTimeline: {
      id: 'Selesai Hari Yang Sama',
      en: 'Same Day Service'
    },
    faqs: [
      {
        question: { id: 'Apa perbedaan Legalisasi dengan Waarmerking?', en: 'What is the difference between Legalization and Waarmerking?' },
        answer: { id: 'Legalisasi ditandatangani DI HADAPAN Notaris (Notaris menjamin TTD & Tanggal), sedangkan Waarmerking dokumen sudah ditandatangani sebelumnya (Notaris hanya menjamin Kepastian Tanggal pendaftaran).', en: 'Legalization requires signing IN FRONT OF the Notary (guaranteeing signature & date), while Waarmerking records pre-signed documents (guaranteeing registration date only).' }
      }
    ]
  },
  {
    id: '16',
    slug: 'general-legal-documents',
    title: {
      id: 'Dokumen & Perjanjian Keperdataan Umum',
      en: 'General Legal Contracts & Civil Deeds'
    },
    category: 'deeds',
    icon: 'Briefcase',
    shortDesc: {
      id: 'Penyusunan Akta Perjanjian Kerjasama (Joint Venture), Wasiat, Pengakuan Utang, & Perjanjian Waris.',
      en: 'Drafting of Joint Venture Contracts, Authentic Wills, Debt Acknowledgment Deeds, and Civil Agreements.'
    },
    overview: {
      id: 'Layanan penyusunan berbagai akta otentik keperdataan untuk kebutuhan personal, bisnis, perbankan, dan perlindungan aset.',
      en: 'Customized authentic deed drafting for private, corporate, commercial, and wealth protection requirements.'
    },
    benefits: {
      id: [
        'Dibuat khusus (tailor-made) sesuai kebutuhan yuridis spesifik',
        'Kekuatan pembuktian otentik sempurna di pengadilan',
        'Penyusunan klausul mitigasi risiko yang komprehensif',
        'Kerahasiaan data klien terjamin sepenuhnya'
      ],
      en: [
        'Tailor-made to reflect complex specific legal needs',
        'Full authentic evidentiary force in court proceedings',
        'Comprehensive risk mitigation clause drafting',
        'Absolute attorney-client confidentiality'
      ]
    },
    requiredDocuments: {
      id: [
        'Identitas Para Pihak (KTP / Paspor / NPWP / Legalitas Badan Hukum)',
        'Draf / Pokok-Pokok Kesepakatan Hukum',
        'Dokumen pendukung terkait objek perjanjian'
      ],
      en: [
        'Identity Documents of Parties (IDs / Passports / Corporate Docs)',
        'Term Sheet / Key Commercial Terms',
        'Supporting documents related to subject matter'
      ]
    },
    processFlow: [
      {
        stepNumber: 1,
        title: { id: 'Konsultasi Hukum', en: 'Legal Consultation' },
        description: { id: 'Bedah kebutuhan yuridis bersama Notaris.', en: 'In-depth legal consultation with Notary.' }
      },
      {
        stepNumber: 2,
        title: { id: 'Penyusunan Draf Akta', en: 'Deed Drafting' },
        description: { id: 'Pembuatan draf Minuta Akta.', en: 'Drafting Minute Deed.' }
      },
      {
        stepNumber: 3,
        title: { id: 'Pembacaan & Pembubuhan TTD', en: 'Reading & Execution' },
        description: { id: 'Pembacaan akta dan penandatanganan.', en: 'Reading and formal execution.' }
      }
    ],
    estimatedTimeline: {
      id: '2 - 4 Hari Kerja',
      en: '2 - 4 Working Days'
    },
    faqs: [
      {
        question: { id: 'Apakah Wasiat Notaris bisa dibatalkan?', en: 'Can an Authentic Notarial Will be revoked?' },
        answer: { id: 'Wasiat dapat dicabut atau diubah kapan saja oleh pembuat wasiat selama masih hidup melalui Akta Pencabutan Wasiat Notaris.', en: 'A Will can be revoked or amended at any time by the testator during their lifetime through a Notarial Deed of Revocation.' }
      }
    ]
  }
];
