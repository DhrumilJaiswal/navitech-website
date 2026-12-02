import { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/Icon';
import { business, legal } from '../config/site';
import { Notice } from '../components/Cards';

/** Copy button with a "Copied" state and a screen-reader announcement. */
function CopyButton({ value, label, announce }: { value: string; label: string; announce: (msg: string) => void }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      announce(`${value} copied to clipboard.`);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      announce('Copy is not available in this browser. Please select the number manually.');
    }
  };

  return (
    <button className={`copy-btn${copied ? ' is-copied' : ''}`} type="button" aria-label={label} onClick={copy}>
      <Icon name="i-copy" />
      <span>{copied ? 'Copied' : 'Copy'}</span>
    </button>
  );
}

/** GSTIN, Udyam and constitution cards (home page). */
export function RegistrationCards() {
  const [status, setStatus] = useState('');
  return (
    <>
      <ul className="reg-grid" role="list">
        <li className="reg-card reveal">
          <Icon name="i-shield" className="icon reg-icon" />
          <p className="reg-label">GSTIN</p>
          <p className="reg-value mono">{business.gstin}</p>
          <CopyButton value={business.gstin} label="Copy GSTIN" announce={setStatus} />
        </li>
        <li className="reg-card reveal">
          <Icon name="i-badge" className="icon reg-icon" />
          <p className="reg-label">Udyam / MSME Registration No.</p>
          <p className="reg-value mono">{business.udyam}</p>
          <CopyButton value={business.udyam} label="Copy Udyam registration number" announce={setStatus} />
        </li>
        <li className="reg-card reveal">
          <Icon name="i-user" className="icon reg-icon" />
          <p className="reg-label">Constitution</p>
          <p className="reg-value">{business.constitution}</p>
          <p className="reg-meta">Proprietor: {business.proprietor}</p>
        </li>
      </ul>
      <p className="fine-print reveal">
        Registration details are provided for identification only. They do not represent any government endorsement, approval or
        partnership.
      </p>
      <p className="sr-only" role="status" aria-live="polite">
        {status}
      </p>
    </>
  );
}

/** "Draft for review" banner on the legal pages. */
export function DraftBanner() {
  return (
    <Notice warn className="draft-banner">
      <p>
        <strong>Draft for review.</strong> This document is an initial draft prepared for a small Indian IT services
        proprietorship. It is pending review by the proprietor and a qualified legal professional, and does not claim
        guaranteed legal compliance. Last updated: {legal.lastUpdated}.
      </p>
    </Notice>
  );
}
