import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { services } from '../config/services';
import type { NavKey, PageMeta } from '../types';
import { BrandLink } from './Brand';
import { Icon } from './Icon';
import { MobileDrawer } from './MobileDrawer';

interface HeaderProps {
  meta: PageMeta;
}

/** aria-current="page" for the link of the current page. */
export function currentProps(meta: PageMeta, key: NavKey | 'services-overview') {
  const on = key !== '' && (meta.nav === key || meta.subnav === key);
  return on ? ({ 'aria-current': 'page' } as const) : {};
}

const desktopQuery = '(min-width: 981px) and (hover: hover)';

/** Services dropdown: click, keyboard (arrows, Home, End, Escape) and hover on desktop. */
function ServicesMenu({ meta }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const itemRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const links = () => [...(panelRef.current?.querySelectorAll<HTMLAnchorElement>('a') ?? [])];

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!itemRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => {
      document.removeEventListener('click', onDocClick);
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  // Close after navigating to a page from the menu.
  useEffect(() => setOpen(false), [meta.path]);

  const onButtonKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => links()[0]?.focus());
    }
  };
  const onPanelKey = (e: KeyboardEvent) => {
    const list = links();
    const i = list.indexOf(document.activeElement as HTMLAnchorElement);
    const go = (n: number) => {
      e.preventDefault();
      list[n]?.focus();
    };
    if (e.key === 'ArrowDown') go((i + 1) % list.length);
    if (e.key === 'ArrowUp') go((i - 1 + list.length) % list.length);
    if (e.key === 'Home') go(0);
    if (e.key === 'End') go(list.length - 1);
  };
  const onItemKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && open) {
      setOpen(false);
      buttonRef.current?.focus();
    }
  };

  return (
    <li
      ref={itemRef}
      className={`has-menu${open ? ' is-open' : ''}`}
      onKeyDown={onItemKey}
      onBlur={(e) => {
        if (!itemRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      onMouseEnter={() => {
        if (!window.matchMedia(desktopQuery).matches) return;
        window.clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onMouseLeave={() => {
        if (!window.matchMedia(desktopQuery).matches) return;
        closeTimer.current = window.setTimeout(() => setOpen(false), 160);
      }}
    >
      <button
        ref={buttonRef}
        className={`nav-link menu-btn${meta.nav === 'services' ? ' is-active' : ''}`}
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onButtonKey}
      >
        Services
        <Icon name="i-chevron" className="icon chevron" />
      </button>
      <div className="mega" id="services-menu" ref={panelRef} onKeyDown={onPanelKey}>
        <ul className="mega-grid" role="list">
          {services.map((s) => (
            <li key={s.slug}>
              <Link className="mega-link" to={s.path} {...(meta.path === s.path ? { 'aria-current': 'page' as const } : {})}>
                <Icon name={s.icon} />
                <span>
                  <strong>{s.title}</strong>
                  <small>{s.menu}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link className="mega-all" to="/services/" {...currentProps(meta, 'services-overview')}>
          View all services <Icon name="i-arrow" />
        </Link>
      </div>
    </li>
  );
}

/** Sticky header: translucent after scrolling, desktop navigation, mobile drawer. */
export function Header({ meta }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      setScrolled(window.scrollY > 12);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} data-header>
        <div className="container header-inner">
          <BrandLink />

          <nav className="primary-nav" aria-label="Primary">
            <ul className="nav-list" role="list">
              <li>
                <Link className="nav-link" to="/" {...currentProps(meta, 'home')}>
                  Home
                </Link>
              </li>
              <li>
                <Link className="nav-link" to="/about/" {...currentProps(meta, 'about')}>
                  About
                </Link>
              </li>
              <ServicesMenu meta={meta} />
              <li>
                <Link className="nav-link" to="/internships/" {...currentProps(meta, 'internship')}>
                  Internship
                </Link>
              </li>
              <li>
                <Link className="nav-link" to="/contact/" {...currentProps(meta, 'contact')}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="header-actions">
            <Link className="btn btn-primary btn-sm header-cta" to="/contact/">
              Let&apos;s Talk
            </Link>
            <button
              ref={burgerRef}
              className="burger"
              type="button"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <span className="sr-only">Open menu</span>
              <span className="burger-lines" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer meta={meta} open={drawerOpen} onClose={closeDrawer} returnFocusTo={burgerRef} />
    </>
  );
}
