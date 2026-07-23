export type Language = 'id' | 'en';

export interface OfficeConfig {
  officeName: string;
  notaryName: string;
  degrees: string;
  tagline: {
    id: string;
    en: string;
  };
  skMenkumham: string;
  skBpn: string;
  address: {
    street: string;
    subdistrict: string;
    city: string;
    province: string;
    postalCode: string;
    mapUrl: string;
    embedMapUrl: string;
  };
  contact: {
    phone: string;
    whatsappNumber: string; // e.g., "6281234567890"
    whatsappFormatted: string; // e.g., "+62 812-3456-7890"
    email: string;
  };
  operatingHours: {
    weekdays: { id: string; en: string };
    saturday: { id: string; en: string };
    sunday: { id: string; en: string };
  };
  stats: {
    yearsExperience: number;
    clientsServed: number;
    documentsProcessed: number;
    corporateClients: number;
  };
  memberships: string[];
}

export interface ServiceProcessStep {
  stepNumber: number;
  title: { id: string; en: string };
  description: { id: string; en: string };
}

export interface ServiceFAQ {
  question: { id: string; en: string };
  answer: { id: string; en: string };
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: { id: string; en: string };
  category: 'corporate' | 'property' | 'personal' | 'deeds';
  icon: string;
  shortDesc: { id: string; en: string };
  overview: { id: string; en: string };
  benefits: { id: string[]; en: string[] };
  requiredDocuments: { id: string[]; en: string[] };
  processFlow: ServiceProcessStep[];
  estimatedTimeline: { id: string; en: string };
  faqs: ServiceFAQ[];
  isFeatured?: boolean;
}

export interface ChecklistItem {
  id: string;
  slug: string;
  title: { id: string; en: string };
  category: string;
  description: { id: string; en: string };
  documents: {
    name: { id: string; en: string };
    isRequired: boolean;
    note?: { id: string; en: string };
  }[];
  estimatedProcessingTime: { id: string; en: string };
  importantNotes: { id: string[]; en: string[] };
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: { id: string; en: string };
  excerpt: { id: string; en: string };
  content: { id: string; en: string };
  category: { id: string; en: string };
  author: string;
  authorRole: { id: string; en: string };
  publishedAt: string;
  readTime: { id: string; en: string };
  image: string;
  tags: string[];
  isFeatured?: boolean;
}

export interface FAQItem {
  id: string;
  category: 'company' | 'property' | 'inheritance' | 'land' | 'legalization' | 'general';
  categoryLabel: { id: string; en: string };
  question: { id: string; en: string };
  answer: { id: string; en: string };
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: { id: string; en: string };
  company?: string;
  comment: { id: string; en: string };
  rating: number;
  avatar: string;
}

export interface AppointmentFormData {
  fullName: string;
  phone: string;
  email: string;
  serviceSlug: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}
