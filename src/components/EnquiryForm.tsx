import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router';
import { business } from '../config/site';
import { buildEnquiryMessage, interestOptions, validateEnquiry, type EnquiryField, type EnquiryValues } from '../services/enquiry';
import { waLinkWithText } from '../services/links';
import { Icon } from './Icon';

const empty: EnquiryValues = { name: '', method: 'WhatsApp message', organisation: '', interest: '', message: '', consent: false };
const fieldIds: Record<EnquiryField, string> = { name: 'f-name', interest: 'f-interest', message: 'f-message', consent: 'f-consent' };

/**
 * Enquiry form. There is no backend: it validates in the browser, builds a message and opens WhatsApp
 * (wa.me) with the text prefilled. Nothing is stored or sent until the visitor taps Send in WhatsApp,
 * and the confirmation says exactly that - it never claims the enquiry was received.
 */
export function EnquiryForm() {
  const [values, setValues] = useState<EnquiryValues>(empty);
  const [errors, setErrors] = useState<Partial<Record<EnquiryField, string>>>({});
  const [summary, setSummary] = useState<{ field: EnquiryField; msg: string }[]>([]);
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const errorBoxRef = useRef<HTMLDivElement>(null);
  const [params] = useSearchParams();

  // Preselect a topic from ?interest=... (links from the internship and recruitment pages).
  useEffect(() => {
    const pre = params.get('interest');
    if (pre && interestOptions.some((o) => o.value === pre)) setValues((v) => ({ ...v, interest: pre }));
  }, [params]);

  useEffect(() => {
    if (summary.length) errorBoxRef.current?.focus();
  }, [summary]);

  const update = <K extends keyof EnquiryValues>(key: K, value: EnquiryValues[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    // Clear an error as soon as the field becomes valid.
    if (key in errors) {
      const stillWrong = validateEnquiry(next).find((f) => f.field === key);
      if (!stillWrong) setErrors((e) => ({ ...e, [key]: undefined }));
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const failed = validateEnquiry(values);
    setErrors(Object.fromEntries(failed.map((f) => [f.field, f.msg])));
    if (failed.length) {
      setSentUrl(null);
      setSummary(failed);
      return;
    }
    setSummary([]);
    const url = waLinkWithText(buildEnquiryMessage(values, business.name));
    window.open(url, '_blank', 'noopener');
    setSentUrl(url);
  };

  const invalid = (f: EnquiryField) => (errors[f] ? { 'aria-invalid': true as const } : {});
  const errorText = (f: EnquiryField) => (
    <p className="field-error" id={`${fieldIds[f]}-err`} hidden={!errors[f]}>
      {errors[f]}
    </p>
  );

  return (
    <div className="form-card reveal">
      <h2 className="h3" id="form-title">
        Enquiry form
      </h2>
      <p className="form-intro" id="form-note">
        <Icon name="i-info" />
        <span>
          When you continue, this form opens <strong>WhatsApp</strong> with your message prefilled. This website does not store or
          send your details. Nothing reaches us until you tap Send in WhatsApp.
        </span>
      </p>

      <div className="form-errors" id="form-errors" tabIndex={-1} hidden={summary.length === 0} ref={errorBoxRef}>
        <p>
          <strong>Please correct the following:</strong>
        </p>
        <ul>
          {summary.map((s) => (
            <li key={s.field}>
              <a
                href={`#${fieldIds[s.field]}`}
                onClick={(ev) => {
                  ev.preventDefault();
                  document.getElementById(fieldIds[s.field])?.focus();
                }}
              >
                {s.msg}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <form className="enquiry-form" id="enquiry-form" noValidate aria-labelledby="form-title" aria-describedby="form-note" onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="f-name">
            Your name <span className="req" aria-hidden="true">*</span>
          </label>
          <input
            id="f-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            aria-describedby="f-name-err"
            value={values.name}
            onChange={(e) => update('name', e.target.value)}
            {...invalid('name')}
          />
          {errorText('name')}
        </div>

        <fieldset className="field">
          <legend>
            Preferred way to reply <span className="req" aria-hidden="true">*</span>
          </legend>
          <div className="radio-row">
            {(['WhatsApp message', 'Phone call'] as const).map((m) => (
              <label className="radio" key={m}>
                <input type="radio" name="method" value={m} checked={values.method === m} onChange={() => update('method', m)} /> {m}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="field">
          <label htmlFor="f-org">
            Organisation <span className="optional">(optional)</span>
          </label>
          <input
            id="f-org"
            name="organisation"
            type="text"
            autoComplete="organization"
            maxLength={120}
            value={values.organisation}
            onChange={(e) => update('organisation', e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="f-interest">
            Service interest <span className="req" aria-hidden="true">*</span>
          </label>
          <select
            id="f-interest"
            name="interest"
            required
            aria-describedby="f-interest-err"
            value={values.interest}
            onChange={(e) => update('interest', e.target.value)}
            {...invalid('interest')}
          >
            <option value="">Select a topic</option>
            {interestOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {errorText('interest')}
        </div>

        <div className="field">
          <label htmlFor="f-message">
            Message <span className="req" aria-hidden="true">*</span>
          </label>
          <textarea
            id="f-message"
            name="message"
            rows={5}
            required
            minLength={10}
            maxLength={1000}
            aria-describedby="f-message-hint f-message-err"
            value={values.message}
            onChange={(e) => update('message', e.target.value)}
            {...invalid('message')}
          />
          <p className="field-hint" id="f-message-hint">
            Briefly describe your requirement (10 to 1000 characters). Please do not include passwords, ID numbers or bank details.
          </p>
          {errorText('message')}
        </div>

        <div className="field">
          <label className="checkbox">
            <input
              id="f-consent"
              name="consent"
              type="checkbox"
              required
              aria-describedby="f-consent-err"
              checked={values.consent}
              onChange={(e) => update('consent', e.target.checked)}
              {...invalid('consent')}
            />
            <span>
              I understand that my message will open in WhatsApp, a third-party service operated by Meta, and is sent only when I tap
              Send. See the <Link to="/privacy-policy/">Privacy Policy</Link>.
            </span>
          </label>
          {errorText('consent')}
        </div>

        <button className="btn btn-wa btn-block" type="submit">
          <Icon name="i-whatsapp" />
          Continue in WhatsApp
        </button>
      </form>

      <div className="form-status" id="form-status" role="status" aria-live="polite" hidden={!sentUrl}>
        {sentUrl && (
          <>
            <p>
              <strong>WhatsApp should now be opening with your message.</strong> If nothing happened, use the link below.
            </p>
            <p>
              Your message has not been sent yet. Review it in WhatsApp and tap Send to reach us. This website has not stored or sent
              your details.
            </p>
            <p>
              <a href={sentUrl} target="_blank" rel="noopener">
                Open WhatsApp again
              </a>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
