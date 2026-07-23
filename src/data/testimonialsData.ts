import { TestimonialItem } from '../types';

export const testimonialsData: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'Bambang Soegiharto',
    role: {
      id: 'Direktur Utama',
      en: 'President Director'
    },
    company: 'PT Nusa Nusantara Propertindo',
    comment: {
      id: 'Kantor Notaris Dr. Herman Wijaya sangat profesional dan teliti. Penyelesaian Akta Pendirian PT PMA dan pelepasan hak tanah proyek perumahan kami berjalan tepat waktu tanpa hambatan.',
      en: 'The Office of Notary Dr. Herman Wijaya is exceedingly professional and meticulous. Execution of our foreign investment deeds and property title releases was completed seamlessly on schedule.'
    },
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 't-2',
    name: 'Catherine Tanuwidjaja',
    role: {
      id: 'VP Legal & Corporate Secretary',
      en: 'VP Legal & Corporate Secretary'
    },
    company: 'Fintech Capital Indonesia',
    comment: {
      id: 'Respon cepat, komunikasi sangat jelas, dan penguasaan hukum perbankan serta jaminan fidusia sangat mumpuni. Sangat direkomendasikan untuk korporasi skala besar.',
      en: 'Rapid response, clear communication, and profound expertise in banking law and fiduciary guarantees. Highly recommended for corporate legal needs.'
    },
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 't-3',
    name: 'Ir. Ahmad Zulkarnain',
    role: {
      id: 'Pembeli Properti / Investor',
      en: 'Property Investor'
    },
    comment: {
      id: 'Proses transaksi AJB ruko dan pembalikan nama SHM sangat transparan. Perhitungan pajak BPHTB dijelaskan sangat rinci. Merasa sangat aman bertransaksi di sini.',
      en: 'The commercial property AJB purchase deed and title transfer were handled with complete transparency. Tax breakdowns were clearly explained.'
    },
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80'
  }
];
