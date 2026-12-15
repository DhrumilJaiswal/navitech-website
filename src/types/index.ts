/** Keys of the prefilled WhatsApp messages in config/site.ts. */
export type WaTopic =
  | 'general'
  | 'software'
  | 'web'
  | 'mobile'
  | 'consulting'
  | 'saas'
  | 'government'
  | 'internship'
  | 'recruitment';

/** Ids of the symbols in public/assets/images/icons.svg (the original NAVITECH icon set). */
export type IconName =
  | 'i-erp' | 'i-web' | 'i-mobile' | 'i-consult' | 'i-cloud' | 'i-gov' | 'i-grad' | 'i-people'
  | 'i-check' | 'i-check-circle' | 'i-info' | 'i-arrow' | 'i-chevron' | 'i-close' | 'i-up'
  | 'i-whatsapp' | 'i-pin' | 'i-mail' | 'i-shield' | 'i-badge' | 'i-user' | 'i-target'
  | 'i-layers' | 'i-chat' | 'i-eye' | 'i-refresh' | 'i-copy' | 'i-spark' | 'i-code';

export interface TitledText {
  title: string;
  text: string;
}

export interface Faq {
  q: string;
  a: string;
}

/** A card shown in the service grids. Six are service pages, two are programme pages. */
export interface ServiceCardData {
  type: 'service' | 'page';
  path: string;
  title: string;
  /** One-line description in the Services dropdown. */
  menu: string;
  icon: IconName;
  wa: WaTopic;
  short: string;
}

export interface ServiceDetail extends ServiceCardData {
  type: 'service';
  slug: string;
  metaDescription: string;
  lead: string;
  intro: string;
  /** Shown as an "Important" notice under the offerings, when present. */
  note?: string;
  offerings: TitledText[];
  approach: TitledText[];
  suited: string[];
  faqs: Faq[];
}

/** Which header/footer link is marked as the current page. */
export type NavKey =
  | 'home' | 'about' | 'services' | 'internship' | 'recruitment' | 'contact'
  | 'privacy' | 'terms' | 'disclaimer' | '';

export interface PageMeta {
  path: string;
  /** Short title, used in the breadcrumb and as "<title> | NAVITECH TECHNOLOGIES". */
  title: string;
  /** Full document title, when it differs from the default pattern. */
  fullTitle?: string;
  description: string;
  nav: NavKey;
  /** Marks "All services" links as current on the services overview. */
  subnav?: 'services-overview';
  bodyClass?: string;
  /** false for the 404 page: noindex, no canonical, not in the sitemap. */
  indexable?: boolean;
  /** Guides only: published as og:type "article" with schema.org Article structured data. */
  article?: {
    /** The visible H1, used as the Article headline. */
    headline: string;
    /** ISO dates (YYYY-MM-DD). */
    published: string;
    modified: string;
  };
}
