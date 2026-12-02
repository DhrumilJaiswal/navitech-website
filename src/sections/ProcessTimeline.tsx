import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

const steps = [
  {
    name: 'Understand',
    text: 'We listen first. Together we map your current process, users, pain points and goals, and agree what success looks like.',
    chips: ['Requirement discussion', 'Process mapping', 'Goals & constraints'],
  },
  {
    name: 'Plan',
    text: 'We propose a solution, scope, phases, timeline and estimate in writing, so decisions are made with full visibility.',
    chips: ['Written scope', 'Phased roadmap', 'Technology choice'],
  },
  {
    name: 'Develop',
    text: 'We build in short iterations and share progress regularly, so you can review working features early and give feedback.',
    chips: ['Iterative builds', 'Regular reviews', 'Clean, documented code'],
  },
  {
    name: 'Validate',
    text: 'We test functionality, usability, accessibility, performance and security, and confirm the solution against the agreed scope.',
    chips: ['Functional testing', 'User acceptance', 'Accessibility & security checks'],
  },
  {
    name: 'Deploy & Support',
    text: 'We help launch the solution, hand over documentation and access, and offer support or maintenance on agreed terms.',
    chips: ['Go-live assistance', 'Handover & training', 'Ongoing support options'],
  },
];

const num = (i: number) => String(i + 1).padStart(2, '0');

/**
 * "Five clear steps" timeline as ARIA tabs. The static HTML shows every step (readable without JavaScript);
 * once the page is interactive, one step is shown at a time and the timeline walks through once on first view.
 */
export function ProcessTimeline() {
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const procRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const autoplay = useRef<number | undefined>(undefined);

  const stop = () => {
    window.clearInterval(autoplay.current);
    autoplay.current = undefined;
  };

  useEffect(() => setReady(true), []);

  // Progress bar width, set through CSSOM (inline style attributes are blocked by the CSP).
  useEffect(() => {
    procRef.current?.style.setProperty('--progress', String(active / (steps.length - 1)));
  }, [active]);

  // Gentle one-time walkthrough when the timeline first scrolls into view (skipped for reduced motion).
  useEffect(() => {
    const el = procRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        let i = 0;
        autoplay.current = window.setInterval(() => {
          i += 1;
          if (i >= steps.length) {
            stop();
            return;
          }
          setActive(i);
        }, 2600);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
    };
  }, []);

  const select = (i: number, focus = false) => {
    stop();
    setActive(i);
    if (focus) tabRefs.current[i]?.focus();
  };

  const onKey = (e: KeyboardEvent, i: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % steps.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + steps.length) % steps.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = steps.length - 1;
    if (next !== null) {
      e.preventDefault();
      select(next, true);
    }
  };

  return (
    <section className="section" id="approach" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Work approach</p>
          <h2 id="process-title">Five clear steps from idea to launch</h2>
          <p>A simple, transparent process, so you always know where your project stands and what comes next.</p>
        </div>

        <div className="process reveal" data-process ref={procRef} onFocus={stop} onPointerEnter={stop}>
          <div className="process-track" aria-hidden="true">
            <span className="process-fill" />
          </div>
          <div className="process-tabs" role="tablist" aria-label="Work approach steps">
            {steps.map((s, i) => (
              <button
                key={s.name}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                className={`process-tab${ready && i < active ? ' is-done' : ''}`}
                type="button"
                role="tab"
                id={`step-tab-${i + 1}`}
                aria-controls={`step-panel-${i + 1}`}
                aria-selected={i === active}
                tabIndex={i === active ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span className="process-num">{num(i)}</span>
                <span className="process-name">{s.name}</span>
              </button>
            ))}
          </div>

          <div className="process-panels">
            {steps.map((s, i) => (
              <div
                key={s.name}
                className="process-panel"
                role="tabpanel"
                id={`step-panel-${i + 1}`}
                aria-labelledby={`step-tab-${i + 1}`}
                tabIndex={0}
                hidden={ready && i !== active}
              >
                <h3>
                  {num(i)} &middot; {s.name}
                </h3>
                <p>{s.text}</p>
                <ul className="chip-list" role="list">
                  {s.chips.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
