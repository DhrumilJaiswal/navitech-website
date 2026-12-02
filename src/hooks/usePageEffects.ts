import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { headData } from '../services/seo';
import type { PageMeta } from '../types';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

function setMeta(selector: string, attr: string, value: string | null, create: () => HTMLElement) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (value === null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = create();
    document.head.append(el);
  }
  el.setAttribute(attr, value);
}

/** Keeps <title>, description, canonical, robots, Open Graph, Twitter tags and the body class in step after client-side navigation. */
export function usePageMeta(meta: PageMeta) {
  useEffect(() => {
    const h = headData(meta);
    document.title = h.title;
    const named = (name: string) => () => Object.assign(document.createElement('meta'), { name });
    const prop = (p: string) => () => {
      const m = document.createElement('meta');
      m.setAttribute('property', p);
      return m;
    };
    setMeta('meta[name="description"]', 'content', h.description, named('description'));
    setMeta('meta[name="robots"]', 'content', h.robots, named('robots'));
    setMeta('link[rel="canonical"]', 'href', h.canonical, () => Object.assign(document.createElement('link'), { rel: 'canonical' }));
    setMeta('meta[property="og:title"]', 'content', h.title, prop('og:title'));
    setMeta('meta[property="og:description"]', 'content', h.description, prop('og:description'));
    setMeta('meta[property="og:url"]', 'content', h.ogUrl, prop('og:url'));
    setMeta('meta[name="twitter:title"]', 'content', h.title, named('twitter:title'));
    setMeta('meta[name="twitter:description"]', 'content', h.description, named('twitter:description'));
    document.body.className = [meta.bodyClass, document.body.classList.contains('drawer-open') ? 'drawer-open' : '']
      .filter(Boolean)
      .join(' ');
  }, [meta]);
}

/**
 * After client-side navigation: scroll to the #hash target or to the top, and move focus to the main
 * content so keyboard and screen-reader users start on the new page. Nothing happens on first load.
 */
export function useNavigationFocus() {
  const { pathname, hash, key } = useLocation();
  const first = useRef(true);
  useIsoLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
    // Next frame: the mobile drawer must close (and un-inert the page) before focus can move into <main>.
    const frame = requestAnimationFrame(() => document.getElementById('main')?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);
}

/**
 * Scroll reveal: elements with .reveal that start below the fold fade in when they scroll into view
 * (siblings are staggered a little). Elements already on screen are never hidden, so nothing flickers.
 * Re-runs for each page. Skipped for reduced motion.
 */
export function useReveal(pathname: string) {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add('reveal-in');
          el.classList.remove('reveal-pending');
          io.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    const els = [...document.querySelectorAll<HTMLElement>('#main .reveal:not(.reveal-in)')];
    els.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        const index = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
        el.style.transitionDelay = `${Math.min(index, 6) * 70}ms`;
        el.classList.add('reveal-pending');
        io.observe(el);
      }
    });
    return () => {
      io.disconnect();
      // Leave nothing hidden if the page is left before an element was revealed.
      els.forEach((el) => el.classList.remove('reveal-pending'));
    };
  }, [pathname]);
}
