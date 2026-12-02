import { Link } from 'react-router';
import { ButtonLink, WhatsAppButton } from '../components/Buttons';
import { ApproachList, FaqList, Notice, OfferGrid, ServiceCardGrid } from '../components/Cards';
import { Icon } from '../components/Icon';
import { servicePageMeta } from '../config/pages';
import { relatedServices } from '../config/services';
import { CtaSection, PageHero, SectionHead } from '../sections/PageSections';
import type { ServiceDetail } from '../types';

/** One template for the six service pages (/services/<slug>/). */
export function ServiceDetailPage({ service: s }: { service: ServiceDetail }) {
  const meta = servicePageMeta.find((m) => m.path === s.path)!;
  return (
    <>
      <PageHero
        meta={meta}
        icon={s.icon}
        title={s.title}
        lead={s.lead}
        actions={
          <>
            <WhatsAppButton topic={s.wa}>Discuss on WhatsApp</WhatsAppButton>
            <ButtonLink to="#offerings" variant="ghost">
              What we offer
            </ButtonLink>
          </>
        }
      />

      <section className="section section-tight" aria-labelledby="overview-title">
        <div className="container split split-center">
          <div className="reveal">
            <p className="eyebrow">Overview</p>
            <h2 id="overview-title">Built around your requirement</h2>
            <p className="lead-muted">{s.intro}</p>
          </div>
          <div className="suited-card reveal">
            <h3>This service may suit</h3>
            <ul className="check-list" role="list">
              {s.suited.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="offerings" aria-labelledby="offer-title">
        <div className="container">
          <SectionHead eyebrow="What we offer" id="offer-title" title={`Capabilities in ${s.title}`}>
            Each engagement is scoped to your needs. The areas below describe what we can plan, build and support.
          </SectionHead>
          <OfferGrid items={s.offerings} />
          {s.note && (
            <Notice warn reveal>
              <p>
                <strong>Important:</strong> {s.note}
              </p>
            </Notice>
          )}
        </div>
      </section>

      <section className="section" aria-labelledby="approach-title">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">Our approach</p>
            <h2 id="approach-title">How we work on it</h2>
            <p className="lead-muted">
              Every project follows our five-step approach: understand, plan, develop, validate, then deploy and support. For this
              service, we pay particular attention to the points on the right.
            </p>
            <Link className="text-link" to="/services/#engagement">
              See how engagements work <Icon name="i-arrow" />
            </Link>
          </div>
          <ApproachList items={s.approach} />
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="faq-title">
        <div className="container narrow">
          <SectionHead eyebrow="FAQ" id="faq-title" title="Common questions" />
          <FaqList faqs={s.faqs} />
        </div>
      </section>

      <section className="section" aria-labelledby="related-title">
        <div className="container">
          <SectionHead eyebrow="Explore more" id="related-title" title="Related services" />
          <ServiceCardGrid cards={relatedServices(s.slug)} columns={3} />
        </div>
      </section>

      <CtaSection
        title="Have a requirement in mind?"
        actions={
          <>
            <WhatsAppButton topic={s.wa}>Chat on WhatsApp</WhatsAppButton>
            <ButtonLink to="/contact/" variant="ghost">
              Use the enquiry form
            </ButtonLink>
          </>
        }
      >
        Share a few details on WhatsApp and we will get back to you to understand your needs. A prefilled message opens in WhatsApp,
        and nothing is sent until you tap Send.
      </CtaSection>
    </>
  );
}
