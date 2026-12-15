import { Link } from 'react-router';
import { ButtonLink, WhatsAppButton } from '../components/Buttons';
import { Notice } from '../components/Cards';
import { internship } from '../config/internship';
import { pages } from '../config/pages';
import { business } from '../config/site';
import { PageHero } from '../sections/PageSections';

const meta = pages.guideInternshipModes;

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "2026-12-15" -> "15 December 2026". Plain string work, so the server and browser render the same text. */
const displayDate = (iso: string) => {
  const [y = 0, m = 1, d = 0] = iso.split('-').map(Number);
  return `${d} ${months[m - 1]} ${y}`;
};

/** Side-by-side comparison. General guidance only: arrangements differ between organisations. */
const comparison: { aspect: string; online: string; offline: string; hybrid: string }[] = [
  {
    aspect: 'Where you work',
    online: 'From home or college, using video calls and online tools',
    offline: "At the organisation's office",
    hybrid: 'A mix of online sessions and in-person sessions',
  },
  {
    aspect: 'Travel',
    online: 'None',
    offline: 'Daily travel, and possibly accommodation',
    hybrid: 'Only on in-person days',
  },
  {
    aspect: 'Schedule flexibility',
    online: 'Usually the most flexible',
    offline: 'Fixed working hours',
    hybrid: 'Depends on how the in-person sessions are scheduled',
  },
  {
    aspect: 'Guidance and feedback',
    online: 'Scheduled calls and messages; you need to ask for help',
    offline: 'Face to face, often immediate',
    hybrid: 'Online support plus face-to-face time',
  },
  {
    aspect: 'Team and workplace exposure',
    online: 'Limited, mostly virtual',
    offline: 'The most direct',
    hybrid: 'Some, during in-person sessions',
  },
  {
    aspect: 'Self-discipline needed',
    online: 'High',
    offline: 'Moderate',
    hybrid: 'Moderate to high',
  },
  {
    aspect: 'Equipment',
    online: 'Your own laptop and a reliable internet connection',
    offline: 'Varies by organisation; ask beforehand',
    hybrid: 'Your own laptop and internet for online sessions',
  },
  {
    aspect: 'Often suits',
    online: 'Students far from the organisation or with a busy timetable',
    offline: 'Students who live nearby and want full immersion',
    hybrid: 'Students who want flexibility with some face-to-face guidance',
  },
];

const trackList = internship.tracks.map((t) => t.title);
const tracksText = `${trackList.slice(0, -1).join(', ')} and ${trackList[trackList.length - 1]}`;

