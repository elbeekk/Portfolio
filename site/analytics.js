// Google Analytics 4 + custom events for the portfolio.
// 1. Create a GA4 property + web stream for https://elbek-mirzamakhmudov.uz
// 2. Paste its Measurement ID below (looks like G-XXXXXXXXXX).
const GA_ID = 'G-72CC3FVBPZ'; // GA4 property "elbek-mirzamakhmudov.uz", web stream "Portfolio website"

(function () {
  const isLocal = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const enabled = /^G-[A-Z0-9]{6,}$/.test(GA_ID) && GA_ID !== 'G-XXXXXXXXXX' && !isLocal;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };

  if (enabled) {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.append(s);
    gtag('js', new Date());
    gtag('config', GA_ID);
  }

  // Send an event (logged to the console while developing locally).
  function track(name, params) {
    if (enabled) gtag('event', name, params || {});
    else if (isLocal) console.debug('[analytics]', name, params || {});
  }
  window.track = track;

  // App launches are recorded by the phone in app.js.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    const row = a.closest('.work-row');
    const crumb = document.querySelector('.study-crumb [aria-current="page"]');
    const company = a.closest('.company');
    const app = ((row ? row.querySelector('h3') : crumb || company)?.textContent || '').trim();
    const where = row ? 'apps_section' : crumb ? 'case_study' : company ? 'experience' : 'other';
    if (/apps\.apple\.com/.test(href)) track('store_click', { app_name: app, store: 'app_store', placement: where });
    else if (/play\.google\.com/.test(href)) track('store_click', { app_name: app, store: 'google_play', placement: where });
    else if (/\.pdf$/i.test(href)) track('cv_download');
    else if (href.startsWith('mailto:')) track('contact_click', { method: 'email' });
    else if (/linkedin\.com/.test(href)) track('contact_click', { method: 'linkedin' });
  });

  // Which sections people actually reach.
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (en.isIntersecting) {
        io.unobserve(en.target);
        track('section_view', { section: en.target.id });
      }
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('#about, #apps, #experience, #contact').forEach((el) => io.observe(el));
  });
})();
