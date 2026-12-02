import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Icon } from '../components/Icon';
import type { IconName, PageMeta } from '../types';

/** Home > (Services >) Current page. */
export function Breadcrumb({ meta }: { meta: PageMeta }) {
  if (meta.path === '/' || !meta.path.endsWith('/')) return null;
  const inServices = meta.path.startsWith('/services/') && meta.path !== '/services/';
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link to="/">Home</Link>
        </li>
        {inServices && (
          <li>
            <Link to="/services/">Services</Link>
          </li>
        )}
        <li>
          <span aria-current="page">{meta.title}</span>
        </li>
      </ol>
    </nav>
  );
}

interface PageHeroProps {
  meta: PageMeta;
  title: ReactNode;
  eyebrow?: ReactNode;
  icon?: IconName;
  lead?: ReactNode;
  actions?: ReactNode;
  /** "sm" for legal pages (no grid), "404" for the not-found page. */
  variant?: 'default' | 'sm' | '404';
  children?: ReactNode;
}

/** Hero at the top of every inner page. */
export function PageHero({ meta, title, eyebrow, icon, lead, actions, variant = 'default', children }: PageHeroProps) {
  const cls = ['page-hero', variant === 'sm' && 'page-hero-sm', variant === '404' && 'page-hero-404'].filter(Boolean).join(' ');
  return (
    <section className={cls} aria-labelledby="page-title">
      <div className="page-hero-bg" aria-hidden="true">
        <div className="glow glow-a" />
        {variant !== 'sm' && <div className="hero-grid" />}
      </div>
      <div className="container page-hero-inner">
        {variant !== '404' && <Breadcrumb meta={meta} />}
        {children}
        {icon && (
          <div className="page-hero-icon" aria-hidden="true">
            <Icon name={icon} decorative={false} />
          </div>
        )}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 id="page-title">{title}</h1>
        {lead && <p className="page-lead">{lead}</p>}
        {actions && <div className="hero-actions">{actions}</div>}
      </div>
    </section>
  );
}

/** Eyebrow, heading and intro paragraph above a section's content. */
export function SectionHead({ eyebrow, title, id, children }: { eyebrow?: ReactNode; title: ReactNode; id: string; children?: ReactNode }) {
  return (
    <div className="section-head reveal">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

/** Closing call-to-action panel. */
export function CtaSection({ eyebrow, title, children, actions }: { eyebrow?: string; title: ReactNode; children: ReactNode; actions: ReactNode }) {
  return (
    <section className="section section-cta" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-panel reveal">
          <div className="cta-glow" aria-hidden="true" />
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 id="cta-title">{title}</h2>
          <p>{children}</p>
          <div className="hero-actions">{actions}</div>
        </div>
      </div>
    </section>
  );
}
