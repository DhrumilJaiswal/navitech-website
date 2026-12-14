// Internship & Project Training programme facts.
// Any detail with an empty value is hidden. While every value is empty, the page shows
// "Programme details are being finalised." instead of the details list.
// INTERNAL: fee and cohort date stay hidden until the proprietor confirms them in writing.
// Confirmed by the proprietor (14 December 2026): hybrid (online and in-person sessions); for final-year /
// final-semester students; unpaid (no stipend).
// NOT yet confirmed: in-person venue, whether in-person attendance is required, which courses are eligible,
// duration, fee or other benefits. Keep them hidden and never call the programme "free".

import type { Faq } from '../types';

export interface ProgrammeDetail {
  label: string;
  value: string;
}

export interface Track {
  title: string;
  description: string;
}

export interface CourseGroup {
  title: string;
  description: string;
}

export const internship = {
  showFee: false,
  /** Whole rupees, e.g. "4500". Shown only when showFee is true. */
  feeINR: '',
  feeNote: '',
  showCohortDate: false,
  /** yyyy-MM-dd. Hidden automatically once the date has passed (at build time and in the browser). */
  cohortDate: '',
  details: [
    { label: 'Mode', value: 'Hybrid: online and in-person sessions' },
    { label: 'Eligibility', value: 'Final-year and final-semester students' },
    { label: 'Duration', value: '' },
    { label: 'Weekly hours', value: '' },
    { label: 'Mentor / guide', value: '' },
    { label: 'Project work', value: '' },
    { label: 'Evaluation', value: '' },
    { label: 'Refund & cancellation', value: '' },
  ] satisfies ProgrammeDetail[],
  /**
   * Course eligibility is NOT confirmed yet. While showCourses is false, the "Who can apply" course cards,
   * the course names in the FAQ and the course names in the structured data are all left out.
   * Set it to true only after the proprietor confirms the list below in writing.
   */
  showCourses: false,
  /** Draft list of eligible courses, awaiting confirmation. Not published while showCourses is false. */
  courses: [
    { title: 'BCA / MCA', description: 'Bachelor and Master of Computer Applications.' },
    { title: 'B.E. / B.Tech', description: 'Computer Engineering and Information Technology.' },
    { title: 'B.Sc. / M.Sc.', description: 'Information Technology and Computer Science.' },
    { title: 'Diploma', description: 'Computer Engineering and Information Technology.' },
  ] satisfies CourseGroup[],
  /** Confirmed learning tracks only. The "Areas of interest" section is hidden while this is empty. */
  tracks: [
    { title: 'Web Development', description: 'HTML, CSS, JavaScript and a guided web project.' },
    { title: '.NET / Software & ERP', description: 'C#, ASP.NET Core, SQL and a guided business-software project.' },
    { title: 'Mobile App Development', description: 'Mobile app fundamentals and a guided app project.' },
  ] satisfies Track[],
};

/** Internship FAQs. Shown on the page and published as FAQPage structured data, so both always match. */
export const internshipFaqs: Faq[] = [
  {
    q: 'Is this internship online or in person?',
    a: 'It is a hybrid programme that combines online sessions with in-person sessions. The venue, schedule and in-person attendance arrangements are shared during the eligibility discussion, before you enrol.',
  },
  {
    q: 'Who can apply?',
    a: internship.showCourses
      ? `Final-year and final-semester students of ${internship.courses.map((c) => c.title).join(', ')}. Eligibility is confirmed during the eligibility discussion.`
      : 'The programme is for college students in their final year or final semester. Eligibility for your specific course is confirmed during the eligibility discussion, before any selection.',
  },
  {
    q: 'How do I apply?',
    a: 'Message us on WhatsApp with your name, course, college and semester, or use the enquiry form on the Contact page. We then arrange an eligibility discussion before any selection.',
  },
  {
    q: 'Do participants receive a stipend?',
    a: 'No. NAVITECH TECHNOLOGIES offers an unpaid learning and project-training programme. Participants do not receive a stipend or salary. Any applicable programme fee, along with its amount and terms, will be communicated clearly in writing before enrolment.',
  },
  {
    q: 'Will my college accept this programme?',
    a: "That decision belongs only to your college or university. We recommend confirming your institution's requirements before applying. We cannot guarantee acceptance, academic credit or any exemption.",
  },
  {
    q: 'When will I receive a joining letter?',
    a: 'Joining documentation is issued only after the eligibility discussion, selection and onboarding. It is not issued instantly and is not available separately.',
  },
  {
    q: 'When do I receive a completion certificate?',
    a: 'Only after you have genuinely participated in the programme and completed its requirements, including assigned project work and evaluation.',
  },
  {
    q: 'Can you provide an experience letter or a backdated certificate?',
    a: 'No. We do not issue experience letters, relieving letters, employer references or backdated documents for work that was not actually done.',
  },
  {
    q: 'What is the duration and weekly schedule?',
    a: 'Duration and weekly schedule are shared during the eligibility discussion and will be published on this page once finalised.',
  },
  {
    q: 'Is there a refund or cancellation policy?',
    a: 'Refund and cancellation terms will be shared in writing, together with any fee, before you enrol.',
  },
];
