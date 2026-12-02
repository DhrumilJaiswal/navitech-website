import { Icon } from '../components/Icon';
import { ButtonLink, WhatsAppButton } from '../components/Buttons';
import { ServiceCardGrid, type ValueItem } from '../components/Cards';
import { allCards } from '../config/services';
import { business, locationShort, whatsapp } from '../config/site';
import { HomeHero } from '../sections/HomeHero';
import { CtaSection, SectionHead } from '../sections/PageSections';
import { ProcessTimeline } from '../sections/ProcessTimeline';
import { RegistrationCards } from '../sections/Registration';
import { asset } from '../services/links';
import type { IconName } from '../types';

const identity: { icon: IconName; text: string }[] = [
  { icon: 'i-shield', text: 'GST Registered Business' },
  { icon: 'i-badge', text: 'Udyam / MSME Registered Enterprise' },
  { icon: 'i-user', text: 'Sole Proprietorship' },
  { icon: 'i-pin', text: locationShort },
];

const commitments: ValueItem[] = [
  { icon: 'i-target', title: 'Requirement-focused approach', text: 'We start by understanding your process, users and goals before suggesting any technology.' },
  { icon: 'i-layers', title: 'Practical and scalable solutions', text: 'The simplest solution that works today, structured so it can grow with you tomorrow.' },
  { icon: 'i-chat', title: 'Clear communication', text: 'Plain-language updates, written scope and no surprises about what is being built.' },
  { icon: 'i-check-circle', title: 'Quality-conscious development', text: 'Readable code, testing at each stage and attention to accessibility and security.' },
  { icon: 'i-eye', title: 'Transparent engagement', text: 'Estimates, assumptions, ownership and terms agreed in writing before work begins.' },
  { icon: 'i-refresh', title: 'Ongoing improvement', text: 'We keep learning, refining our methods and improving solutions after launch.' },
];

export function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="identity" aria-label="Business identity">
        <div className="container">
          <ul className="identity-list" role="list">
            {identity.map((it) => (
              <li key={it.text}>
                <Icon name={it.icon} />
                <span>{it.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="expertise" aria-labelledby="expertise-title">
        <div className="container">
          <SectionHead
            eyebrow="Our expertise"
            id="expertise-title"
            title={
              <>
                Digital services shaped around <span className="grad-text">your requirements</span>
              </>
            }
          >
            Eight focused areas, one goal: practical technology that fits the way your organisation works.
          </SectionHead>
          <ServiceCardGrid cards={allCards} />
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="why-title">
        <div className="container why">
          <div className="why-intro reveal">
            <p className="eyebrow">Why NAVITECH</p>
            <h2 id="why-title">Commitments we bring to every engagement</h2>
            <p className="lead-muted">
              We are a new business, so we would rather tell you how we intend to work than make claims we cannot yet support.
              These are the principles we hold ourselves to.
            </p>
            <div className="orbit" aria-hidden="true">
              <div className="orbit-ring r1" />
              <div className="orbit-ring r2" />
              <div className="orbit-ring r3" />
              <img className="orbit-core" src={asset('/assets/brand/navitech-logo-mark.png')} alt="" width={96} height={96} loading="lazy" />
              <span className="orbit-dot d1" />
              <span className="orbit-dot d2" />
              <span className="orbit-dot d3" />
            </div>
          </div>
          <ul className="value-grid" role="list">
            {commitments.map((v) => (
              <li className="value-card reveal" key={v.title}>
                <Icon name={v.icon} />
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessTimeline />

      <section className="section section-alt" id="registration" aria-labelledby="reg-title">
        <div className="container">
          <SectionHead eyebrow="Registration" id="reg-title" title="A registered Indian business">
            {business.name} is a {business.constitution} registered under GST and Udyam (MSME). These identifiers can be verified on
            the respective official portals.
          </SectionHead>
          <RegistrationCards />
        </div>
      </section>

      <CtaSection
        eyebrow="Let's talk"
        title="Have a Project in Mind?"
        actions={
          <>
            <WhatsAppButton size="lg">Chat on WhatsApp</WhatsAppButton>
            <ButtonLink to="/contact/" variant="ghost" size="lg">
              Send a detailed enquiry
            </ButtonLink>
          </>
        }
      >
        Tell us what you are planning. Tap below to open WhatsApp with a ready-to-send message to {whatsapp.display}.
      </CtaSection>
    </>
  );
}
