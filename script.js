/* =====================================================
   Café Zeitlos – Global JavaScript
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initReviewsSlider();
  initCookieBanner();
  markActiveNav();
  updateOpenStatus();
  if (typeof AOS !== 'undefined') AOS.init({ duration: 750, once: true, offset: 70 });
  if (document.querySelector('#reservationForm')) initReservationForm();
});

/* ── Header scroll effect ────────────────────────── */
function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;
  const update = () => header.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ── Mobile hamburger menu ───────────────────────── */
function initMobileMenu() {
  const btn  = document.querySelector('.hamburger');
  const menu = document.querySelector('.nav-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const open = btn.classList.toggle('active');
    menu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  menu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      btn.classList.remove('active');
      menu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      btn.classList.remove('active');
      menu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ── Highlight active nav link ───────────────────── */
function markActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) a.classList.add('active');
  });
}

/* ── Reviews slider ──────────────────────────────── */
function initReviewsSlider() {
  const track   = document.querySelector('.reviews-track');
  if (!track) return;
  const cards   = track.querySelectorAll('.review-card');
  const dots    = document.querySelectorAll('.reviews-dot');
  const prevBtn = document.querySelector('.reviews-prev');
  const nextBtn = document.querySelector('.reviews-next');
  let current   = 0;
  let timer;

  function goTo(i) {
    current = ((i % cards.length) + cards.length) % cards.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, idx) => d.classList.toggle('active', idx === current));
  }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 5500);
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetTimer(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetTimer(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); resetTimer(); }));

  let tx = 0;
  track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const dx = tx - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 50) { goTo(current + (dx > 0 ? 1 : -1)); resetTimer(); }
  });

  goTo(0);
  resetTimer();
}

/* ── Cookie banner ───────────────────────────────── */
function initCookieBanner() {
  const banner = document.querySelector('.cookie-banner');
  if (!banner || localStorage.getItem('cz_cookie')) return;
  setTimeout(() => banner.classList.add('show'), 1800);
  document.querySelector('.cookie-accept')?.addEventListener('click', () => {
    localStorage.setItem('cz_cookie', 'accepted');
    banner.classList.remove('show');
  });
  document.querySelector('.cookie-decline')?.addEventListener('click', () => {
    localStorage.setItem('cz_cookie', 'declined');
    banner.classList.remove('show');
  });
}

/* ── Live open/closed status ─────────────────────── */
function updateOpenStatus() {
  const el = document.querySelector('.current-status');
  if (!el) return;
  const now   = new Date();
  const day   = now.getDay();
  const mins  = now.getHours() * 60 + now.getMinutes();
  let isOpen  = false;
  if (day >= 2 && day <= 5) isOpen = mins >= 540  && mins < 1020;      // Di–Fr 09:00–17:00
  else if (day === 0 || day === 6) isOpen = mins >= 570 && mins < 900;  // Sa+So 09:30–15:00
  el.innerHTML = isOpen
    ? '<span class="status-badge open-badge"><span class="status-dot"></span>&nbsp;Jetzt geöffnet</span>'
    : '<span class="status-badge closed-badge"><span class="status-dot"></span>&nbsp;Derzeit geschlossen</span>';
}

/* ── Reservation form (reservierung.html) ────────── */
function initReservationForm() {
  const form = document.querySelector('#reservationForm');
  if (!form) return;

  const dateInput = form.querySelector('#datum');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

  form.addEventListener('submit', e => {
    e.preventDefault();

    const vorname  = form.vorname.value.trim();
    const nachname = form.nachname.value.trim();
    const email    = form.email.value.trim();
    const telefon  = form.telefon.value.trim() || '–';
    const datum    = form.datum.value;
    const uhrzeit  = form.uhrzeit.value;
    const personen = form.personen.value;
    const anlass   = form.anlass.value || '–';
    const wuensche = form.wuensche.value.trim() || '–';

    const subject = `Tischreservierung – ${vorname} ${nachname} – ${datum} um ${uhrzeit}`;
    const body =
`Guten Tag,

ich möchte einen Tisch im Café Zeitlos reservieren:

──────────────────────────
Name:      ${vorname} ${nachname}
E-Mail:    ${email}
Telefon:   ${telefon}
──────────────────────────
Datum:     ${datum}
Uhrzeit:   ${uhrzeit}
Personen:  ${personen}
Anlass:    ${anlass}
──────────────────────────
Besondere Wünsche:
${wuensche}
──────────────────────────

Mit freundlichen Grüßen
${vorname} ${nachname}`;

    window.location.href =
      'mailto:' + CAFE_CONFIG.email  // ✏️ E-Mail in config.js ändern
      + '?subject=' + encodeURIComponent(subject)
      + '&body='    + encodeURIComponent(body);

    setTimeout(() => {
      form.style.display = 'none';
      document.querySelector('.form-success').style.display = 'block';
    }, 800);
  });
}

/* ── Speisekarte category scroll ─────────────────── */
document.querySelectorAll('.menu-nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.menu-nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const target = document.querySelector(btn.dataset.target);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
