// Page <head> metadata. Used twice:
//  - at build time, scripts/prerender.mjs writes these tags into each static HTML file;
//  - in the browser, usePageMeta() updates them after client-side navigation.
import { business, email, site, whatsapp } from '../config/site';
import { services } from '../config/services';
import type { PageMeta } from '../types';
import { absoluteUrl } from './links';

export interface HeadData {
  title: string;
  description: string;
  canonical: string | null;
  robots: string | null;
  ogUrl: string;
  ogImage: string;
}

export function fullTitle(meta: PageMeta): string {
  return meta.fullTitle ?? `${meta.title} | ${business.name}`;
}

export function headData(meta: PageMeta): HeadData {
  const indexable = meta.indexable !== false;
  return {
    title: fullTitle(meta),
    description: meta.description,
    canonical: indexable ? absoluteUrl(meta.path) : null,
    robots: indexable ? null : 'noindex, follow',
    ogUrl: absoluteUrl(meta.path),
    ogImage: absoluteUrl(site.ogImage),
  };
}

/** Structured data for the business (schema.org ProfessionalService). Facts only, no claims. */
export function jsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: business.name,
    slogan: business.tagline,
    description: `${business.name} is a newly established IT services proprietorship in ${business.address.city}, ${business.address.region}, offering software, ERP, website, mobile application, cloud and IT consulting services.`,
    url: `${site.origin}/`,
    logo: absoluteUrl(site.logo512),
    image: absoluteUrl(site.ogImage),
    telephone: whatsapp.tel,
    email: email.address,
    taxID: business.gstin,
    founder: { '@type': 'Person', name: business.proprietor },
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.countryCode,
    },
    areaServed: 'IN',
    knowsAbout: services.map((s) => s.title),
  };
}

/** Breadcrumb structured data for inner pages. */
export function breadcrumbLd(meta: PageMeta): Record<string, unknown> | null {
  if (meta.path === '/' || meta.indexable === false) return null;
  const items = [{ name: 'Home', path: '/' }];
  if (meta.path.startsWith('/services/') && meta.path !== '/services/') items.push({ name: 'Services', path: '/services/' });
  items.push({ name: meta.title, path: meta.path });
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** JSON safe to place inside <script>: no "</script>" or "<!--" can be formed. */
const scriptJson = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');

/** The page-specific <head> tags as HTML, for the pre-renderer. */
export function headHtml(meta: PageMeta): string {
  const h = headData(meta);
  const crumbs = breadcrumbLd(meta);
  return [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}">`,
    h.robots ? `<meta name="robots" content="${h.robots}">` : '',
    h.canonical ? `<link rel="canonical" href="${esc(h.canonical)}">` : '',
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${esc(business.name)}">`,
    `<meta property="og:locale" content="en_IN">`,
    `<meta property="og:title" content="${esc(h.title)}">`,
    `<meta property="og:description" content="${esc(h.description)}">`,
    `<meta property="og:url" content="${esc(h.ogUrl)}">`,
    `<meta property="og:image" content="${esc(h.ogImage)}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(`${business.name} - ${business.tagline}`)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(h.title)}">`,
    `<meta name="twitter:description" content="${esc(h.description)}">`,
    `<meta name="twitter:image" content="${esc(h.ogImage)}">`,
    `<script type="application/ld+json">${scriptJson(jsonLd())}</script>`,
    crumbs ? `<script type="application/ld+json">${scriptJson(crumbs)}</script>` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

