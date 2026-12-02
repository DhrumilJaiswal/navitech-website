import { site, whatsapp } from '../config/site';
import type { WaTopic } from '../types';

/** wa.me click-to-chat link with a prefilled message. Nothing is sent until the visitor taps Send. */
export function waLink(topic: WaTopic = 'general'): string {
  return `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(whatsapp.messages[topic])}`;
}

/** wa.me link for any text (used by the enquiry form). */
export function waLinkWithText(text: string): string {
  return `https://wa.me/${whatsapp.number.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
}

export const telLink = `tel:${whatsapp.tel}`;

/** URL of a file in public/, with the deployment base path ("/" in production). */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}

/** Absolute production URL of a site path, for canonical, og:url and the sitemap. */
export function absoluteUrl(path: string): string {
  return `${site.origin}${path}`;
}
