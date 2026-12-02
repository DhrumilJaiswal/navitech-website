import { Tagline } from '../components/Brand';
import { ButtonLink } from '../components/Buttons';

const lines = [
  'M80 520 L260 400 L430 470 L600 330 L760 380',
  'M260 400 L330 230 L520 180 L600 330',
  'M680 120 L840 210 L1000 150 L1180 260 L1360 190',
  'M760 380 L920 300 L1080 390 L1240 330 L1380 450',
  'M840 210 L920 300',
  'M1180 260 L1240 330',
  'M120 250 L330 230',
  'M1080 390 L1160 540',
  'M430 470 L380 610',
];
const pulses = [lines[0]!, lines[2]!, lines[3]!];
const nodes: [number, number, number][] = [
  [80, 520, 3], [260, 400, 4], [430, 470, 3], [600, 330, 5], [760, 380, 3], [330, 230, 3], [520, 180, 4],
  [680, 120, 3], [840, 210, 5], [1000, 150, 3], [1180, 260, 4], [1360, 190, 3], [920, 300, 3], [1080, 390, 4],
  [1240, 330, 3], [1380, 450, 3], [120, 250, 3], [1160, 540, 3], [380, 610, 3],
];

/** Animated network and light-wave background of the home hero (pure SVG + CSS animation). */
function HeroBackground() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <div className="hero-grid" />
      <div className="glow glow-a" />
      <div className="glow glow-b" />
      <svg className="hero-network" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" focusable="false">
        <g className="net-lines">
          {lines.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g className="net-pulses">
          {pulses.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g className="net-nodes">
          {nodes.map(([cx, cy, r]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
          ))}
        </g>
      </svg>
      <div className="hero-horizon" />
      <svg className="hero-waves" viewBox="0 0 1440 300" preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id="wave-blue" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#1E7BFF" stopOpacity="0" />
            <stop offset=".35" stopColor="#22B8F5" stopOpacity=".9" />
            <stop offset="1" stopColor="#1E7BFF" stopOpacity=".1" />
          </linearGradient>
          <linearGradient id="wave-orange" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#FF9A1F" stopOpacity="0" />
            <stop offset=".6" stopColor="#FF9A1F" stopOpacity=".2" />
            <stop offset="1" stopColor="#FF9A1F" stopOpacity=".95" />
          </linearGradient>
        </defs>
        <path d="M0 250 C 320 170, 620 300, 980 230 S 1320 150, 1440 170" stroke="url(#wave-blue)" strokeWidth="2.5" />
        <path d="M0 280 C 380 230, 700 300, 1060 250 S 1340 180, 1440 120" stroke="url(#wave-orange)" strokeWidth="3" />
        <path d="M0 290 C 420 260, 760 310, 1100 270 S 1360 210, 1440 175" stroke="url(#wave-blue)" strokeWidth="1.2" opacity=".6" />
      </svg>
    </div>
  );
}

export function HomeHero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <HeroBackground />
      <div className="container hero-inner">
        <p className="eyebrow eyebrow-pill">
          <span className="pulse-dot" aria-hidden="true" />
          <Tagline />
        </p>
        <h1 id="hero-title">
          Transform Your Business with{' '}
          <span className="grad-text">
            <span className="nowrap">Future-Ready</span> Technology
          </span>
        </h1>
        <p className="hero-lead">
          From software and ERP development to websites, mobile applications and IT consulting, NAVITECH TECHNOLOGIES focuses on
          practical digital solutions for businesses and organisations.
        </p>
        <div className="hero-actions">
          <ButtonLink to="/services/" size="lg" arrow>
            Explore Our Services
          </ButtonLink>
          <ButtonLink to="/contact/" variant="ghost" size="lg">
            Let&apos;s Discuss Your Requirement
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
