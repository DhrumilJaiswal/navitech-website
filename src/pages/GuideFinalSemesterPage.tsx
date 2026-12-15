import { Link } from 'react-router';
import { ButtonLink, WhatsAppButton } from '../components/Buttons';
import { Notice } from '../components/Cards';
import { internship } from '../config/internship';
import { pages } from '../config/pages';
import { business } from '../config/site';
import { GuideByline } from '../sections/Guide';
import { PageHero } from '../sections/PageSections';

const meta = pages.guideFinalSemester;
const modesGuide = pages.guideInternshipModes.path;

const trackList = internship.tracks.map((t) => t.title);
const tracksText = `${trackList.slice(0, -1).join(', ')} and ${trackList[trackList.length - 1]}`;

/** What to confirm with the college before applying. General guidance: every college sets its own rules. */
const collegeChecks = [
  { title: 'Is an internship required?', text: 'Whether it is compulsory for your course, optional, or one of several options such as a project.' },
  { title: 'Accepted mode', text: 'Whether online, offline (in-office) or hybrid internships are accepted.' },
  { title: 'Duration and hours', text: 'Any minimum duration, weekly hours or attendance your college expects.' },
  { title: 'Dates', text: 'The period in which the internship must take place, and when documents must be submitted.' },
  { title: 'Type of organisation', text: 'Whether the college has rules about the kind of organisation or work it accepts.' },
  { title: 'Documents', text: 'Which letters, attendance or progress records, certificate and report format it needs.' },
  { title: 'Approval', text: 'Whether a faculty guide or the department must approve the internship before you start.' },
  { title: 'Project and report', text: 'Whether the internship project can count towards your final-year project or report.' },
];

const questions = [
  'What exactly will I work on, and will I complete a project of my own?',
  'Who will guide me, how often will we meet, and how will my work be reviewed?',
  'Is the internship online, offline or hybrid? If there are in-person sessions, where and how often?',
  'What is the duration and the expected weekly time commitment?',
  'Is there a stipend?',
  'Is there any fee? If so, how much is it, what does it cover, and what are the refund or cancellation terms?',
  'Will I receive all of these terms in writing before I enrol?',
  'Which documents will I receive, when, and on what conditions?',
  'Can the documents follow my college’s format or requirements?',
  'How are exams, viva dates and project submissions handled if they clash with sessions?',
];

const mistakes = [
  {
    title: 'Enrolling before checking college rules',
    text: 'An internship your college does not accept can cost you time, and possibly money, in your busiest semester.',
  },
  {
    title: 'Leaving it too late',
    text: 'Searching, applying and getting approvals all take time. Start before the semester gets busy.',
  },
  {
    title: 'Choosing on the certificate alone',
    text: 'A certificate matters less than what you actually built and can explain in an interview or viva.',
  },
  {
    title: 'Relying on verbal promises',
    text: 'If duration, schedule, stipend or fee terms are only spoken, ask for them in writing before you commit.',
  },
  {
    title: 'Confusing “unpaid” with “no fee”',
    text: 'Unpaid means there is no stipend. It does not tell you whether a fee applies, so ask about both separately.',
  },
  {
    title: 'Accepting shortcuts',
    text: 'Avoid any offer of backdated letters or certificates without real work. Colleges and employers may check.',
  },
  {
    title: 'Overcommitting around exams',
    text: 'Plan the internship around exams, practicals and submissions instead of hoping they will not clash.',
  },
  {
    title: 'Not keeping records',
    text: 'Save your offer, joining letter, emails, progress notes and project files. You may need them for your report.',
  },
];

