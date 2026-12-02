import { EmailLink, WhatsAppTextLink } from '../components/Buttons';
import { pages } from '../config/pages';
import { addressOneLine, business, whatsapp } from '../config/site';
import { LegalLayout } from '../layouts/LegalLayout';

const Wa = () => <WhatsAppTextLink>{whatsapp.display}</WhatsAppTextLink>;
const Mail = () => <EmailLink />;

export function PrivacyPage() {
  return (
    <LegalLayout meta={pages.privacy} title="Privacy Policy">
      <h2>1. Who we are</h2>
      <p>
        This website is operated by {business.name}, a {business.constitution} located at {addressOneLine} (GSTIN {business.gstin}).
        In this policy, &quot;we&quot;, &quot;us&quot; and &quot;our&quot; refer to {business.name}.
      </p>

      <h2>2. Scope</h2>
      <p>
        This policy explains how personal information is handled when you visit this website, use its enquiry form, or contact us
        through WhatsApp, by phone or by email. It does not cover third-party websites or services, including WhatsApp, which have
        their own privacy policies.
      </p>

      <h2>3. This website does not collect form data on a server</h2>
      <p>This is a static website. It has no user accounts, database or server-side form processing. When you use the enquiry form:</p>
      <ul>
        <li>
          the information you enter is checked and assembled into a message <strong>within your own browser</strong>;
        </li>
        <li>your browser then opens WhatsApp (app or web) with that message prefilled;</li>
        <li>
          nothing is sent to us until you choose to tap <strong>Send</strong> in WhatsApp.
        </li>
      </ul>
      <p>The website does not save the form contents. If you close WhatsApp without sending, we receive nothing.</p>

      <h2>4. Information we receive when you contact us</h2>
      <p>
        If you send us a WhatsApp message, email us or call us, we receive the information you choose to share, which may include
        your name, phone number, email address, WhatsApp profile details, organisation and the content of your message. We use this
        information only to:
      </p>
      <ul>
        <li>respond to your enquiry and discuss your requirement;</li>
        <li>prepare proposals, programme information or agreements you request;</li>
        <li>keep a reasonable record of our communication with you.</li>
      </ul>
      <p>
        We ask that you do not share sensitive information such as passwords, Aadhaar or PAN numbers, bank details or health
        information through the enquiry form, email or WhatsApp unless it is genuinely required and requested through an agreed
        process.
      </p>

      <h2>5. WhatsApp and Meta</h2>
      <p>
        WhatsApp is a third-party service operated by WhatsApp LLC, part of Meta Platforms. When you open a WhatsApp link from this
        website or send a message, your use of WhatsApp is governed by WhatsApp&apos;s own terms and privacy policy. We do not control
        how WhatsApp processes data.
      </p>

      <h2>6. Cookies, analytics and tracking</h2>
      <p>
        At the time of writing, this website does not set cookies, does not use analytics or advertising trackers, does not load
        third-party fonts or scripts, and does not store information in your browser&apos;s local storage. If this changes, we will
        update this policy and, where required, ask for your consent first.
      </p>

      <h2>7. Hosting logs</h2>
      <p>
        Our hosting provider may automatically record standard technical information, such as IP address, browser type, requested
        pages and time of access, in server logs for security and operational purposes. These logs are managed by the hosting provider
        under its own policies.
      </p>

      <h2>8. Sharing of information</h2>
      <p>
        We do not sell or rent personal information. We may share information only when necessary to respond to your request (for
        example, with your consent when coordinating a recruitment discussion), or when required by law or by a competent authority.
      </p>

      <h2>9. Data minimisation and retention</h2>
      <p>
        We aim to collect only what is needed to respond to you and to keep it only for as long as it is reasonably required for that
        purpose, for our records, or to meet legal obligations. You may ask us to delete your enquiry messages from our devices where
        we are not required to keep them.
      </p>

      <h2>10. Your choices</h2>
      <p>
        You may ask us what personal information we hold about you from your communications, request correction or deletion, or
        withdraw consent for further contact, by messaging us on WhatsApp or by email. We intend to handle personal data in line with
        applicable Indian law, including the Digital Personal Data Protection Act, 2023, as its provisions apply.
      </p>

      <h2>11. Students and minors</h2>
      <p>If you are under 18 and interested in our internship and project-training programme, please involve a parent or guardian in your enquiry.</p>

      <h2>12. Security</h2>
      <p>The website is served as static files and is intended to be served over HTTPS. While we take reasonable care, no method of transmission or storage is completely secure.</p>

      <h2>13. Changes to this policy</h2>
      <p>We may update this policy from time to time. The &quot;last updated&quot; date above shows when it was last revised.</p>

      <h2>14. Contact</h2>
      <p>
        For privacy questions, message {business.name} on WhatsApp at <Wa /> or email <Mail />.
      </p>
    </LegalLayout>
  );
}

