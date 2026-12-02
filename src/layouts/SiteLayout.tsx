import { Outlet, useLocation } from 'react-router';
import { FloatingActions, Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { metaForPath } from '../config/pages';
import { useNavigationFocus, usePageMeta, useReveal } from '../hooks/usePageEffects';

/** Skip link, header, main content, footer and floating buttons, shared by every page. */
export function SiteLayout() {
  const { pathname } = useLocation();
  const meta = metaForPath(pathname);
  usePageMeta(meta);
  useNavigationFocus();
  useReveal(pathname);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header meta={meta} />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer meta={meta} />
      <FloatingActions />
    </>
  );
}
