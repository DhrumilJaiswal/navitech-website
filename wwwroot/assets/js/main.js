/* NAVITECH TECHNOLOGIES - main.js (vanilla ES module, no dependencies, no cookies/storage). */

const root = document.documentElement;
root.classList.remove('no-js');
root.classList.add('js');

const config = (() => {
  try { return JSON.parse(document.getElementById('site-config')?.textContent || '{}'); }
  catch { return {}; }
})();
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktopNav = window.matchMedia('(min-width: 981px) and (hover: hover)');

/* ---------- sticky translucent header + back to top ---------- */
const header = document.querySelector('[data-header]');
const toTop = document.querySelector('[data-to-top]');
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 12);
  toTop?.classList.toggle('is-visible', y > 600);
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
}, { passive: true });
onScroll();

toTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  document.querySelector('.skip-link')?.focus({ preventScroll: true });
});

/* ---------- services dropdown (click, keyboard, hover on desktop) ---------- */
document.querySelectorAll('[data-menu]').forEach((item) => {
  const button = item.querySelector('button[aria-controls]');
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  const links = () => [...panel.querySelectorAll('a')];
  let closeTimer;

  const setOpen = (open) => {
    button.setAttribute('aria-expanded', String(open));
    item.classList.toggle('is-open', open);
  };
  const isOpen = () => button.getAttribute('aria-expanded') === 'true';

  button.addEventListener('click', () => setOpen(!isOpen()));
  button.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); links()[0]?.focus(); }
  });
  panel.addEventListener('keydown', (e) => {
    const list = links();
    const i = list.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); list[(i + 1) % list.length].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus(); }
    if (e.key === 'Home') { e.preventDefault(); list[0].focus(); }
    if (e.key === 'End') { e.preventDefault(); list[list.length - 1].focus(); }
  });
  item.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) { setOpen(false); button.focus(); }
  });
  item.addEventListener('focusout', (e) => {
    if (!item.contains(e.relatedTarget)) setOpen(false);
  });
  item.addEventListener('mouseenter', () => {
    if (!desktopNav.matches) return;
    clearTimeout(closeTimer); setOpen(true);
  });
  item.addEventListener('mouseleave', () => {
    if (!desktopNav.matches) return;
    closeTimer = setTimeout(() => setOpen(false), 160);
  });
  document.addEventListener('click', (e) => { if (!item.contains(e.target)) setOpen(false); });
});

/* ---------- accessible mobile drawer ---------- */
const drawer = document.querySelector('[data-drawer]');
const openBtn = document.querySelector('[data-drawer-open]');
if (drawer && openBtn) {
  const closeBtn = drawer.querySelector('[data-drawer-close]');
  const outside = () => [document.querySelector('.site-header'), document.getElementById('main'), document.querySelector('.site-footer'), document.querySelector('.wa-fab'), toTop].filter(Boolean);
  const focusables = () => [...drawer.querySelectorAll('a[href], button:not([disabled])')];

  const open = () => {
    drawer.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
    outside().forEach((el) => el.setAttribute('inert', ''));
    closeBtn.focus();
  };
  const close = (restoreFocus = true) => {
    drawer.hidden = true;
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');
    outside().forEach((el) => el.removeAttribute('inert'));
    if (restoreFocus) openBtn.focus();
  };

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', () => close());
  drawer.addEventListener('click', (e) => { if (e.target === drawer) close(); });
  drawer.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    const items = focusables();
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  drawer.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (link) close(false);
  });
  window.matchMedia('(min-width: 981px)').addEventListener('change', (e) => { if (e.matches && !drawer.hidden) close(false); });
}

/* ---------- scroll reveal (only for elements below the fold, so nothing flickers) ---------- */
const revealEls = [...document.querySelectorAll('.reveal')];
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('reveal-in');
      el.classList.remove('reveal-pending');
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  revealEls.forEach((el) => {
    if (el.getBoundingClientRect().top > window.innerHeight) {
      // stagger siblings in the same list a little
      const index = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      el.style.transitionDelay = `${Math.min(index, 6) * 70}ms`;
      el.classList.add('reveal-pending');
      io.observe(el);
    }
  });
}

/* ---------- card spotlight follows the pointer ---------- */
if (window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('[data-spotlight]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

/* ---------- work-process timeline (ARIA tabs) ---------- */
document.querySelectorAll('[data-process]').forEach((proc) => {
  const tabs = [...proc.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
  let autoplay = null;

  const select = (index, focus = false) => {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      tab.classList.toggle('is-done', i < index);
      panels[i].hidden = !active;
    });
    proc.style.setProperty('--progress', String(index / (tabs.length - 1)));
    if (focus) tabs[index].focus();
  };
  const stop = () => { clearInterval(autoplay); autoplay = null; };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => { stop(); select(i); });
    tab.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      if (next !== null) { e.preventDefault(); stop(); select(next, true); }
    });
  });
  proc.addEventListener('focusin', stop);
  proc.addEventListener('pointerenter', stop);
  select(0);

  // Gentle one-time walkthrough when the timeline first scrolls into view (skipped for reduced motion).
  if (!reduceMotion.matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      let i = 0;
      autoplay = setInterval(() => {
        i += 1;
        if (i >= tabs.length) { stop(); return; }
        select(i);
      }, 2600);
    }, { threshold: 0.5 });
    io.observe(proc);
  }
});

