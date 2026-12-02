import { ButtonLink, WhatsAppButton } from '../components/Buttons';
import { ServiceCardGrid } from '../components/Cards';
import { pages } from '../config/pages';
import { programmes, services } from '../config/services';
import { CtaSection, PageHero, SectionHead } from '../sections/PageSections';

const engagement = [
  { title: 'Discuss', text: 'Share your requirement on WhatsApp or through the enquiry form. We ask questions to understand the scope.' },
  { title: 'Written proposal', text: 'You receive a written scope, timeline, estimate and assumptions to review before anything is agreed.' },
  { title: 'Build in phases', text: 'Work proceeds in agreed phases with regular reviews, so you can see progress and give feedback.' },
  { title: 'Handover & support', text: 'Launch, documentation and access handover, with optional maintenance on agreed terms.' },
];

export function ServicesPage() {
  const meta = pages.services;
  return (
    <>
      <PageHero
        meta={meta}
        eyebrow="Services"
        title={
          <>
            Technology services for <span className="grad-text">every stage of growth</span>
          </>
        }
        lead="Six focused service areas, plus programmes for students and organisations. Every engagement starts with understanding your requirement."
      />

      <section className="section section-tight" aria-labelledby="svc-title">
        <div className="container">
          <SectionHead eyebrow="Core services" id="svc-title" title="What we can build and support" />
          <ServiceCardGrid cards={services} columns={3} />
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="prog-title">
        <div className="container">
          <SectionHead eyebrow="Programmes" id="prog-title" title="Learning and talent">
            Guided project experience for students, and recruitment support for organisations, offered with transparent terms.
          </SectionHead>
          <ServiceCardGrid cards={programmes} columns={2} />
        </div>
      </section>

      <section className="section" id="engagement" aria-labelledby="eng-title">
        <div className="container">
          <SectionHead eyebrow="How engagements work" id="eng-title" title="Clear terms from the first conversation" />
          <ol className="steps-grid" role="list">
            {engagement.map((s, i) => (
              <li className="step-card reveal" key={s.title}>
                <span className="step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="fine-print reveal">
            Pricing is project-specific and is shared only in a written proposal. No fixed packages or prices are published on this
            website.
          </p>
        </div>
      </section>

      <CtaSection
        title="Not sure which service fits?"
        actions={
          <>
            <WhatsAppButton>Chat on WhatsApp</WhatsAppButton>
            <ButtonLink to="/contact/" variant="ghost">
              Use the enquiry form
            </ButtonLink>
          </>
        }
      >
        Describe your goal in a few lines and we will help you work out the right approach.
      </CtaSection>
    </>
  );
}
