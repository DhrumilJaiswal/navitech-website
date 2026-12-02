import type { PointerEvent, ReactNode } from 'react';
import { Link } from 'react-router';
import type { Faq, IconName, ServiceCardData, TitledText } from '../types';
import { Icon } from './Icon';

const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;

/** Moves the card's spotlight glow to the pointer (set through CSSOM, which the CSP allows). */
function spotlight(e: PointerEvent<HTMLElement>) {
  if (!canHover()) return;
  const card = e.currentTarget;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - r.left}px`);
  card.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export function ServiceCard({ card }: { card: ServiceCardData }) {
  return (
    <li className="svc-card reveal" data-spotlight onPointerMove={spotlight}>
      <div className="svc-icon" aria-hidden="true">
        <Icon name={card.icon} decorative={false} />
      </div>
      <h3>
        <Link className="stretched" to={card.path}>
          {card.title}
        </Link>
      </h3>
      <p>{card.short}</p>
      <span className="svc-more" aria-hidden="true">
        Explore <Icon name="i-arrow" decorative={false} />
      </span>
    </li>
  );
}

/** Grid of service cards. columns: undefined = 4-up (home), 3 or 2. */
export function ServiceCardGrid({ cards, columns }: { cards: ServiceCardData[]; columns?: 2 | 3 }) {
  return (
    <ul className={columns ? `card-grid card-grid-${columns}` : 'card-grid'} role="list">
      {cards.map((c) => (
        <ServiceCard key={c.path} card={c} />
      ))}
    </ul>
  );
}

export interface ValueItem {
  icon: IconName;
  title: string;
  text: string;
}

/** Icon cards (values, objectives, tracks). */
export function ValueGrid({ items, columns }: { items: ValueItem[]; columns?: 3 | 4 }) {
  return (
    <ul className={columns ? `value-grid value-grid-${columns}` : 'value-grid'} role="list">
      {items.map((v) => (
        <li className="value-card reveal" key={v.title}>
          <Icon name={v.icon} />
          <h3>{v.title}</h3>
          <p>{v.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Numbered offering cards (01, 02, ...). */
export function OfferGrid({ items }: { items: TitledText[] }) {
  return (
    <ul className="offer-grid" role="list">
      {items.map((o, n) => (
        <li className="offer-card reveal" key={o.title}>
          <span className="offer-num" aria-hidden="true">
            {String(n + 1).padStart(2, '0')}
          </span>
          <h3>{o.title}</h3>
          <p>{o.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Check-marked list of titled points. */
export function ApproachList({ items }: { items: TitledText[] }) {
  return (
    <ul className="approach-list" role="list">
      {items.map((o) => (
        <li className="approach-item reveal" key={o.title}>
          <Icon name="i-check" />
          <div>
            <h3>{o.title}</h3>
            <p>{o.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Native <details> accordion, works without JavaScript. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="faq-list">
      {faqs.map((f) => (
        <details className="faq reveal" key={f.q}>
          <summary>
            <span>{f.q}</span>
            <span className="faq-icon" aria-hidden="true" />
          </summary>
          <div className="faq-body">
            <p>{f.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

/** Information or warning box. */
export function Notice({ children, warn, reveal, className }: { children: ReactNode; warn?: boolean; reveal?: boolean; className?: string }) {
  const cls = ['notice', warn && 'notice-warn', className, reveal && 'reveal'].filter(Boolean).join(' ');
  return (
    <div className={cls} role="note">
      <Icon name="i-info" />
      {children}
    </div>
  );
}
