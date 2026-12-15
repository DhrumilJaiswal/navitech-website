// Page <head> metadata. Used twice:
//  - at build time, scripts/prerender.mjs writes these tags into each static HTML file;
//  - in the browser, usePageMeta() updates them after client-side navigation.
import { business, email, site, whatsapp } from '../config/site';
import { internship, internshipFaqs } from '../config/internship';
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
      addressLocality: business.address.city,
      addressRegion: business.address.region,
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

/**
 * Internship page only: the programme as a schema.org Course, and its FAQs as FAQPage.
 * Not JobPosting: the programme is unpaid training, not employment. Only confirmed facts are included
 * (hybrid mode, final-year / final-semester audience, tracks). Course names appear only when
 * internship.showCourses is true; duration, fee and stipend are left out until they are confirmed.
 */
export function internshipLd(meta: PageMeta): Record<string, unknown>[] {
  if (meta.path !== '/internships/') return [];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: 'Hybrid Internship & Project Training',
      description:
        'A guided, project-based hybrid internship, combining online and in-person sessions, for final-year and final-semester college students in Gujarat, covering web development, .NET / software & ERP and mobile app development.',
      url: absoluteUrl(meta.path),
      provider: { '@type': 'Organization', name: business.name, url: `${site.origin}/` },
      audience: {
        '@type': 'EducationalAudience',
        educationalRole: 'student',
        audienceType: internship.showCourses
          ? `Final-year and final-semester students of ${internship.courses.map((c) => c.title).join(', ')}`
          : 'Final-year and final-semester college students',
      },
      teaches: internship.tracks.map((t) => t.title),
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Blended' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: internshipFaqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];
}

/** Guides only: schema.org Article, authored and published by the business. Empty for every other page. */
export function articleLd(meta: PageMeta): Record<string, unknown>[] {
  if (!meta.article) return [];
  const org = { '@type': 'Organization', name: business.name, url: `${site.origin}/` };
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: meta.article.headline,
      description: meta.description,
      image: absoluteUrl(site.ogImage),
      datePublished: meta.article.published,
      dateModified: meta.article.modified,
      inLanguage: 'en-IN',
      author: org,
      publisher: { ...org, logo: { '@type': 'ImageObject', url: absoluteUrl(site.logo512) } },
      mainEntityOfPage: absoluteUrl(meta.path),
    },
  ];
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
    `<meta property="og:type" content="${meta.article ? 'article' : 'website'}">`,
    meta.article ? `<meta property="article:published_time" content="${meta.article.published}">` : '',
    meta.article ? `<meta property="article:modified_time" content="${meta.article.modified}">` : '',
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
    ...internshipLd(meta).map((o) => `<script type="application/ld+json">${scriptJson(o)}</script>`),
    ...articleLd(meta).map((o) => `<script type="application/ld+json">${scriptJson(o)}</script>`),
  ]
    .filter(Boolean)
    .join('\n');
}

