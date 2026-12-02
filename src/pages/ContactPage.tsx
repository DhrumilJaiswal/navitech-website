import { EmailLink, WhatsAppTextLink } from '../components/Buttons';
import { EnquiryForm } from '../components/EnquiryForm';
import { Icon } from '../components/Icon';
import { pages } from '../config/pages';
import { addressLines, business, whatsapp } from '../config/site';
import { PageHero } from '../sections/PageSections';
import { telLink } from '../services/links';
import type { WaTopic } from '../types';

const topics: { topic: WaTopic; label: string }[] = [
  { topic: 'general', label: 'General enquiry' },
  { topic: 'software', label: 'Software / ERP project' },
  { topic: 'web', label: 'Website / web application' },
  { topic: 'mobile', label: 'Mobile application' },
  { topic: 'consulting', label: 'IT consulting / maintenance' },
  { topic: 'government', label: 'Government IT solution' },
  { topic: 'internship', label: 'Internship programme' },
  { topic: 'recruitment', label: 'Recruitment / internship collaboration' },
];

export function ContactPage() {
  const meta = pages.contact;
  return (
    <>
      <PageHero
        meta={meta}
        eyebrow="Contact us"
        title={
          <>
            Let&apos;s discuss <span className="grad-text">your requirement</span>
          </>
        }
        lead="WhatsApp is the quickest way to reach us. Choose a topic below or use the form to prepare a detailed message."
      />

      <section className="section section-tight" aria-labelledby="reach-title">
        <div className="container contact-layout">
          <div className="contact-info">
            <h2 className="h3" id="reach-title">
              Reach {business.name}
            </h2>
            <ul className="info-list" role="list">
              <li className="info-card reveal">
                <Icon name="i-whatsapp" />
                <div>
                  <p className="info-label">WhatsApp / Call</p>
                  <p className="info-value">
                    <WhatsAppTextLink srSuffix=" on WhatsApp (opens in a new tab)">{whatsapp.display}</WhatsAppTextLink>
                  </p>
                  <p className="info-meta">
                    <a href={telLink}>Call this number</a>
                  </p>
                </div>
              </li>
              <li className="info-card reveal">
                <Icon name="i-mail" />
                <div>
                  <p className="info-label">Email</p>
                  <p className="info-value">
                    <EmailLink />
                  </p>
                </div>
              </li>
              <li className="info-card reveal">
                <Icon name="i-pin" />
                <div>
                  <p className="info-label">Business address</p>
                  <address className="info-value">
                    {addressLines[0]}
                    <br />
                    {addressLines[1]}
                  </address>
                  <p className="info-meta">Meetings by prior appointment.</p>
                </div>
              </li>
              <li className="info-card reveal">
                <Icon name="i-shield" />
                <div>
                  <p className="info-label">Registration</p>
                  <p className="info-value small">
                    GSTIN: <span className="mono">{business.gstin}</span>
                  </p>
                  <p className="info-value small">
                    Udyam: <span className="mono">{business.udyam}</span>
                  </p>
                </div>
              </li>
            </ul>

            <h2 className="h3 topics-title" id="topics-title">
              Quick WhatsApp topics
            </h2>
            <ul className="topic-list" role="list" aria-labelledby="topics-title">
              {topics.map((t) => (
                <li key={t.topic}>
                  <WhatsAppTextLink topic={t.topic} srSuffix=" (opens WhatsApp in a new tab)">
                    {t.label}
                  </WhatsAppTextLink>
                </li>
              ))}
            </ul>
          </div>

          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
