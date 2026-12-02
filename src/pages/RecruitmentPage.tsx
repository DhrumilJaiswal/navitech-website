import { ButtonLink, WhatsAppButton } from '../components/Buttons';
import { ApproachList, Notice, OfferGrid } from '../components/Cards';
import { pages } from '../config/pages';
import { business, whatsapp } from '../config/site';
import { CtaSection, PageHero, SectionHead } from '../sections/PageSections';

const forOrganisations = [
  { title: 'Requirement understanding', text: 'Clarifying the role, skills, experience level and working arrangements you need.' },
  { title: 'Candidate sourcing', text: "Identifying potential candidates who appear to match the role's stated requirements." },
  { title: 'Initial screening', text: 'Preliminary technical or profile screening to help you shortlist more efficiently.' },
  { title: 'Interview coordination', text: 'Scheduling and communication support between your team and shortlisted candidates.' },
  { title: 'Internship collaboration', text: 'Discussing structured internship or project-training collaborations with organisations.' },
];

const forCandidates = [
  { title: 'Profile guidance', text: 'Suggestions on presenting your skills, projects and learning clearly and honestly.' },
  { title: 'Skill direction', text: 'Pointers on practical skills relevant to the roles you are interested in.' },
  { title: 'Opportunity information', text: 'Where suitable openings exist, information on how to apply through the proper process.' },
];

export function RecruitmentPage() {
  const meta = pages.recruitment;
  return (
    <>
      <PageHero
        meta={meta}
        icon="i-people"
        title="Recruitment Assistance"
        lead="Support for organisations looking for technology talent, and guidance for candidates exploring early-career opportunities, offered with transparent terms."
        actions={<WhatsAppButton topic="recruitment">Discuss on WhatsApp</WhatsAppButton>}
      />

      <section className="section section-tight" aria-labelledby="org-title">
        <div className="container">
          <SectionHead eyebrow="For organisations" id="org-title" title="Help with finding suitable candidates">
            We can support parts of your hiring or internship-collaboration process, on terms agreed in writing.
          </SectionHead>
          <OfferGrid items={forOrganisations} />
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="cand-title">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">For candidates</p>
            <h2 id="cand-title">Guidance for early-career technology roles</h2>
            <p className="lead-muted">
              Students and early-career professionals can reach out to learn about the skills employers commonly look for and how to
              present their profile clearly.
            </p>
          </div>
          <ApproachList items={forCandidates} />
        </div>
      </section>

      <section className="section" aria-labelledby="terms-title">
        <div className="container narrow">
          <Notice warn reveal>
            <div>
              <h2 className="notice-title" id="terms-title">
                Important
              </h2>
              <p>
                {business.name} does not guarantee placement, employment, interviews or selection. Hiring decisions are made solely by
                the employing organisation. Any terms or charges, where applicable, are agreed in writing before an engagement begins.
              </p>
            </div>
          </Notice>
        </div>
      </section>

      <CtaSection
        title="Looking for talent or a collaboration?"
        actions={
          <>
            <WhatsAppButton topic="recruitment">Chat on WhatsApp</WhatsAppButton>
            <ButtonLink to="/contact/?interest=recruitment" variant="ghost">
              Use the enquiry form
            </ButtonLink>
          </>
        }
      >
        Tell us about the role or collaboration you have in mind. WhatsApp opens with a prefilled message to {whatsapp.display}.
      </CtaSection>
    </>
  );
}
