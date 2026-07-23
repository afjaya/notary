import { OfficeConfig } from '../types';

export const siteConfig: OfficeConfig = {
  officeName: 'NOTARY OFFICE & PPAT',
  notaryName: 'Dr. H. Herman Wijaya, S.H., M.Kn.',
  degrees: 'S.H., M.Kn.',
  tagline: {
    id: 'Notaris & Pejabat Pembuat Akta Tanah (PPAT) Profesional',
    en: 'Professional Notary & Land Title Registrar (PPAT)'
  },
  skMenkumham: 'SK Menteri Hukum & HAM RI No. AHU-00892.AH.02.01 Tahun 2012',
  skBpn: 'SK Kepala Badan Pertanahan Nasional RI No. 14-VIII-2014',
  address: {
    street: 'Gedung Menara Kebayoran, Lantai 12 Suite 1204, Jl. Kebayoran Baru No. 88',
    subdistrict: 'Kebayoran Baru',
    city: 'Jakarta Selatan',
    province: 'DKI Jakarta',
    postalCode: '12150',
    mapUrl: 'https://maps.google.com/?q=-6.2382,106.8021',
    embedMapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.273183574929!2d106.8021!3d-6.2382!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTQnMTcuNSJTIDEwNsKwNDgnMDcuNiJF!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid'
  },
  contact: {
    phone: '+62 21 5289 1200',
    whatsappNumber: '6285878894544',
    whatsappFormatted: '+62 858-7889-4544',
    email: 'info@hermanwijaya-notaris.co.id'
  },
  operatingHours: {
    weekdays: {
      id: 'Senin - Jumat: 08:30 - 17:00 WIB',
      en: 'Monday - Friday: 08:30 AM - 05:00 PM'
    },
    saturday: {
      id: 'Sabtu: Dengan Perjanjian Kusus',
      en: 'Saturday: By Special Appointment'
    },
    sunday: {
      id: 'Minggu & Hari Libur Nasional: Tutup',
      en: 'Sunday & Public Holidays: Closed'
    }
  },
  stats: {
    yearsExperience: 18,
    clientsServed: 4500,
    documentsProcessed: 12800,
    corporateClients: 320
  },
  memberships: [
    'Ikatan Notaris Indonesia (INI)',
    'Ikatan Pejabat Pembuat Akta Tanah (IPPAT)',
    'Himpunan Konsultan Hukum Pasar Modal (HKHPM)'
  ]
};
