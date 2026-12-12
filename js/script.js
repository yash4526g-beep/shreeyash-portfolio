/* ==========================================================================
   Shreeyash G. portfolio scripts (vanilla ES6+, no libraries, no backend)
   ========================================================================== */
'use strict';

/* ---------- 1. EDIT THIS: your contact details ----------------------------
   Leave a value as '' until you have it. The site will show a placeholder. */
const CONFIG = {
  email: '',     // e.g. 'yourname@example.com'
  linkedin: '',  // e.g. 'https://www.linkedin.com/in/your-id'
  github: '',    // e.g. 'https://github.com/your-username'
  youtube: ''    // e.g. 'https://www.youtube.com/@yourchannel'
};

const ROLES = [
  'Aspiring Business Analyst',
  'AI and Business Enthusiast',
  'Future Business Leader',
  'Technology and Entrepreneurship Enthusiast'
];

const NOTES = {
  business: 'Business: analysis, strategy, management and marketing fundamentals, plus an MBA in progress.',
  tech: 'Technology: B.Com (IT), C programming, HTML and CSS. Python and Java are in progress.',
  ai: 'AI: generative AI tools, prompt engineering, vibe coding and Google’s Introduction to AI/ML.',
  none: 'Select a circle to see what I bring to it.'
};

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 2. Contact, social, project and credential links ------------- */
let toastTimer;
function toast(message) {
  const el = $('.toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function openExternally(link, url) {
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
}

function setupLinks() {
  $$('[data-link]').forEach(link => {
    const key = link.dataset.link;
    const value = CONFIG[key].trim();
    if (value) {
      if (key === 'email') link.href = `mailto:${value}`;
      else openExternally(link, value);
      const label = $('.value', link);
      if (label) label.textContent = value.replace(/^https?:\/\/(www\.)?/, '');
    } else {
      link.addEventListener('click', () => toast('This link hasn’t been added yet.'));
    }
  });

  $$('a[data-url]').forEach(link => {
    const url = link.dataset.url.trim();
    if (url) { openExternally(link, url); return; }
    link.classList.add('is-pending');
    link.setAttribute('role', 'button');
    link.tabIndex = 0;
    $('span', link).textContent += ' (not added yet)';
    const notify = event => { event.preventDefault(); toast('This link hasn’t been added yet.'); };
    link.addEventListener('click', notify);
    link.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') notify(e); });
  });
}

/* ---------- 3. Navigation ------------------------------------------------- */
function setupNav() {
  const header = $('.site-header');
  const button = $('.menu-btn');
  const list = $('#nav-list');
  const toTop = $('.to-top');

  const setMenu = open => {
    list.classList.toggle('open', open);
    header.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  button.addEventListener('click', () => setMenu(!list.classList.contains('open')));
  list.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && list.classList.contains('open')) { setMenu(false); button.focus(); }
  });
  document.addEventListener('click', e => { if (!header.contains(e.target)) setMenu(false); });

  // Active section indicator. Sections without a menu item belong to the one before.
  const links = $$('a', list);
  const alias = { leadership: 'experience', learning: 'experience' };
  const sections = $$('main > section');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
    toTop.classList.toggle('show', window.scrollY > 700);
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    let current = sections[0].id;
    sections.forEach(s => { if (s.getBoundingClientRect().top <= window.innerHeight * 0.35) current = s.id; });
    if (atEnd) current = 'contact';
    current = alias[current] || current;
    links.forEach(a => {
      if (a.hash === `#${current}`) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));
}

/* ---------- 4. Hero: typing effect, circles, pointer light --------------- */
function setupTyping() {
  if (reducedMotion) return;
  const target = $('#typed');
  let role = 0, length = ROLES[0].length, deleting = true;
  const tick = () => {
    length += deleting ? -1 : 1;
    target.textContent = ROLES[role].slice(0, length);
    let delay = deleting ? 30 : 60;
    if (!deleting && length === ROLES[role].length) { deleting = true; delay = 1800; }
    else if (deleting && length === 0) { deleting = false; role = (role + 1) % ROLES.length; delay = 300; }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 1800);
}

function setupVenn() {
  const venn = $('.venn');
  const nodes = $$('.node', venn);
  nodes.forEach(node => node.addEventListener('click', () => {
    const key = node.getAttribute('aria-pressed') === 'true' ? '' : node.dataset.node;
    venn.dataset.active = key;
    nodes.forEach(n => n.setAttribute('aria-pressed', String(n.dataset.node === key)));
    $('.venn-note').textContent = NOTES[key || 'none'];
  }));

  const hero = $('.hero');
  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const box = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', `${e.clientX - box.left}px`);
    hero.style.setProperty('--my', `${e.clientY - box.top}px`);
  });
}

/* ---------- 5. Filtering and search -------------------------------------- */
function setupFilters() {
  const state = {};
  const apply = name => {
    const items = name === 'skills' ? $$('.skill-card') : $$(`[data-list="${name}"] > article`);
    const { filter = 'all', query = '' } = state[name];
    let shown = 0;
    items.forEach(item => {
      const match = (filter === 'all' || item.dataset.category === filter)
        && item.textContent.toLowerCase().includes(query);
      item.hidden = !match;
      if (match) { shown++; item.classList.remove('pre'); }
    });
    const empty = $(`[data-empty="${name}"]`);
    if (empty) empty.hidden = shown > 0;
  };

  $$('[data-filter-group]').forEach(group => {
    const name = group.dataset.filterGroup;
    state[name] = state[name] || {};
    group.addEventListener('click', e => {
      const chip = e.target.closest('[data-filter]');
      if (!chip) return;
      $$('[data-filter]', group).forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
      state[name].filter = chip.dataset.filter;
      apply(name);
    });
  });

  $$('[data-search]').forEach(input => {
    const name = input.dataset.search;
    state[name] = state[name] || {};
    input.addEventListener('input', () => {
      state[name].query = input.value.trim().toLowerCase();
      apply(name);
    });
  });
}

/* ---------- 6. Scroll reveal and counters -------------------------------- */
function setupReveal() {
  const certCounter = $('[data-count-certs]');
  const total = String($$('[data-list="certs"] > article').length);
  certCounter.dataset.count = certCounter.textContent = total;

  if (reducedMotion || !('IntersectionObserver' in window)) return;

  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.remove('pre');
    reveal.unobserve(entry.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('pre'); reveal.observe(el); }
  });

  const count = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    count.unobserve(entry.target);
    const el = entry.target, end = Number(el.dataset.count), start = performance.now();
    const step = now => {
      const t = Math.min(Math.max((now - start) / 1100, 0), 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach(el => count.observe(el));
}

/* ---------- Start ---------------------------------------------------------- */
setupLinks();
setupNav();
setupTyping();
setupVenn();
setupFilters();
setupReveal();
$('#year').textContent = new Date().getFullYear();
