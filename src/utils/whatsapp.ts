import { siteConfig } from '../data/siteConfig';

/**
 * Builds a direct WhatsApp click-to-chat URL with prefilled text
 */
export function getWhatsAppUrl(message: string, customPhone?: string): string {
  const phone = customPhone || siteConfig.contact.whatsappNumber;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

export function buildServiceWaMessage(serviceTitle: string, lang: 'id' | 'en' = 'id'): string {
  if (lang === 'en') {
    return `Hello ${siteConfig.notaryName},\n\nI would like to consult regarding *${serviceTitle}*. Please provide information regarding the process and required documents. Thank you.`;
  }
  return `Halo ${siteConfig.notaryName},\n\nSaya ingin berkonsultasi mengenai layanan *${serviceTitle}*. Mohon informasi terkait prosedur dan persyaratan dokumen. Terima kasih.`;
}

export function buildAppointmentWaMessage(data: {
  fullName: string;
  phone: string;
  email: string;
  serviceTitle: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
}, lang: 'id' | 'en' = 'id'): string {
  if (lang === 'en') {
    return `Halo ${siteConfig.notaryName},\n\nI would like to book a consultation appointment:\n\n👤 *Name:* ${data.fullName}\n📞 *Phone:* ${data.phone}\n📧 *Email:* ${data.email}\n⚖️ *Service:* ${data.serviceTitle}\n📅 *Date:* ${data.preferredDate}\n⏰ *Time:* ${data.preferredTime}${data.message ? `\n📝 *Notes:* ${data.message}` : ''}\n\nPlease confirm availability. Thank you!`;
  }
  return `Halo ${siteConfig.notaryName},\n\nSaya ingin mengajukan jadwal konsultasi tatap muka / online:\n\n👤 *Nama:* ${data.fullName}\n📞 *No. HP/WA:* ${data.phone}\n📧 *Email:* ${data.email}\n⚖️ *Layanan:* ${data.serviceTitle}\n📅 *Rencana Tanggal:* ${data.preferredDate}\n⏰ *Pilihan Waktu:* ${data.preferredTime}${data.message ? `\n📝 *Catatan:* ${data.message}` : ''}\n\nMohon konfirmasi ketersediaan jadwal. Terima kasih!`;
}

export function buildChecklistWaMessage(checklistTitle: string, lang: 'id' | 'en' = 'id'): string {
  if (lang === 'en') {
    return `Hello ${siteConfig.notaryName},\n\nI am reviewing the document checklist for *${checklistTitle}*. I would like to schedule a document check / consultation. Thank you.`;
  }
  return `Halo ${siteConfig.notaryName},\n\nSaya sedang melihat persyaratan dokumen untuk *${checklistTitle}*. Saya ingin melakukan verifikasi berkas / konsultasi lanjutan. Terima kasih.`;
}
