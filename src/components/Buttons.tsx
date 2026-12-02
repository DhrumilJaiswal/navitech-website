import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { email } from '../config/site';
import { waLink } from '../services/links';
import type { WaTopic } from '../types';
import { Icon } from './Icon';

type Variant = 'primary' | 'ghost' | 'wa';
type Size = 'sm' | 'md' | 'lg';

function classes(variant: Variant, size: Size, block?: boolean, extra?: string) {
  return ['btn', `btn-${variant}`, size !== 'md' && `btn-${size}`, block && 'btn-block', extra].filter(Boolean).join(' ');
}

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Shows the arrow icon after the label. */
  arrow?: boolean;
}

/** Internal link styled as a button. In-page anchors ("#id") stay plain links. */
export function ButtonLink({ to, children, variant = 'primary', size = 'md', className, arrow }: ButtonLinkProps) {
  const cls = classes(variant, size, false, className);
  const content = (
    <>
      {children}
      {arrow && <Icon name="i-arrow" />}
    </>
  );
  return to.startsWith('#') ? (
    <a className={cls} href={to}>
      {content}
    </a>
  ) : (
    <Link className={cls} to={to}>
      {content}
    </Link>
  );
}

interface WhatsAppButtonProps {
  topic?: WaTopic;
  children: ReactNode;
  /** Screen-reader suffix after the label. */
  srSuffix?: string;
  size?: Size;
  block?: boolean;
}

/** Opens WhatsApp in a new tab with the topic's prefilled message. */
export function WhatsAppButton({ topic = 'general', children, srSuffix = ' (opens in a new tab)', size = 'md', block }: WhatsAppButtonProps) {
  return (
    <a className={classes('wa', size, block)} href={waLink(topic)} target="_blank" rel="noopener">
      <Icon name="i-whatsapp" />
      {children}
      <span className="sr-only">{srSuffix}</span>
    </a>
  );
}

/** Text link to WhatsApp with the number, used in legal pages and contact lists. */
export function WhatsAppTextLink({ children, srSuffix = ' (opens in a new tab)', topic = 'general' }: { children: ReactNode; srSuffix?: string; topic?: WaTopic }) {
  return (
    <a href={waLink(topic)} target="_blank" rel="noopener">
      {children}
      <span className="sr-only">{srSuffix}</span>
    </a>
  );
}

/** mailto link to the business email, with a line-break opportunity after "@" for narrow screens. */
export function EmailLink() {
  const [user, domain] = email.address.split('@');
  return (
    <a href={`mailto:${email.address}`}>
      {user}@<wbr />
      {domain}
    </a>
  );
}
