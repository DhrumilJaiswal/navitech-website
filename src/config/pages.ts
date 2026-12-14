// Page URLs and metadata. Every URL is identical to the original website.
import type { PageMeta } from '../types';
import { services } from './services';

export const pages = {
  home: {
    path: '/',
    title: 'Home',
    fullTitle: 'NAVITECH TECHNOLOGIES | Software, ERP, Web & IT Services in Gandhinagar, Gujarat',
    description:
      'NAVITECH TECHNOLOGIES is a newly established IT services proprietorship in Gandhinagar, Gujarat, offering software and ERP development, websites, mobile apps, cloud solutions and IT consulting.',
    nav: 'home',
    bodyClass: 'page-home',
  },
  about: {
    path: '/about/',
    title: 'About Us',
    description:
      'About NAVITECH TECHNOLOGIES, a newly established IT services sole proprietorship in Gandhinagar, Gujarat: vision, mission, core values and registration details.',
    nav: 'about',
  },
  services: {
    path: '/services/',
    title: 'Services',
    description:
      'Explore NAVITECH TECHNOLOGIES services: software and ERP, websites and web apps, mobile apps, IT consulting, SaaS and cloud, government IT solutions, internships and recruitment assistance.',
    nav: 'services',
    subnav: 'services-overview',
  },
  internships: {
    path: '/internships/',
    title: 'Internship & Project Training',
    fullTitle: 'Online Internship for Final-Year Students in Gujarat | NAVITECH',
    description:
      'Online internship for final-year and final-semester college students across Gujarat. Guided, project-based learning with a transparent selection process.',
    nav: 'internship',
  },
  recruitment: {
    path: '/recruitment/',
    title: 'Recruitment Assistance',
    description:
      'Recruitment assistance from NAVITECH TECHNOLOGIES: support for organisations seeking technology candidates and internship collaboration, with transparent terms and no placement guarantees.',
    nav: 'recruitment',
  },
  contact: {
    path: '/contact/',
    title: 'Contact Us',
    description:
      'Contact NAVITECH TECHNOLOGIES, Gandhinagar, Gujarat, on WhatsApp at +91 96244 82618, by email, or use the enquiry form, which prepares your message in WhatsApp.',
    nav: 'contact',
  },
  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    description:
      'Privacy Policy of NAVITECH TECHNOLOGIES: how the website and WhatsApp enquiry flow handle personal information, cookies and data minimisation.',
    nav: 'privacy',
  },
  terms: {
    path: '/terms/',
    title: 'Terms & Conditions',
    description: 'Terms and Conditions for using the NAVITECH TECHNOLOGIES website and engaging its IT services and programmes.',
    nav: 'terms',
  },
  disclaimer: {
    path: '/disclaimer/',
    title: 'Disclaimer',
    description:
      'Disclaimer for the NAVITECH TECHNOLOGIES website: general information, no guarantees, registration details and third-party services.',
    nav: 'disclaimer',
  },
  notFound: {
    path: '/404.html',
    title: 'Page not found',
    description: 'The page you are looking for could not be found on the NAVITECH TECHNOLOGIES website.',
    nav: '',
    indexable: false,
  },
} satisfies Record<string, PageMeta>;

export const servicePageMeta: PageMeta[] = services.map((s) => ({
  path: s.path,
  title: s.title,
  description: s.metaDescription,
  nav: 'services',
}));

/** Every page that is pre-rendered, in sitemap order. The 404 page is last. */
export const allPages: PageMeta[] = [
  pages.home,
  pages.about,
  pages.services,
  ...servicePageMeta,
  pages.internships,
  pages.recruitment,
  pages.contact,
  pages.privacy,
  pages.terms,
  pages.disclaimer,
  pages.notFound,
];

const normalise = (p: string) => (p.endsWith('/') ? p : `${p}/`);

/** Metadata for a router pathname (without base path). Unknown paths get the 404 metadata. */
export function metaForPath(pathname: string): PageMeta {
  const p = normalise(pathname);
  return allPages.find((m) => m.indexable !== false && m.path === p) ?? pages.notFound;
}
