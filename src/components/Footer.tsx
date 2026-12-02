import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { services } from '../config/services';
import { addressLines, business, whatsapp } from '../config/site';
import type { PageMeta } from '../types';
import { BrandLink, Tagline } from './Brand';
import { EmailLink, WhatsAppTextLink } from './Buttons';
import { currentProps } from './Header';
import { Icon } from './Icon';

/** Year in the copyright line: the build year in the static HTML, the visitor's current year after loading. */
function useCurrentYear() {
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return year;
}

export function Footer({ meta }: { meta: PageMeta }) {
  const year = useCurrentYear();
  return (
    <footer className="site-footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="container footer-grid">
        <div className="footer-brand">
          <BrandLink />
          <span className="brand-bar" aria-hidden="true" />
          <p className="footer-tagline">
            <Tagline />
          </p>
          <p className="footer-about">
            A newly established IT services proprietorship focused on software, ERP, websites, mobile applications, cloud
            solutions and IT consulting.
          </p>
          <ul className="footer-contact" role="list">
            <li>
              <Icon name="i-pin" />
              <address className="footer-address">
                {addressLines[0]}
                <br />
                {addressLines[1]}
              </address>
            </li>
            <li>
              <Icon name="i-whatsapp" />
              <WhatsAppTextLink srSuffix=" on WhatsApp (opens in a new tab)">{whatsapp.display}</WhatsAppTextLink>
            </li>
            <li>
              <Icon name="i-mail" />
              <EmailLink />
            </li>
          </ul>
        </div>

        <nav className="footer-col" aria-labelledby="footer-services">
          <h2 className="footer-title" id="footer-services">
            Services
          </h2>
          <ul role="list">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={s.path}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer-col" aria-labelledby="footer-company">
          <h2 className="footer-title" id="footer-company">
            Company
          </h2>
          <ul role="list">
            <li><Link to="/about/">About Us</Link></li>
            <li><Link to="/services/">All Services</Link></li>
            <li><Link to="/internships/">Internship &amp; Project Training</Link></li>
            <li><Link to="/recruitment/">Recruitment Assistance</Link></li>
            <li><Link to="/contact/">Contact Us</Link></li>
          </ul>
        </nav>

        <div className="footer-col">
          <h2 className="footer-title">Registration</h2>
          <dl className="footer-reg">
            <div><dt>Constitution</dt><dd>{business.constitution}</dd></div>
            <div><dt>Proprietor</dt><dd>{business.proprietor}</dd></div>
            <div><dt>GSTIN</dt><dd className="mono">{business.gstin}</dd></div>
            <div><dt>Udyam / MSME</dt><dd className="mono">{business.udyam}</dd></div>
          </dl>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          &copy; <span data-year>{year}</span> {business.name}. All rights reserved.
        </p>
        <ul className="footer-legal" role="list">
          <li><Link to="/privacy-policy/" {...currentProps(meta, 'privacy')}>Privacy Policy</Link></li>
          <li><Link to="/terms/" {...currentProps(meta, 'terms')}>Terms &amp; Conditions</Link></li>
          <li><Link to="/disclaimer/" {...currentProps(meta, 'disclaimer')}>Disclaimer</Link></li>
        </ul>
        <p className="footer-note">
          GST and Udyam registration details are shown for business identification only and do not indicate any government
          endorsement.
        </p>
      </div>
    </footer>
  );
}

/** Floating WhatsApp button and back-to-top button. */
export function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      setVisible(window.scrollY > 600);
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

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    document.querySelector<HTMLElement>('.skip-link')?.focus({ preventScroll: true });
  };

  return (
    <>
      <a
        className="wa-fab"
        href={`https://wa.me/${whatsapp.number}?text=${encodeURIComponent(whatsapp.messages.general)}`}
        target="_blank"
        rel="noopener"
        aria-label={`Chat with ${business.name} on WhatsApp (opens in a new tab)`}
      >
        <Icon name="i-whatsapp" />
      </a>
      <button className={`to-top${visible ? ' is-visible' : ''}`} type="button" aria-label="Back to top" onClick={toTop}>
        <Icon name="i-up" />
      </button>
    </>
  );
}
