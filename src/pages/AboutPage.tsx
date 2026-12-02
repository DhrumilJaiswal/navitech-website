import { EmailLink, ButtonLink, WhatsAppButton } from '../components/Buttons';
import { ValueGrid, type ValueItem } from '../components/Cards';
import { Icon } from '../components/Icon';
import { pages } from '../config/pages';
import { addressLines, business, whatsapp } from '../config/site';
import { CtaSection, PageHero, SectionHead } from '../sections/PageSections';
import { asset } from '../services/links';

const values: ValueItem[] = [
  { icon: 'i-spark', title: 'Innovation', text: 'Exploring better ways to solve problems, using modern tools where they add real value.' },
  { icon: 'i-shield', title: 'Integrity', text: 'Honest communication about what we can do, what it will take and what it will cost.' },
  { icon: 'i-check-circle', title: 'Quality', text: 'Careful design, clean code, thorough testing and attention to accessibility and security.' },
  { icon: 'i-eye', title: 'Transparency', text: 'Clear scope, written terms and visible progress throughout every engagement.' },
  { icon: 'i-people', title: 'Customer focus', text: 'Solutions shaped around your users, your process and your goals, not ours.' },
  { icon: 'i-refresh', title: 'Continuous improvement', text: 'Learning from every step and refining both our methods and our solutions.' },
];

export function AboutPage() {
  const meta = pages.about;
  return (
    <>
      <PageHero
        meta={meta}
        eyebrow="About us"
        title={
          <>
            Technology with <span className="grad-text">clarity and integrity</span>
          </>
        }
        lead={`${business.name} is a newly established IT services proprietorship based in ${business.address.city}, ${business.address.region}, focused on software, ERP, website, application, cloud and IT consulting services.`}
      />

      <section className="section section-tight" aria-labelledby="who-title">
        <div className="container split split-center">
          <div className="reveal">
            <p className="eyebrow">Who we are</p>
            <h2 id="who-title">A new IT services business, built on a clear purpose</h2>
            <p className="lead-muted">
              We set up {business.name} to help businesses and organisations use technology in a practical, well-planned way. Our
              focus is on understanding requirements properly, recommending what genuinely fits, and building solutions that are
              reliable, accessible and easy to maintain.
            </p>
            <p className="lead-muted">
              As a newly established business, we have not yet begun commercial operations, so you will not find client logos,
              testimonials or project counts here. We will share real work only once it exists. What we can offer today is a
              transparent process and a commitment to doing the job properly.
            </p>
          </div>
          <div className="brand-panel reveal">
            <img src={asset('/assets/brand/navitech-logo-mark.png')} alt="NAVITECH TECHNOLOGIES logo mark" width={192} height={192} loading="lazy" />
          </div>
        </div>
        <div className="container">
          <figure className="banner-figure reveal">
            <div className="banner-frame">
              <picture>
                <source srcSet={asset('/assets/brand/navitech-banner.webp')} type="image/webp" />
                <img
                  src={asset('/assets/brand/navitech-banner.jpg')}
                  width={1600}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  alt="NAVITECH TECHNOLOGIES banner with the logo, the tagline Technology. Innovation. Growth., and six service areas: Software and ERP Development; Website and Mobile Applications; SaaS and Cloud Products; Government IT Projects and Tenders; Internship and Recruitment Services; IT Consulting and Maintenance."
                />
              </picture>
            </div>
            <figcaption>Our focus areas at a glance.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="vm-title">
        <div className="container">
          <h2 className="sr-only" id="vm-title">
            Vision and mission
          </h2>
          <div className="vm-grid">
            <article className="vm-card reveal">
              <Icon name="i-eye" />
              <p className="eyebrow">Our vision</p>
              <h3>To become a trusted technology partner for growing businesses and organisations</h3>
              <p>We want to be known for thoughtful, dependable digital solutions that create lasting value, delivered with honesty and care.</p>
            </article>
            <article className="vm-card reveal">
              <Icon name="i-target" />
              <p className="eyebrow">Our mission</p>
              <h3>To deliver practical, secure and scalable technology that solves real problems</h3>
              <p>We aim to understand each requirement deeply, communicate clearly, build with quality, and support solutions long after launch.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="container">
          <SectionHead eyebrow="Core values" id="values-title" title="What guides our work" />
          <ValueGrid items={values} columns={3} />
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="details-title">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">Business details</p>
            <h2 id="details-title">Proprietorship information</h2>
            <p className="lead-muted">
              {business.name} is a {business.constitution} owned by {business.proprietor}. The registration identifiers below can be
              verified on the official GST and Udyam portals.
            </p>
          </div>
          <dl className="dl-card reveal">
            <div className="dl-row"><dt>Business name</dt><dd>{business.name}</dd></div>
            <div className="dl-row"><dt>Constitution</dt><dd>{business.constitution}</dd></div>
            <div className="dl-row"><dt>Proprietor</dt><dd>{business.proprietor}</dd></div>
            <div className="dl-row"><dt>Business activity</dt><dd>{business.activity}</dd></div>
            <div className="dl-row">
              <dt>Business address</dt>
              <dd>
                {addressLines[0]}
                <br />
                {addressLines[1]}
              </dd>
            </div>
            <div className="dl-row"><dt>GSTIN</dt><dd className="mono">{business.gstin}</dd></div>
            <div className="dl-row"><dt>Udyam / MSME Registration No.</dt><dd className="mono">{business.udyam}</dd></div>
            <div className="dl-row"><dt>Email</dt><dd><EmailLink /></dd></div>
          </dl>
        </div>
      </section>

      <CtaSection
        title="Let's start with a conversation"
        actions={
          <>
            <WhatsAppButton>Chat on WhatsApp</WhatsAppButton>
            <ButtonLink to="/services/" variant="ghost">
              Explore our services
            </ButtonLink>
          </>
        }
      >
        Tell us about your organisation and what you would like to achieve. WhatsApp opens with a prefilled message to {whatsapp.display}.
      </CtaSection>
    </>
  );
}
