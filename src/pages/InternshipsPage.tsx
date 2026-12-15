import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ButtonLink, WhatsAppButton } from '../components/Buttons';
import { ApproachList, FaqList, Notice, ValueGrid, type ValueItem } from '../components/Cards';
import { internship, internshipFaqs } from '../config/internship';
import { pages } from '../config/pages';
import { business, whatsapp } from '../config/site';
import { CtaSection, PageHero, SectionHead } from '../sections/PageSections';

const objectives: ValueItem[] = [
  { icon: 'i-target', title: 'Understand requirements', text: 'Learn how a problem is broken down into clear, testable requirements before any code is written.' },
  { icon: 'i-layers', title: 'Work through the lifecycle', text: 'Experience planning, development, testing and review on a structured project task.' },
  { icon: 'i-code', title: 'Use professional practices', text: 'Practise version control, documentation, code review and testing habits used in real teams.' },
  { icon: 'i-chat', title: 'Communicate your work', text: 'Present progress, explain decisions and respond to feedback with confidence.' },
];

const journey = [
  { title: 'Application', text: 'Share your interest, course and background on WhatsApp.' },
  { title: 'Eligibility discussion', text: 'We talk through your goals, availability and the programme terms so you can decide with full information.' },
  { title: 'Selection', text: 'Participation is confirmed only if the programme is a suitable fit for you.' },
  { title: 'Onboarding', text: 'You receive your schedule, guidelines and project brief. Joining documentation is issued at this stage, only after genuine selection and onboarding.' },
  { title: 'Participation & project work', text: 'You attend the programme and complete assigned learning and project tasks under guidance.' },
  { title: 'Evaluation', text: "Your work is reviewed against the programme's stated requirements." },
  { title: 'Completion documentation', text: 'A completion certificate is issued only after verified participation and successful completion of the programme requirements.' },
];

const commitments = [
  { title: 'No standalone documents', text: 'Joining letters and completion certificates are never sold or issued on their own.' },
  { title: 'Certificates reflect real work', text: 'Completion documentation requires verified participation, project work and evaluation.' },
  { title: 'No backdated or false records', text: 'We do not issue backdated documents, experience letters, relieving letters or employer references for work that did not happen.' },
  { title: 'Clear terms, no hidden charges', text: 'Any fee, schedule and refund or cancellation terms are stated in writing before you enrol.' },
];

const todayISO = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Programme facts that have a value. The cohort date disappears once it has passed (at build time and in the browser). */
function useProgrammeRows() {
  const cohortValid = internship.showCohortDate && /^\d{4}-\d{2}-\d{2}$/.test(internship.cohortDate);
  const [cohortCurrent, setCohortCurrent] = useState(cohortValid && internship.cohortDate >= __BUILD_DATE__);
  useEffect(() => {
    if (cohortValid && internship.cohortDate < todayISO()) setCohortCurrent(false);
  }, [cohortValid]);

  const rows: { label: string; value: string }[] = [];
  if (cohortCurrent) {
    const d = new Date(`${internship.cohortDate}T00:00:00`);
    rows.push({ label: 'Next cohort begins', value: d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) });
  }
  if (internship.showFee && /^\d+$/.test(internship.feeINR)) {
    const fee = `₹${Number(internship.feeINR).toLocaleString('en-IN')}`;
    rows.push({ label: 'Programme fee', value: internship.feeNote ? `${fee} ${internship.feeNote}` : fee });
  }
  rows.push(...internship.details.filter((d) => d.value.trim() !== ''));
  return rows;
}

