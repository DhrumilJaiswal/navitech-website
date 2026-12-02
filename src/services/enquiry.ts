// Enquiry form logic (no backend): validation rules and the WhatsApp message text.
// Kept free of React so it can be tested on its own.

export interface EnquiryValues {
  name: string;
  method: 'WhatsApp message' | 'Phone call';
  organisation: string;
  interest: string;
  message: string;
  consent: boolean;
}

export type EnquiryField = 'name' | 'interest' | 'message' | 'consent';

export const interestOptions = [
  { value: 'general', label: 'General enquiry' },
  { value: 'software', label: 'Software & ERP Development' },
  { value: 'web', label: 'Website & Web Application Development' },
  { value: 'mobile', label: 'Mobile Application Development' },
  { value: 'consulting', label: 'IT Consulting & Maintenance' },
  { value: 'saas', label: 'SaaS & Cloud Solutions' },
  { value: 'government', label: 'Government IT Solutions' },
  { value: 'internship', label: 'Internship & Project Training' },
  { value: 'recruitment', label: 'Recruitment / internship collaboration' },
] as const;

const rules: { field: EnquiryField; ok: (v: EnquiryValues) => boolean; msg: string }[] = [
  { field: 'name', ok: (v) => v.name.trim().length >= 2, msg: 'Please enter your name (at least 2 characters).' },
  { field: 'interest', ok: (v) => v.interest !== '', msg: 'Please choose a service interest.' },
  {
    field: 'message',
    ok: (v) => v.message.trim().length >= 10 && v.message.trim().length <= 1000,
    msg: 'Please write a message between 10 and 1000 characters.',
  },
  { field: 'consent', ok: (v) => v.consent, msg: 'Please confirm that you understand the message will open in WhatsApp.' },
];

/** Failed rules, in form order. Empty when the form is valid. */
export function validateEnquiry(v: EnquiryValues): { field: EnquiryField; msg: string }[] {
  return rules.filter((r) => !r.ok(v)).map(({ field, msg }) => ({ field, msg }));
}

/** The prefilled WhatsApp text, identical in format to the original website. */
export function buildEnquiryMessage(v: EnquiryValues, businessName: string): string {
  const topic = interestOptions.find((o) => o.value === v.interest)?.label ?? v.interest;
  const org = v.organisation.trim();
  return [
    `Hello ${businessName},`,
    '',
    `Name: ${v.name.trim()}`,
    org ? `Organisation: ${org}` : null,
    `Service interest: ${topic}`,
    `Preferred reply: ${v.method}`,
    '',
    'Message:',
    v.message.trim(),
    '',
    '(Prepared using the enquiry form on the website)',
  ]
    .filter((l): l is string => l !== null)
    .join('\n');
}