export function GuideFinalSemesterPage() {
  const article = meta.article!;
  return (
    <>
      <PageHero
        meta={meta}
        eyebrow="Guide · Final semester"
        title={article.headline}
        lead="A practical guide for final-year and final-semester students in Gujarat: how to find an internship, check that your college will accept it, and choose one that is worth your time."
      />

      <section className="section section-tight">
        <article className="container prose guide" aria-labelledby="page-title">
          <GuideByline article={article} />

          <p>
            The final semester is a demanding time to look for an internship. You are balancing classes, exams, a project and placement
            preparation, and the internship you choose may need to satisfy your college as well as teach you something useful. This guide
            walks through the process step by step, from checking your college&apos;s rules to asking the right questions before you
            enrol.
          </p>

          <Notice>
            <p>
              <strong>Start here:</strong> before you apply anywhere, find out exactly what your college requires from a final-semester
              internship. Every college sets its own rules, and an internship that does not meet them may not count.
            </p>
          </Notice>

          <h2 id="college">Step 1: Check your college&apos;s internship requirements</h2>
          <p>
            Your college, not the organisation, decides whether an internship counts towards your course. Checking first protects you from
            spending your final semester on an internship that is later rejected, and helps you ask organisations the right questions.
            Speak to your department, faculty guide or training and placement cell, and confirm the following:
          </p>
          <dl className="guide-checks">
            {collegeChecks.map((c) => (
              <div key={c.title}>
                <dt>{c.title}</dt>
                <dd>{c.text}</dd>
              </div>
            ))}
          </dl>
          <p>
            If you are unsure whether your college accepts remote or mixed formats, our guide to{' '}
            <Link to={modesGuide}>online, offline and hybrid internships</Link> explains how each works. Wherever possible, keep your
            college&apos;s answers in writing, such as an email or a circular, so you can refer back to them later.
          </p>

          <h2 id="goals">Step 2: Decide what you want from the internship</h2>
          <p>Knowing what you want makes it easier to shortlist organisations and say no to poor offers. Think about:</p>
          <ul>
            <li>
              <strong>The skill area:</strong> for example web development, software and business applications, or mobile apps.
            </li>
            <li>
              <strong>The outcome:</strong> a project you can explain, material for your final-year report, and work you can show to
              future employers.
            </li>
            <li>
              <strong>The format:</strong> online, offline or hybrid, depending on where you live, your timetable and{' '}
              <Link to={`${modesGuide}#choose`}>how you learn best</Link>.
            </li>
            <li>
              <strong>Your timetable:</strong> when you are realistically available around lectures, exams and submissions.
            </li>
          </ul>

          <h2 id="find">Step 3: Know where to look</h2>
          <ul>
            <li>
              <strong>Your college:</strong> the training and placement cell, department notice boards and faculty often hear about
              opportunities first.
            </li>
            <li>
              <strong>Seniors and alumni:</strong> students who completed internships last year can tell you what the work was really
              like.
            </li>
            <li>
              <strong>Organisations directly:</strong> many IT companies list internships or training programmes on their own websites.
            </li>
            <li>
              <strong>Internship portals and professional networks:</strong> useful for finding openings, but always verify the
              organisation independently.
            </li>
            <li>
              <strong>Local IT businesses:</strong> companies in your city may welcome a well-written enquiry even if they have not
              advertised.
            </li>
          </ul>
          <p>
            When you apply, keep it simple: a one-page CV, a short list of projects with links to your code if you have them, and a brief
            message saying which area you are interested in and when you are available.
          </p>

          <h2 id="evaluate">Step 4: Evaluate each opportunity</h2>
          <p>Before you say yes, check each opportunity against these points:</p>
          <ul>
            <li>
              <strong>Real work:</strong> you will complete actual tasks or a project, not only watch recorded lessons.
            </li>
            <li>
              <strong>Guidance:</strong> a named person guides you and reviews your work regularly.
            </li>
            <li>
              <strong>Written terms:</strong> duration, schedule, any stipend and any fee are stated in writing before you enrol.
            </li>
            <li>
              <strong>Honest documents:</strong> letters and certificates reflect your real dates and work.
            </li>
            <li>
              <strong>College fit:</strong> the mode, timing and documents match what your college told you in Step 1.
            </li>
            <li>
              <strong>A verifiable organisation:</strong> its business details, address and contact information are published and can
              be checked.
            </li>
          </ul>
          <p>
            Our checklist guide explains{' '}
            <Link to={pages.guideGenuineInternship.path}>how to verify an organisation and recognise common internship scams</Link>.
          </p>

          <h2 id="questions">Questions to ask an organisation before you enrol</h2>
          <p>Ask these before you commit. A genuine organisation will be comfortable answering them clearly.</p>
          <ol>
            {questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>

          <h2 id="mistakes">Common mistakes to avoid</h2>
          <dl className="guide-checks">
            {mistakes.map((m) => (
              <div key={m.title}>
                <dt>{m.title}</dt>
                <dd>{m.text}</dd>
              </div>
            ))}
          </dl>

          <h2 id="timeline">A simple plan for your final semester</h2>
          <ol>
            <li>
              <strong>Before the semester starts:</strong> confirm your college&apos;s requirements and decide what you want from the
              internship.
            </li>
            <li>
              <strong>While searching:</strong> shortlist organisations, apply, and ask the questions above.
            </li>
            <li>
              <strong>Before you enrol:</strong> get the terms in writing and, if required, your college&apos;s approval.
            </li>
            <li>
              <strong>During the internship:</strong> attend regularly, keep notes on your work, and ask for feedback.
            </li>
            <li>
              <strong>At the end:</strong> complete your project and report, collect your documents, and update your CV.
            </li>
          </ol>

          <h2 id="navitech">Where the NAVITECH programme fits</h2>
          <p>
            {business.name} runs a{' '}
            <Link to={pages.internships.path}>hybrid internship and project-training programme</Link> for final-year and final-semester
            college students in Gujarat. It combines online sessions with in-person sessions, with learning tracks in {tracksText}.
          </p>
          <ul>
            <li>It is an unpaid learning programme: participants do not receive a stipend or salary.</li>
            <li>Any applicable programme fee, with its amount and terms, is communicated in writing before enrolment.</li>
            <li>The duration, schedule, venue and in-person attendance arrangements are shared during the eligibility discussion.</li>
            <li>Please confirm independently with your college that the programme meets its requirements before you enrol.</li>
          </ul>
          <p>
            You can read <Link to={`${pages.internships.path}#how-it-works`}>how the programme works, from application to completion</Link>,
            and the <Link to={`${pages.internships.path}#faq-title`}>answers to common questions</Link> on the internship page.
          </p>
          <div className="hero-actions guide-actions">
            <ButtonLink to={pages.internships.path} arrow>
              View the internship programme
            </ButtonLink>
            <WhatsAppButton topic="internship" srSuffix=" on WhatsApp (opens in a new tab)">
              Ask about eligibility
            </WhatsAppButton>
          </div>
        </article>
      </section>
    </>
  );
}
