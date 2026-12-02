import { useEffect, useRef, type KeyboardEvent, type RefObject } from 'react';
import { Link } from 'react-router';
import { services } from '../config/services';
import type { PageMeta } from '../types';
import { BrandLink } from './Brand';
import { WhatsAppButton } from './Buttons';
import { currentProps } from './Header';
import { Icon } from './Icon';

interface MobileDrawerProps {
  meta: PageMeta;
  open: boolean;
  onClose: () => void;
  returnFocusTo: RefObject<HTMLButtonElement | null>;
}

/** Elements made inert while the drawer is open, so focus and screen readers stay inside it. */
const outsideSelectors = ['.site-header', '#main', '.site-footer', '.wa-fab', '.to-top'];

/** Accessible mobile menu: modal dialog with focus trap, Escape to close and focus return. */
export function MobileDrawer({ meta, open, onClose, returnFocusTo }: MobileDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  /** Where focus goes when the drawer closes: back to the menu button, into the new page, or nowhere. */
  const focusOnClose = useRef<'button' | 'main' | 'none'>('button');
  const wasOpen = useRef(false);

  useEffect(() => {
    const outside = outsideSelectors.map((s) => document.querySelector(s)).filter((el): el is Element => el !== null);
    if (open) {
      wasOpen.current = true;
      focusOnClose.current = 'button';
      document.body.classList.add('drawer-open');
      outside.forEach((el) => el.setAttribute('inert', ''));
      closeRef.current?.focus();
    } else if (wasOpen.current) {
      wasOpen.current = false;
      document.body.classList.remove('drawer-open');
      outside.forEach((el) => el.removeAttribute('inert'));
      if (focusOnClose.current === 'button') returnFocusTo.current?.focus();
      if (focusOnClose.current === 'main') document.getElementById('main')?.focus({ preventScroll: true });
    }
  }, [open, returnFocusTo]);

  // Close when the window grows to the desktop layout.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 981px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        focusOnClose.current = 'none';
        onClose();
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [onClose]);

  // Close after navigating to another page; focus then moves to the new page's main content.
  useEffect(() => {
    focusOnClose.current = 'main';
    onClose();
  }, [meta.path, onClose]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key !== 'Tab') return;
    const items = [...(drawerRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])];
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last?.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first?.focus();
    }
  };

  return (
    <div
      ref={drawerRef}
      className="drawer"
      id="mobile-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      hidden={!open}
      data-drawer
      onKeyDown={onKeyDown}
      onClick={(e) => {
        if (e.target === drawerRef.current) onClose();
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-top">
          <BrandLink />
          <button ref={closeRef} className="drawer-close" type="button" onClick={onClose}>
            <span className="sr-only">Close menu</span>
            <Icon name="i-close" />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul className="drawer-list" role="list">
            <li>
              <Link to="/" {...currentProps(meta, 'home')}>Home</Link>
            </li>
            <li>
              <Link to="/about/" {...currentProps(meta, 'about')}>About</Link>
            </li>
            <li>
              <Link to="/services/" {...currentProps(meta, 'services-overview')}>All Services</Link>
              <ul className="drawer-sub" role="list">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link to={s.path} {...(meta.path === s.path ? { 'aria-current': 'page' as const } : {})}>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <Link to="/internships/" {...currentProps(meta, 'internship')}>Internship &amp; Project Training</Link>
            </li>
            <li>
              <Link to="/recruitment/" {...currentProps(meta, 'recruitment')}>Recruitment Assistance</Link>
            </li>
            <li>
              <Link to="/contact/" {...currentProps(meta, 'contact')}>Contact</Link>
            </li>
          </ul>
        </nav>
        <WhatsAppButton block>Chat on WhatsApp</WhatsAppButton>
      </div>
    </div>
  );
}
