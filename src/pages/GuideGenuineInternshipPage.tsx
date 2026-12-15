import { Link } from 'react-router';
import { ButtonLink, WhatsAppButton } from '../components/Buttons';
import { Notice } from '../components/Cards';
import { internship } from '../config/internship';
import { pages } from '../config/pages';
import { business } from '../config/site';
import { GuideByline } from '../sections/Guide';
import { PageHero } from '../sections/PageSections';

const meta = pages.guideGenuineInternship;
const modesGuide = pages.guideInternshipModes.path;
const semesterGuide = pages.guideFinalSemester.path;

const trackList = internship.tracks.map((t) => t.title);
const tracksText = `${trackList.slice(0, -1).join(', ')} and ${trackList[trackList.length - 1]}`;

/** Genuine programme vs warning sign, side by side. General guidance, not a judgement on any organisation. */
const signs: { aspect: string; genuine: string; caution: string }[] = [
  {
    aspect: 'The work',
    genuine: 'You complete real tasks or a project and can explain what you built',
    caution: 'Mostly recorded videos, with little or no work of your own',
  },
  {
    aspect: 'Guidance',
    genuine: 'A named person guides you and reviews your work regularly',
    caution: 'No one is responsible for you, or questions go unanswered',
  },
  {
    aspect: 'Selection',
    genuine: 'A conversation about your background, goals and availability',
    caution: 'An offer letter before anyone has spoken to you',
  },
  {
    aspect: 'Evaluation',
    genuine: 'Your work is reviewed against stated requirements',
    caution: 'Everyone receives a certificate, whatever they did',
  },
  {
    aspect: 'Terms',
    genuine: 'Duration, schedule, stipend and any fee are given in writing before you enrol',
    caution: 'Terms are vague, verbal only, or change after you pay',
  },
  {
    aspect: 'Documents',
    genuine: 'Issued at the right stage and showing your real dates and work',
    caution: 'Offered on their own, backdated, or for work you did not do',
  },
];

const warningSigns = [
  { title: 'Paying for a certificate', text: 'Any offer to sell a certificate, joining letter or experience letter without genuine participation.' },
  { title: 'Pressure to pay quickly', text: '"Seats are filling fast, pay today" pressure before you have the terms in writing.' },
  { title: 'Job promises for a fee', text: 'Promises of a job, placement or high salary in return for paying to join.' },
  { title: 'No written terms or receipt', text: 'Fees requested without written terms, an invoice or a receipt.' },
  { title: 'An organisation you cannot verify', text: 'No published business details or address, or details that do not match official records.' },
  { title: 'Borrowed names', text: 'A name or logo that imitates a well-known company to look more established.' },
  { title: 'Requests for sensitive information', text: 'Requests for OTPs, bank passwords or card details. A genuine programme never needs them.' },
  { title: 'Backdating offers', text: 'An offer to show dates or work that did not happen. Using such documents can harm you later.' },
];

const checklist: { group: string; items: string[] }[] = [
  {
    group: 'The organisation',
    items: [
      'I have checked its business name, address and contact details.',
      'Its registration details (such as GSTIN, Udyam or company number) match official records.',
      'I have spoken to a real person, and ideally to a past participant.',
    ],
  },
  {
    group: 'The programme',
    items: [
      'I know what I will work on and who will guide me.',
      'I know the mode, schedule and duration.',
      'I know how my work will be evaluated.',
    ],
  },
  {
    group: 'Money and terms',
    items: [
      'I know whether there is a stipend.',
      'I know whether there is a fee, how much it is, and what it covers.',
      'I have the refund or cancellation terms in writing.',
      'I will receive an invoice or receipt for any payment.',
    ],
  },
  {
    group: 'Documents and college',
    items: [
      'I know which documents I will receive, when, and on what conditions.',
      'My college has confirmed, directly and preferably in writing, that it will accept this internship and its documents.',
      'No one has offered me backdated documents or documents for work I did not do.',
    ],
  },
];

