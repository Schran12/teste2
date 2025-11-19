import { siteConfig } from '@/lib/site-config';

export const getWhatsAppLink = (message = '') => {
  const encodedMessage = encodeURIComponent(message);
  return `${siteConfig.links.whatsappLink}&text=${encodedMessage}`;
};

// Re-export dos dados existentes
export { products } from './products';
export { banners } from './banners';
export { clients } from './clients';
export { testimonials } from './testimonials';
