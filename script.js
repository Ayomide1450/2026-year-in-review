/**
 * 2026 YEAR IN REVIEW - EDIT YOUR CONTENT HERE
 * ---------------------------------------------
 * Replace the sample moments below with your real 2026 highlights.
 * - date:  short label (e.g. "March 2026", "Summer", "Dec 18")
 * - tag:   a tiny category (e.g. "WIN", "TRAVEL", "GROWTH")
 * - title: the headline for the moment
 * - text:  one or two lines about why it mattered
 * - theme: one of "lime", "pink", "cyan", "orange"
 */
const moments = [
  {
    date: "January 2026",
    tag: "FRESH START",
    title: "Set the tone for the year",
    text: "I started 2026 with a clear intention: do fewer things, but do them with heart. That one decision shaped everything after.",
    theme: "lime"
  },
  {
    date: "March 2026",
    tag: "GROWTH",
    title: "Learned something the hard way",
    text: "A challenge pushed me out of my comfort zone. It wasn't easy, but it taught me more than any easy win could have.",
    theme: "pink"
  },
  {
    date: "May 2026",
    tag: "WIN",
    title: "A win I’ll never forget",
    text: "One of those moments where the work finally paid off. I let myself be proud — and I’m keeping that energy.",
    theme: "cyan"
  },
  {
    date: "July 2026",
    tag: "ADVENTURE",
    title: "A memory that felt like summer",
    text: "A day/place/people that reminded me life is bigger than my to-do list. Replace this with your favorite 2026 adventure.",
    theme: "orange"
  },
  {
    date: "September 2026",
    tag: "PEOPLE",
    title: "The people who made it better",
    text: "The real highlight was who I got to share the year with. Old friends, new faces, and the ones who always show up.",
    theme: "pink"
  },
  {
    date: "November 2026",
    tag: "LESSON",
    title: "The lesson I’m taking with me",
    text: "I learned to trust the process, celebrate small progress, and be kinder to myself on the messy days.",
    theme: "lime"
  },
  {
    date: "December 2026",
    tag: "GRATEFUL",
    title: "Ending the year with gratitude",
    text: "Looking back, it wasn’t perfect — but it was real, it was mine, and I’m grateful for every chapter.",
    theme: "cyan"
  }
];

// Optional: personalize the closing quote
const closingQuote = "I didn't do everything perfectly, but I kept going — and that made all the difference.";

/* ---- Render moments ---- */
const grid = document.getElementById('momentsGrid');
const countEl = document.getElementById('momentCount');

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cardClass(index) {
  // make a bento-like rhythm: first and fifth are wide
  if (index === 0) return 'moment-card featured';
  if (index === 4) return 'moment-card featured-alt';
  return 'moment-card';
}

function renderMoments() {
  if (!grid) return;
  grid.innerHTML = moments.map((m, i) => {
    const theme = ['lime', 'pink', 'cyan', 'orange'].includes(m.theme) ? m.theme : 'lime';
    const num = String(i + 1).padStart(2, '0');
    return `
      <article class="${cardClass(i)} theme-${theme} reveal">
        <div class="moment-top">
          <span class="moment-index">${num} / ${String(moments.length).padStart(2, '0')}</span>
          <span class="moment-date">${escapeHTML(m.date || '')}</span>
        </div>
        <div>
          <p class="moment-tag">${escapeHTML(m.tag || 'MOMENT')}</p>
          <h3 class="moment-title">${escapeHTML(m.title || '')}</h3>
          <p class="moment-text">${escapeHTML(m.text || '')}</p>
        </div>
        <div class="glow" aria-hidden="true"></div>
      </article>`;
  }).join('');

  if (countEl) countEl.textContent = String(moments.length);
}

function applyQuote() {
  const el = document.getElementById('closingQuote');
  if (el && closingQuote) el.textContent = `"${closingQuote}"`;
}

/* ---- Scroll reveal ---- */
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach(el => io.observe(el));
}

/* ---- Share / copy link ---- */
async function sharePage() {
  const status = document.getElementById('shareStatus');
  const data = {
    title: 'My 2026 Year in Review',
    text: 'Check out my 2026 year in review!',
    url: window.location.href
  };

  if (navigator.share) {
    try {
      await navigator.share(data);
      if (status) status.textContent = 'Thanks for sharing!';
      return;
    } catch (e) {
      // user cancelled or share failed; fall back to copy
      if (e && e.name === 'AbortError') return;
    }
  }

  try {
    await navigator.clipboard.writeText(window.location.href);
    if (status) status.textContent = 'Link copied to clipboard.';
  } catch (e) {
    // last-resort fallback
    const ta = document.createElement('textarea');
    ta.value = window.location.href;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      if (status) status.textContent = 'Link copied to clipboard.';
    } catch (_) {
      if (status) status.textContent = 'Could not copy the link. Copy it from the address bar.';
    }
    document.body.removeChild(ta);
  }
  setTimeout(() => { if (status) status.textContent = ''; }, 3000);
}

function initShare() {
  const shareBtn = document.getElementById('shareBtn');
  const copyBtn = document.getElementById('copyLinkBtn');
  if (shareBtn) shareBtn.addEventListener('click', sharePage);
  if (copyBtn) copyBtn.addEventListener('click', sharePage);
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', () => {
  renderMoments();
  applyQuote();
  initReveal();
  initShare();
});
