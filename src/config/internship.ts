// Internship & Project Training programme facts.
// Any detail with an empty value is hidden. While every value is empty, the page shows
// "Programme details are being finalised." instead of the details list.
// INTERNAL: fee and cohort date stay hidden until the proprietor confirms them in writing.

export interface ProgrammeDetail {
  label: string;
  value: string;
}

export interface Track {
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
    { label: 'Duration', value: '' },
    { label: 'Mode', value: '' },
    { label: 'Weekly hours', value: '' },
    { label: 'Mentor / guide', value: '' },
    { label: 'Project work', value: '' },
    { label: 'Evaluation', value: '' },
    { label: 'Eligibility', value: '' },
    { label: 'Refund & cancellation', value: '' },
  ] satisfies ProgrammeDetail[],
  /** Confirmed learning tracks only. The "Areas of interest" section is hidden while this is empty. */
  tracks: [
    { title: 'Web Development', description: 'HTML, CSS, JavaScript and a guided web project.' },
    { title: '.NET / Software & ERP', description: 'C#, ASP.NET Core, SQL and a guided business-software project.' },
    { title: 'Mobile App Development', description: 'Mobile app fundamentals and a guided app project.' },
  ] satisfies Track[],
};