export function GuideInternshipModesPage() {
  const article = meta.article!;
  return (
    <>
      <PageHero
        meta={meta}
        eyebrow="Guide · For final-year students"
        title={article.headline}
        lead="How online, offline and hybrid internships work, how they compare, and the questions that help you choose the right one for your final year."
      />

      <section className="section section-tight">
        <article className="container prose guide" aria-labelledby="page-title">
          <p className="guide-meta">
            By {business.name} · Published <time dateTime={article.published}>{displayDate(article.published)}</time>
            {article.modified !== article.published && (
              <>
                {' '}
                · Updated <time dateTime={article.modified}>{displayDate(article.modified)}</time>
              </>
            )}
          </p>

          <p>
            If you are in your final year or final semester, you will probably have to choose between an online internship, an offline
            (in-office) internship and a hybrid one that mixes the two. Each mode can give you genuine experience, and each has trade-offs.
            This guide explains how the three work, compares them side by side, and lists the questions that help you decide.
          </p>

          <Notice>
            <p>
              <strong>Short answer:</strong> an offline internship suits you if you learn best around people and can travel easily. An
              online internship suits you if you need flexibility around classes, exams or distance. A hybrid internship suits you if you
              want flexibility with some face-to-face guidance. Whichever you prefer, first confirm that your college accepts that mode.
            </p>
          </Notice>

          <h2 id="comparison">Online vs offline vs hybrid: a quick comparison</h2>
          <div className="table-scroll" role="region" aria-labelledby="comparison" tabIndex={0}>
            <table className="guide-table">
              <thead>
                <tr>
                  <th scope="col">Aspect</th>
                  <th scope="col">Online</th>
                  <th scope="col">Offline</th>
                  <th scope="col">Hybrid</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.aspect}>
                    <th scope="row">{row.aspect}</th>
                    <td data-label="Online">{row.online}</td>
                    <td data-label="Offline">{row.offline}</td>
                    <td data-label="Hybrid">{row.hybrid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="guide-note">This is general guidance. Arrangements differ between organisations, so always ask for the details.</p>

          <h2 id="online">How online internships work</h2>
          <p>
            In an online internship you work remotely. Tasks, guidance and reviews happen through video calls, chat, shared documents and
            tools such as version control. You manage your own time between check-ins, so the experience depends heavily on how well the
            programme is organised and how actively you take part.
          </p>
          <p>
            <strong>Advantages</strong>
          </p>
          <ul>
            <li>No daily travel, and you can apply to organisations outside your city.</li>
            <li>Easier to fit around lectures, practicals and exam preparation.</li>
            <li>You practise remote collaboration: written updates, online meetings and shared code.</li>
          </ul>
          <p>
            <strong>Things to watch for</strong>
          </p>
          <ul>
            <li>Help is less immediate; you have to ask questions clearly and on time.</li>
            <li>Staying motivated without a team around you takes discipline.</li>
            <li>Power cuts or a weak internet connection can disrupt sessions.</li>
            <li>
              Some programmes offer videos and a certificate but little real work. Check what you will actually build and who will review
              it.
            </li>
          </ul>

          <h2 id="offline">How offline internships work</h2>
          <p>
            In an offline internship you work from the organisation&apos;s premises during set hours. You see how a team plans, builds,
            tests and discusses work every day, and you can ask questions the moment you are stuck.
          </p>
          <p>
            <strong>Advantages</strong>
          </p>
          <ul>
            <li>Direct, face-to-face guidance and quick feedback.</li>
            <li>A clear routine and a real feel for working life.</li>
            <li>Easier to build working relationships with people in the field.</li>
          </ul>
          <p>
            <strong>Things to watch for</strong>
          </p>
          <ul>
            <li>Travel time and daily costs, which add up over a full internship.</li>
            <li>Fixed hours can clash with college classes, submissions or exams.</li>
            <li>Your choice is limited to organisations you can reach.</li>
          </ul>

          <h2 id="hybrid">How hybrid internships work</h2>
          <p>
            A hybrid internship combines online sessions with in-person sessions. Arrangements vary: some programmes meet in person on
            fixed days, while others use in-person time for particular activities, such as an orientation, project reviews or a final
            presentation.
          </p>
          <p>
            <strong>Advantages</strong>
          </p>
          <ul>
            <li>More flexibility than a fully office-based internship.</li>
            <li>Face-to-face time for discussion, reviews and feedback.</li>
            <li>Less travel than going in every day.</li>
          </ul>
          <p>
            <strong>Things to watch for</strong>
          </p>
          <ul>
            <li>You need to plan around both online and in-person commitments.</li>
            <li>
              Ask early how often in-person sessions happen, where they are held, and whether attending them is required or optional.
            </li>
          </ul>

          <h2 id="choose">Six questions to help you choose</h2>
          <ol>
            <li>
              <strong>What does your college require?</strong> Some colleges and universities set rules about internship mode, duration,
              hours or documents. Check with your department or placement cell before you apply, and keep their answer in writing if you
              can.
            </li>
            <li>
              <strong>Where do you live, and how far can you travel?</strong> Daily travel time and cost matter more than they seem at the
              start.
            </li>
            <li>
              <strong>What does your final-semester timetable look like?</strong> Plan around exams, viva dates and project submissions.
            </li>
            <li>
              <strong>How do you learn best?</strong> If you need people around you to stay on track, lean towards offline or hybrid.
            </li>
            <li>
              <strong>Do you have the equipment?</strong> Online and hybrid work needs a laptop that can run development tools and a
              reliable internet connection.
            </li>
            <li>
              <strong>What do you want to show at the end?</strong> A project you can explain in an interview, a report your college
              accepts, and work you can present are worth more than the mode itself.
            </li>
          </ol>

          <h2 id="checks">Checks that matter more than the mode</h2>
          <p>Online, offline or hybrid, a worthwhile internship passes the same basic checks:</p>
          <ul>
            <li>
              <strong>Real work:</strong> you complete actual tasks or a project, not just watch recordings.
            </li>
            <li>
              <strong>Guidance:</strong> you know who guides you, how often, and how your work is reviewed.
            </li>
            <li>
              <strong>Written terms:</strong> duration, schedule, any stipend and any fee are stated in writing before you commit.
              &quot;Unpaid&quot; means no stipend; it does not tell you whether there is a fee, so ask about both.
            </li>
            <li>
              <strong>Honest documents:</strong> a joining letter and completion certificate should show your real dates and work. Avoid
              any offer of backdated letters or certificates without work.
            </li>
            <li>
              <strong>College acceptance:</strong> confirm independently that your college will accept the internship and its documents.
            </li>
          </ul>

          <h2 id="navitech">Where the NAVITECH programme fits</h2>
          <p>
            {business.name} runs a{' '}
            <Link to={pages.internships.path}>hybrid internship and project-training programme</Link> for final-year and final-semester
            college students in Gujarat. It combines online sessions with in-person sessions, with learning tracks in {tracksText}.
          </p>
          <ul>
            <li>It is an unpaid learning programme: participants do not receive a stipend or salary.</li>
            <li>Any applicable programme fee, with its amount and terms, is communicated in writing before enrolment.</li>
            <li>The venue, schedule and in-person attendance arrangements are shared during the eligibility discussion.</li>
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