export function GuideGenuineInternshipPage() {
  const article = meta.article!;
  return (
    <>
      <PageHero
        meta={meta}
        eyebrow="Guide · Checklist"
        title={article.headline}
        lead="How final-year and final-semester students can check an organisation, spot genuine project work, understand fees and documents, avoid common scams and confirm college acceptance before joining."
      />

      <section className="section section-tight">
        <article className="container prose guide" aria-labelledby="page-title">
          <GuideByline article={article} />

          <p>
            Most internship offers are made in good faith, but some promise far more than they deliver, and a few are designed mainly to
            collect fees or sell certificates. In your final semester you have little time to recover from a poor choice. This guide shows
            you what to check, what to ask and what to watch out for, and ends with a checklist you can use before you join.
          </p>

          <Notice>
            <p>
              <strong>A simple rule:</strong> if a claim cannot be confirmed in writing or checked independently, treat it as unconfirmed
              until it can.
            </p>
          </Notice>

          <h2 id="verify">1. Verify the organisation</h2>
          <p>Before you share documents or pay anything, make sure the organisation is real and is who it says it is.</p>
          <ul>
            <li>
              <strong>Business details:</strong> a genuine organisation publishes its legal name, address and contact details, usually on
              its website.
            </li>
            <li>
              <strong>Registration:</strong> Indian businesses often publish a GSTIN, a Udyam registration number or a company
              identification number. You can check these on the official government portals for GST, Udyam and company records, and the
              name and state should match.
            </li>
            <li>
              <strong>Consistency:</strong> the name, address, phone number and email should match across the website, offer letter and
              messages.
            </li>
            <li>
              <strong>People:</strong> ask to speak to the person who will guide you. If possible, talk to a past participant.
            </li>
          </ul>

          <h2 id="work">2. Look for genuine project work and mentorship</h2>
          <p>
            The value of an internship lies in the work you do and the feedback you receive. Compare what you are offered with these
            signs:
          </p>
          <div className="table-scroll" role="region" aria-labelledby="work" tabIndex={0}>
            <table className="guide-table guide-table-2">
              <thead>
                <tr>
                  <th scope="col">Aspect</th>
                  <th scope="col">Genuine programme</th>
                  <th scope="col">Be cautious if</th>
                </tr>
              </thead>
              <tbody>
                {signs.map((row) => (
                  <tr key={row.aspect}>
                    <th scope="row">{row.aspect}</th>
                    <td data-label="Genuine">{row.genuine}</td>
                    <td data-label="Caution">{row.caution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="guide-note">One warning sign is not proof of a scam, but several together deserve a closer look.</p>

          <h2 id="questions">3. Questions to ask before you enrol</h2>
          <ol>
            <li>What will I work on, and will I complete a project of my own?</li>
            <li>Who will guide me, and how often will my work be reviewed?</li>
            <li>What is the mode, schedule and duration?</li>
            <li>Is there a stipend? Is there a fee, and if so, how much and what does it cover?</li>
            <li>What are the refund or cancellation terms?</li>
            <li>Which documents will I receive, when, and on what conditions?</li>
            <li>Will you give me all of these terms in writing before I enrol?</li>
          </ol>
          <p>
            Our <Link to={`${semesterGuide}#questions`}>final-semester internship guide</Link> has a longer list, including questions
            about exams and project submissions.
          </p>

          <h2 id="documents">4. Check certificates and documentation</h2>
          <p>Documents are only useful if they are honest and your college accepts them. A genuine document usually:</p>
          <ul>
            <li>carries the organisation&apos;s full name and contact details, and its registration details where applicable;</li>
            <li>names you correctly and shows the actual dates of your participation;</li>
            <li>describes the area or project you worked on;</li>
            <li>is signed by an authorised person who can be contacted to verify it.</li>
          </ul>
          <p>
            Timing matters too. A joining letter belongs at the start, after you have been selected and onboarded. A completion
            certificate belongs at the end, after your work has been reviewed. Be wary of any offer to issue documents early, on their own,
            or with dates that do not match reality.
          </p>

          <h2 id="fees">5. Unpaid internships versus programme fees</h2>
          <p>These two ideas are often confused, but they answer different questions:</p>
          <ul>
            <li>
              <strong>Stipend:</strong> money the organisation pays you. An <em>unpaid</em> internship means there is no stipend.
            </li>
            <li>
              <strong>Fee:</strong> money you pay the organisation, for example for a training programme.
            </li>
          </ul>
          <p>
            &quot;Unpaid&quot; tells you nothing about whether a fee applies, so ask about both separately. If there is a fee, ask for
            the amount, what it covers, when it is payable and the refund or cancellation terms, all in writing, and keep the invoice or
            receipt. Do not pay before you have read the written terms.
          </p>

          <h2 id="warning-signs">6. Warning signs and common internship scams</h2>
          <dl className="guide-checks">
            {warningSigns.map((w) => (
              <div key={w.title}>
                <dt>{w.title}</dt>
                <dd>{w.text}</dd>
              </div>
            ))}
          </dl>
          <p>
            If something feels wrong, pause. A genuine organisation will still be there after you have checked its details and spoken to
            your college.
          </p>

          <h2 id="college">7. Check college acceptance independently</h2>
          <p>
            Only your college or university can decide whether an internship counts towards your course. An organisation saying that
            &quot;colleges accept this&quot; is not the same as your college confirming it.
          </p>
          <ul>
            <li>Ask your department, faculty guide or training and placement cell directly.</li>
            <li>Share the programme details and the documents you will receive, and ask whether they meet the requirements.</li>
            <li>Confirm the accepted mode, the dates and the document format.</li>
            <li>Keep the answer in writing, such as an email or a circular.</li>
          </ul>
          <p>
            Our final-semester guide explains <Link to={`${semesterGuide}#college`}>what to confirm with your college</Link>, and our
            guide to <Link to={modesGuide}>online, offline and hybrid internships</Link> covers how the different formats work.
          </p>

          <h2 id="checklist">8. Your checklist before joining</h2>
          <p>Tick each item as you confirm it. If any item stays unticked, ask before you commit.</p>
          <div className="guide-checklist">
            {checklist.map((g) => (
              <fieldset key={g.group}>
                <legend>{g.group}</legend>
                <ul>
                  {g.items.map((item) => (
                    <li key={item}>
                      <label>
                        <input type="checkbox" /> <span>{item}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </fieldset>
            ))}
          </div>
          <p className="guide-note">The ticks are for your own use on this page. They are not saved or sent anywhere.</p>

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
            <li>
              The GSTIN and Udyam registration number of {business.name} are shown at the foot of every page of this website, so you
              can check them yourself.
            </li>
            <li>Please confirm independently with your college that the programme meets its requirements before you enrol.</li>
          </ul>
          <p>
            The internship page sets out the programme&apos;s{' '}
            <Link to={`${pages.internships.path}#commit-title`}>commitments on documentation</Link>,{' '}
            <Link to={`${pages.internships.path}#how-it-works`}>how it works from application to completion</Link>, and{' '}
            <Link to={`${pages.internships.path}#faq-title`}>answers to common questions</Link>.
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
