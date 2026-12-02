// ============================================================================
// NAVITECH TECHNOLOGIES - central business configuration for the React site.
// Everything shown about the business comes from here. No secrets belong in
// this file: it is compiled into the public JavaScript.
// ============================================================================
import type { WaTopic } from '../types';

export const business = {
  name: 'NAVITECH TECHNOLOGIES',
  shortName: 'NAVITECH',
  tagline: 'Technology. Innovation. Growth.',
  constitution: 'Sole Proprietorship',
  proprietor: 'Anita Rajeshkumar Jaiswal',
  activity: 'Services',
  gstin: '24AZVPJ3498H1ZQ',
  udyam: 'UDYAM-GJ-06-0082017',
  address: {
    street: 'C-140, Meghdoot Township, Zadeshwar',
    city: 'Bharuch',
    region: 'Gujarat',
    postalCode: '392011',
    country: 'India',
    countryCode: 'IN',
  },
} as const;

/** "Bharuch, Gujarat" - short location for strips and descriptions. */
export const locationShort = `${business.address.city}, ${business.address.region}`;
/** Full postal address on one line. */
export const addressOneLine = `${business.address.street}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}, ${business.address.country}`;
/** Full postal address as display lines. */
export const addressLines = [
  `${business.address.street},`,
  `${business.address.city}, ${business.address.region} ${business.address.postalCode}, ${business.address.country}`,
] as const;

export const whatsapp = {
  /** Digits only, with country code. Used for every wa.me link. */
  number: '919624482618',
  display: '+91 96244 82618',
  tel: '+919624482618',
  messages: {
    general: 'Hello NAVITECH TECHNOLOGIES, I would like to make a general enquiry.',
    software: 'Hello NAVITECH TECHNOLOGIES, I would like to discuss a software / ERP project requirement.',
    web: 'Hello NAVITECH TECHNOLOGIES, I would like to discuss a website / web application requirement.',
    mobile: 'Hello NAVITECH TECHNOLOGIES, I would like to discuss a mobile application requirement.',
    consulting: 'Hello NAVITECH TECHNOLOGIES, I would like to discuss IT consulting / maintenance support.',
    saas: 'Hello NAVITECH TECHNOLOGIES, I would like to discuss a SaaS / cloud solution requirement.',
    government: 'Hello NAVITECH TECHNOLOGIES, I would like to enquire about a government IT solution requirement.',
    internship: 'Hello NAVITECH TECHNOLOGIES, I would like to know more about the Internship & Project Training programme.',
    recruitment: 'Hello NAVITECH TECHNOLOGIES, I would like to discuss recruitment / internship collaboration.',
  } satisfies Record<WaTopic, string>,
} as const;

export const email = {
  address: 'navitechinfo@navitechteachnologies.in',
} as const;

export const site = {
  /** Exact purchased domain spelling ("teach"), confirmed in DNS. Do not "correct" it. */
  domain: 'navitechteachnologies.in',
  /** Canonical origin for canonical URLs, og:url, og:image, JSON-LD and the sitemap. */
  origin: 'https://navitechteachnologies.in',
  ogImage: '/assets/images/og-navitech.jpg',
  logo512: '/assets/brand/icon-512.png',
} as const;

export const legal = {
  lastUpdated: '1 December 2026',
} as const;
