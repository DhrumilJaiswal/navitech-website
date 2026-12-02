import { Link } from 'react-router';
import { business } from '../config/site';
import { asset } from '../services/links';

/** The original NAVITECH logo mark with the NAVITECH / TECHNOLOGIES wordmark. */
export function Brandmark() {
  return (
    <span className="brandmark">
      <img className="brandmark-n" src={asset('/assets/brand/navitech-logo-mark.png')} alt="" width={46} height={46} />
      <span className="brandmark-divider" aria-hidden="true" />
      <span className="brandmark-text">
        <span className="brandmark-name">NAVITECH</span>
        <span className="brandmark-sub">TECHNOLOGIES</span>
      </span>
    </span>
  );
}

/** Home link with the brandmark. */
export function BrandLink() {
  return (
    <Link className="brand" to="/" aria-label={`${business.name} - home`}>
      <Brandmark />
    </Link>
  );
}

/** "Technology. Innovation. Growth." with the orange accent on the middle word. */
export function Tagline() {
  return (
    <>
      Technology. <span className="tag-accent">Innovation.</span> Growth.
    </>
  );
}