export function InternshipsPage() {
  const meta = pages.internships;
  const rows = useProgrammeRows();
  const hasDetails = rows.length > 0;

  return (
    <>
      <PageHero
        meta={meta}
        eyebrow="Internship & Project Training · Hybrid · Gujarat"
        title={
          <>
            Hybrid Internship for <span className="grad-text">Final-Year Students</span>
          </>
        }
        lead="A guided, project-based hybrid internship, combining online and in-person sessions, for final-year and final-semester college students in Gujarat. Get hands-on exposure to how software is planned, built, tested and presented."
        actions={
          <>
            <WhatsAppButton topic="internship" srSuffix=" on WhatsApp (opens in a new tab)">
              Ask about the programme
            </WhatsAppButton>
            <ButtonLink to="#how-it-works" variant="ghost">
              How it works
            </ButtonLink>
          </>
        }
      />

      <section className="section section-tight" aria-labelledby="prog-details-title">
        <div className="container split split-center">
          <div className="reveal">
            <p className="eyebrow">Programme details</p>
            <h2 id="prog-details-title">What the programme offers</h2>
            <p className="lead-muted">
              The programme is a guided learning and project-training opportunity. Participants learn by working on structured
              project tasks under guidance. It is not employment, and participants are not paid. Whether a programme fee applies, and
              how much, is stated in writing before enrolment.
            </p>
            <p className="lead-muted">
              Its purpose is to build practical skills, so documentation is linked to genuine participation and is never sold
              separately.
            </p>
            <p className="lead-muted">
              Not sure whether a hybrid format suits you? Read our guide comparing{' '}
              <Link to={pages.guideInternshipModes.path}>online, offline and hybrid internships</Link>.
            </p>
          </div>
          <div className="reveal">
            {hasDetails ? (
              <>
                <dl className="dl-card">
                  {rows.map((r) => (
                    <div className="dl-row" key={r.label}>
                      <dt>{r.label}</dt>
                      <dd>{r.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="fine-print">
                  Duration, weekly schedule and programme terms, including any fee and refund or cancellation conditions, are shared in
                  writing before enrolment.
                </p>
              </>
            ) : (
              <Notice>
                <div>
                  <p>
                    <strong>Programme details are being finalised.</strong>
                  </p>
                  <p>
                    Learning tracks, duration, mode, schedule, mentor arrangements, evaluation method, fee and refund terms will be
                    published on this page once confirmed. Nothing is charged before these terms are shared with you in writing.
                  </p>
                  <p>To register your interest, message us on WhatsApp.</p>
                </div>
              </Notice>
            )}
          </div>
        </div>
      </section>

      {internship.showCourses && (
        <section className="section section-alt" id="who-can-apply" aria-labelledby="eligibility-title">
          <div className="container">
            <SectionHead eyebrow="Who can apply" id="eligibility-title" title="For final-year and final-semester students">
              The internship is open to students in their final year or final semester of these courses, from any college in
              Gujarat.
            </SectionHead>
            <ValueGrid items={internship.courses.map((c) => ({ icon: 'i-grad', title: c.title, text: c.description }))} columns={4} />
            <div className="hero-actions section-actions reveal">
              <WhatsAppButton topic="internship" srSuffix=" on WhatsApp (opens in a new tab)">
                Apply on WhatsApp
              </WhatsAppButton>
              <ButtonLink to="/contact/?interest=internship" variant="ghost">
                Use the enquiry form
              </ButtonLink>
            </div>
          </div>
        </section>
      )}

      <section className={internship.showCourses ? 'section' : 'section section-alt'} aria-labelledby="objectives-title">
        <div className="container">
          <SectionHead eyebrow="Learning objectives" id="objectives-title" title="Skills you work towards">
            The aim is real capability, built through guided practice and honest feedback.
          </SectionHead>
          <ValueGrid items={objectives} columns={4} />
        </div>
      </section>

      {internship.tracks.length > 0 && (
        <section className="section" aria-labelledby="tracks-title">
          <div className="container">
            <SectionHead eyebrow="Areas of interest" id="tracks-title" title="Confirmed learning tracks" />
            <ValueGrid items={internship.tracks.map((t) => ({ icon: 'i-code', title: t.title, text: t.description }))} columns={3} />
          </div>
        </section>
      )}

      <section className="section" id="how-it-works" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" id="how-title" title="A transparent path from application to completion">
            Every step involves genuine participation. Documents are issued only at the stage they belong to.
          </SectionHead>
          <ol className="journey" role="list">
            {journey.map((j, i) => (
              <li className="journey-step reveal" key={j.title}>
                <span className="journey-num" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{j.title}</h3>
                  <p>{j.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="commit-title">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">Our commitments</p>
            <h2 id="commit-title">Integrity is part of the programme</h2>
            <p className="lead-muted">Documents should reflect what a student genuinely did. These rules apply to every participant, without exception.</p>
            <p className="lead-muted">
              Whichever programme you choose, our guide on{' '}
              <Link to={pages.guideGenuineInternship.path}>how to identify a genuine internship</Link> can help you check it first.
            </p>
          </div>
          <ApproachList items={commitments} />
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="container narrow">
          <SectionHead eyebrow="FAQ" id="faq-title" title="Questions students often ask" />
          <Notice warn reveal>
            <p>
              <strong>Academic recognition:</strong> each college or university decides for itself whether to accept a programme for
              credit, internship requirements or attendance. {business.name} does not guarantee approval, academic credit, attendance
              or class exemption, NOC or relieving clearance. Please check your institution&apos;s rules before applying. Our{' '}
              <Link to={pages.guideFinalSemester.path}>final-semester internship guide</Link> lists what to confirm with your college.
            </p>
          </Notice>
          <FaqList faqs={internshipFaqs} />
        </div>
      </section>

      <CtaSection
        title="Interested in the programme?"
        actions={
          <>
            <WhatsAppButton topic="internship" size="lg">
              Ask on WhatsApp
            </WhatsAppButton>
            <ButtonLink to="/contact/?interest=internship" variant="ghost" size="lg">
              Use the enquiry form
            </ButtonLink>
          </>
        }
      >
        Message us on WhatsApp at {whatsapp.display} to ask questions or register your interest. A prefilled message opens in WhatsApp,
        and nothing is sent until you tap Send.
      </CtaSection>
    </>
  );
}