/* ---------- copy registration numbers ---------- */
const copyStatus = document.querySelector('[data-copy-status]');
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.getAttribute('data-copy');
    const label = btn.querySelector('[data-copy-label]');
    try {
      await navigator.clipboard.writeText(value);
      btn.classList.add('is-copied');
      if (label) label.textContent = 'Copied';
      if (copyStatus) copyStatus.textContent = `${value} copied to clipboard.`;
      setTimeout(() => { btn.classList.remove('is-copied'); if (label) label.textContent = 'Copy'; }, 2000);
    } catch {
      if (copyStatus) copyStatus.textContent = 'Copy is not available in this browser. Please select the number manually.';
    }
  });
});

/* ---------- hide any programme date that has already passed ---------- */
const today = new Date();
const todayISO = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
document.querySelectorAll('[data-hide-after]').forEach((el) => {
  if (el.getAttribute('data-hide-after') < todayISO) el.remove();
});

/* ---------- footer year ---------- */
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(today.getFullYear()); });

/* ---------- enquiry form -> WhatsApp ---------- */
const form = document.querySelector('[data-enquiry-form]');
if (form) {
  const errorBox = document.getElementById('form-errors');
  const status = document.getElementById('form-status');
  const interest = form.elements.interest;

  // Preselect a topic from ?interest=... (e.g. links from the internship page).
  const pre = new URLSearchParams(location.search).get('interest');
  if (pre && [...interest.options].some((o) => o.value === pre)) interest.value = pre;

  const rules = [
    { el: form.elements.name, check: (v) => v.trim().length >= 2, msg: 'Please enter your name (at least 2 characters).' },
    { el: interest, check: (v) => v !== '', msg: 'Please choose a service interest.' },
    { el: form.elements.message, check: (v) => v.trim().length >= 10 && v.trim().length <= 1000, msg: 'Please write a message between 10 and 1000 characters.' },
    { el: form.elements.consent, check: (_, el) => el.checked, msg: 'Please confirm that you understand the message will open in WhatsApp.' },
  ];

  const setError = (el, msg) => {
    const err = document.getElementById(`${el.id}-err`);
    if (msg) { el.setAttribute('aria-invalid', 'true'); err.textContent = msg; err.hidden = false; }
    else { el.removeAttribute('aria-invalid'); err.textContent = ''; err.hidden = true; }
  };

  // Clear an error as soon as the field becomes valid.
  rules.forEach(({ el, check }) => {
    el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input', () => {
      if (el.getAttribute('aria-invalid') === 'true' && check(el.value, el)) setError(el, '');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const failed = [];
    rules.forEach(({ el, check, msg }) => {
      const ok = check(el.value, el);
      setError(el, ok ? '' : msg);
      if (!ok) failed.push({ el, msg });
    });

    const list = errorBox.querySelector('ul');
    list.innerHTML = '';
    if (failed.length) {
      failed.forEach(({ el, msg }) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `#${el.id}`;
        a.textContent = msg;
        a.addEventListener('click', (ev) => { ev.preventDefault(); el.focus(); });
        li.append(a);
        list.append(li);
      });
      errorBox.hidden = false;
      status.hidden = true;
      errorBox.focus();
      return;
    }
    errorBox.hidden = true;

    const topic = interest.options[interest.selectedIndex].text;
    const org = form.elements.organisation.value.trim();
    const lines = [
      `Hello ${config.business || 'NAVITECH TECHNOLOGIES'},`,
      '',
      `Name: ${form.elements.name.value.trim()}`,
      org ? `Organisation: ${org}` : null,
      `Service interest: ${topic}`,
      `Preferred reply: ${form.elements.method.value}`,
      '',
      'Message:',
      form.elements.message.value.trim(),
      '',
      '(Prepared using the enquiry form on the website)',
    ].filter((l) => l !== null);

    const number = String(config.whatsapp || '').replace(/\D/g, '');
    const url = `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
    const win = window.open(url, '_blank', 'noopener');

    status.replaceChildren();
    const p1 = document.createElement('p');
    p1.innerHTML = win === null
      ? '<strong>WhatsApp should now be opening with your message.</strong> If nothing happened, use the link below.'
      : '<strong>WhatsApp has been opened with your message prefilled.</strong>';
    const p2 = document.createElement('p');
    p2.textContent = 'Your message has not been sent yet. Review it in WhatsApp and tap Send to reach us. This website has not stored or sent your details.';
    const p3 = document.createElement('p');
    const link = document.createElement('a');
    link.href = url; link.target = '_blank'; link.rel = 'noopener';
    link.textContent = 'Open WhatsApp again';
    p3.append(link);
    status.append(p1, p2, p3);
    status.hidden = false;
  });
}