export function TermsPage() {
  return (
    <LegalLayout meta={pages.terms} title="Terms & Conditions">
      <h2>1. Acceptance</h2>
      <p>By accessing or using this website, you agree to these Terms &amp; Conditions. If you do not agree, please do not use the website.</p>

      <h2>2. About us</h2>
      <p>
        This website is operated by {business.name}, a {business.constitution} owned by {business.proprietor}, located at{' '}
        {addressOneLine}. GSTIN: {business.gstin}. Udyam Registration No.: {business.udyam}.
      </p>

      <h2>3. Information only, not an offer</h2>
      <p>
        Content on this website describes the services and programmes we intend to offer. It is provided for general information and
        does not by itself form an offer, quotation or contract. Services, scope and availability may change.
      </p>

      <h2>4. Service engagements</h2>
      <p>
        Any software, website, application, consulting, cloud or other service engagement will be governed by a separate written
        proposal or agreement that sets out the scope, deliverables, timelines, fees, payment terms, intellectual property,
        confidentiality and support arrangements. If there is a conflict, the written agreement prevails over these terms.
      </p>

      <h2>5. Internship &amp; project-training programme</h2>
      <ul>
        <li>Programme details, including any fee and refund or cancellation conditions, will be communicated in writing before enrolment.</li>
        <li>The programme is a learning and project-training opportunity. It is not employment, and participants are not paid.</li>
        <li>
          Joining documentation is issued only after genuine selection and onboarding. Completion certificates are issued only after
          verified participation and completion of the programme requirements.
        </li>
        <li>
          Recognition, academic credit, attendance arrangements, NOC or exemptions are decided solely by the participant&apos;s college
          or university, and are not guaranteed by us.
        </li>
      </ul>

      <h2>6. Recruitment assistance</h2>
      <p>We do not guarantee placement, employment, interviews or selection. Hiring decisions are made solely by the employing organisation.</p>

      <h2>7. WhatsApp enquiries</h2>
      <p>
        The enquiry form and WhatsApp links open a third-party service. A message is only sent if you choose to send it in WhatsApp.
        Sending an enquiry does not create a contract or obligation on either side.
      </p>

      <h2>8. Intellectual property</h2>
      <p>
        The website&apos;s text, design, graphics and the {business.name} name and logo are the property of {business.name} unless
        otherwise stated. You may view and share links to the website for personal or internal business purposes, but may not copy or
        reuse its content commercially without written permission.
      </p>

      <h2>9. Acceptable use</h2>
      <p>You agree not to misuse the website, attempt to disrupt it, gain unauthorised access, or use it for any unlawful purpose.</p>

      <h2>10. Third-party links</h2>
      <p>The website links to third-party services such as WhatsApp. We are not responsible for the content, availability or practices of third-party services.</p>

      <h2>11. Limitation of liability</h2>
      <p>
        The website is provided on an &quot;as is&quot; basis. To the extent permitted by law, {business.name} is not liable for any
        indirect or consequential loss arising from use of, or reliance on, this website. Liability for services is governed by the
        relevant written agreement.
      </p>

      <h2>12. Governing law</h2>
      <p>
        These terms are governed by the laws of India. Subject to applicable law, courts at {business.address.city},{' '}
        {business.address.region} shall have jurisdiction. <em>(To be confirmed during legal review.)</em>
      </p>

      <h2>13. Changes</h2>
      <p>We may update these terms from time to time. Continued use of the website after changes means you accept the updated terms.</p>

      <h2>14. Contact</h2>
      <p>
        Questions about these terms can be sent on WhatsApp to <Wa /> or by email to <Mail />.
      </p>
    </LegalLayout>
  );
}

export function DisclaimerPage() {
  return (
    <LegalLayout meta={pages.disclaimer} title="Disclaimer">
      <h2>General information</h2>
      <p>
        The information on this website is provided by {business.name} for general informational purposes only. While we try to keep
        it accurate and current, we make no warranties about its completeness, accuracy or suitability for any particular purpose.
      </p>

      <h2>A newly established business</h2>
      <p>
        {business.name} is a newly established proprietorship. Descriptions of services on this website describe capabilities and
        intended offerings. They do not represent completed projects, existing clients or past results.
      </p>

      <h2>No guarantee of outcomes</h2>
      <p>
        Technology projects depend on many factors, including requirements, third-party platforms and the way solutions are used. We
        do not guarantee specific business results. In particular, we do not guarantee:
      </p>
      <ul>
        <li>placement, employment, interviews or selection through recruitment assistance;</li>
        <li>academic credit, college approval, attendance or class exemption, NOC or relieving clearance for any internship or training programme;</li>
        <li>any government approval, tender award or empanelment.</li>
      </ul>

      <h2>Registration details</h2>
      <p>
        Our GST and Udyam (MSME) registration details are displayed for business identification. They do not indicate endorsement,
        approval or partnership by any government body. {business.name} does not currently hold any government empanelment or
        departmental partnership.
      </p>

      <h2>Not professional advice</h2>
      <p>
        General technology information on this website is not a substitute for advice tailored to your specific situation. Formal
        recommendations are provided only within an agreed engagement.
      </p>

      <h2>Third-party services and trademarks</h2>
      <p>
        WhatsApp is a trademark of its respective owner. Links to third-party services are provided for convenience. Their use is
        governed by those services&apos; own terms.
      </p>

      <h2>Contact</h2>
      <p>
        If you believe any information on this website is inaccurate, please tell us on WhatsApp at <Wa /> or by email at <Mail />.
      </p>
    </LegalLayout>
  );
}
