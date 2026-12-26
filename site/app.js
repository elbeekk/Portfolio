/* Interactive portfolio, app previews and screenshot galleries. */

const SITE_URL = 'https://elbek-mirzamakhmudov.uz';
const EMAIL = document.body.dataset.email || '';
const LINKEDIN = 'https://www.linkedin.com/in/elbek-m';
const GITHUB = 'https://github.com/elbeekk';

// ---------- Language ----------
const LANG = document.documentElement.lang || 'en';
const STR = Object.assign({}, (window.I18N || {}).en, (window.I18N || {})[LANG]);
const T = (key, vars) => String(STR[key] ?? key).replace(/\{(\w+)\}/g, (_, v) => (vars && vars[v] !== undefined ? vars[v] : ''));
const LANG_URLS = { en: '/', ru: '/ru/', uz: '/uz/' };
function setLanguage(lang) {
  try { localStorage.setItem('lang', lang); } catch (_) { /* private mode */ }
  if (lang !== LANG) location.href = LANG_URLS[lang] + location.hash;
}
// ---------- Real apps (shown as a few key screens) ----------
const APPS = [
  {
    id: 'magnit',
    name: 'Magnit',
    icon: '/assets/ios/icon-magnit.webp',
    title: T('magnit_title'),
    what: T('magnit_what'),
    did: T('magnit_did'),
    result: T('magnit_result'),
    stores: {
      ios: 'https://apps.apple.com/app/id6739335893',
      android: 'https://play.google.com/store/apps/details?id=uz.aigroup.magnit.android',
    },
  },
  {
    id: 'sawab',
    name: 'Sawab',
    icon: '/assets/ios/icon-sawab.webp',
    title: T('sawab_title'),
    what: T('sawab_what'),
    did: T('sawab_did'),
    result: T('sawab_result'),
    stores: {
      ios: 'https://apps.apple.com/app/id6760175448',
      android: 'https://play.google.com/store/apps/details?id=app.sawab.com',
    },
  },
  {
    id: 'camping',
    name: 'Camping',
    icon: '/assets/ios/icon-camping.webp',
    title: T('camping_title'),
    what: T('camping_what'),
    did: T('camping_did'),
    result: T('camping_result'),
    stores: { ios: 'https://apps.apple.com/app/id6761032968' }, // Swift Student Challenge winner, iPhone & iPad only
    award: T('ssc_rating'), // not a job: listed under Awards in Experience
  },
];

// ---------- Icons: Apple's own iOS 27 icons (site/assets/ios) for the portfolio's "system apps" ----------
const IOS_ICON = {
  about: 'contacts', experience: 'reminders', screens: 'photos', location: 'maps', settings: 'settings',
  contact: 'messages', share: 'safari', mail: 'mail', in: 'linkedin',
};
const iconSrc = (key) => `/assets/ios/icon-${IOS_ICON[key] || key}.webp`;

// ---------- The real apps' screens ----------
// Edge-to-edge iPhone 17 frames (402 x 874 pt), built by tools/build_app_screens.py. `bar` is the status-bar text
// colour the app uses on that screen. `hot` are the app's own tabs and buttons, in pt: [x, y, w, h, action, label, round?]
// Actions: tab:<screen> (switch tab), push:<screen> (open on top, iOS push), back (iOS pop), soon (lives in the full app).
const MAGNIT_TABS = [
  [22, 780, 68, 58, 'tab:home', 'shot_home'], [93, 780, 68, 58, 'tab:catalog', 'shot_catalog'],
  [164, 780, 68, 58, 'tab:cart', 'shot_cart'], [235, 780, 68, 58, 'soon', 'tab_profile'], [322, 776, 64, 64, 'soon', 'shot_loyalty', true],
];
const APP_UI = {
  magnit: {
    start: 'home',
    screens: {
      home: { bar: 'light', label: 'shot_home', hot: [...MAGNIT_TABS,
        [20, 132, 308, 44, 'tab:catalog', 'search'], [10, 522, 382, 94, 'tab:catalog', 'shot_catalog'], [344, 626, 44, 44, 'tab:catalog', 'shot_catalog', true]] },
      catalog: { bar: 'light', label: 'shot_catalog', hot: [...MAGNIT_TABS, [8, 67, 44, 44, 'tab:home', 'home_aria', true]] },
      cart: { bar: 'dark', label: 'shot_cart', hot: [...MAGNIT_TABS, [154, 704, 226, 48, 'soon', 'shot_checkout'], [356, 67, 44, 44, 'soon', 'shot_cart', true]] },
    },
  },
  camping: { // native SwiftUI: large titles, grouped cards, the standard Back button
    start: 'home',
    screens: {
      home: { bar: 'dark', label: 'shot_guide', hot: [
        [16, 604, 370, 84, 'push:category', 'shot_category'], [16, 698, 370, 84, 'soon', 'shot_category'],
        [16, 792, 370, 82, 'soon', 'shot_category'], [16, 397, 370, 66, 'soon', 'shot_topic'],
        [16, 476, 370, 66, 'soon', 'shot_topic'], [6, 57, 46, 46, 'soon', 'sys_about', true], [349, 57, 46, 46, 'soon', 'search', true]] },
      category: { bar: 'dark', label: 'shot_category', hot: [
        [6, 58, 96, 44, 'back', 'back_aria'], [16, 287, 370, 122, 'push:topic', 'shot_topic'],
        [16, 420, 370, 122, 'soon', 'shot_topic'], [16, 553, 370, 122, 'soon', 'shot_topic']] },
      topic: { bar: 'dark', label: 'shot_topic', hot: [[6, 58, 96, 44, 'back', 'back_aria']] },
    },
  },
  sawab: {
    start: 'home',
    screens: {
      home: { bar: 'dark', label: 'shot_home', hot: [
        [30, 602, 154, 192, 'push:product', 'shot_box'], [16, 498, 370, 96, 'push:product', 'shot_box'],
        [318, 790, 68, 68, 'push:cart', 'shot_cart', true], [20, 796, 72, 58, 'tab:home', 'shot_home'],
        [91, 796, 72, 58, 'soon', 'tab_browse'], [162, 796, 72, 58, 'soon', 'tab_orders'], [233, 796, 72, 58, 'soon', 'tab_profile']] },
      product: { bar: 'light', label: 'shot_box', hot: [
        [7, 58, 48, 48, 'back', 'back_aria', true], [150, 810, 236, 52, 'push:cart', 'shot_cart'], [16, 656, 370, 62, 'soon', 'shot_box']] },
      cart: { bar: 'dark', label: 'shot_cart', hot: [[12, 70, 50, 50, 'back', 'back_aria', true], [17, 815, 368, 52, 'soon', 'shot_checkout']] },
    },
  },
};
const screenSrc = (app, screen) => `/assets/screens/${app}-${screen}.webp`;
// Key screens, also listed in the Screens app and the phone-width showcase.
const SHOTS = Object.entries(APP_UI).flatMap(([app, ui]) => Object.entries(ui.screens)
  .map(([screen, def]) => ({ app, screen, src: screenSrc(app, screen), label: T(def.label) })));

// ---------- System apps ----------
const SYS = {
  about: { name: T('sys_about'), sub: T('sys_about_sub'), keywords: T('sys_about_kw') },
  experience: { name: T('sys_experience'), sub: T('sys_experience_sub'), keywords: T('sys_experience_kw') + ' magnit sawab' },
  screens: { name: T('sys_screens'), sub: T('sys_screens_sub'), keywords: T('sys_screens_kw') },
  location: { name: T('sys_location'), sub: T('sys_location_sub'), keywords: T('sys_location_kw') },
  settings: { name: T('sys_settings'), sub: T('sys_settings_sub'), keywords: T('sys_settings_kw') },
  contact: { name: T('sys_contact'), sub: T('sys_contact_sub'), keywords: T('sys_contact_kw') },
  share: { name: T('sys_share'), sub: T('sys_share_sub'), keywords: T('sys_share_kw'), action: () => sharePortfolio() },
};
const PAGES = { 1: ['magnit', 'sawab', 'camping', 'about', 'experience', 'screens', 'location'], 2: ['share'] };
const NAMES = Object.fromEntries([...APPS.map((a) => [a.id, a.name]), ...Object.entries(SYS).map(([k, v]) => [k, v.name])]);

// ---------- Elements & state ----------
const $ = (id) => document.getElementById(id);
const els = {
  screen: $('screen'), lock: $('lock'), lockDate: $('lockDate'), home: $('home'), pager: $('pager'), pill: $('searchPill'),
  spot: $('spot'), spotInput: $('spotInput'), spotSuggest: $('spotSuggest'), spotResults: $('spotResults'),
  sys: $('sys'), sysBody: $('sysBody'), app: $('app'), appStack: $('appStack'), appBar: $('appBar'), toast: $('toast'),
  homeBtn: $('homeBtn'), sheet: $('sheet'), sheetClose: $('sheetClose'), sheetTitle: $('sheetTitle'), sheetIcon: $('sheetIcon'), sheetSys: $('sheetSys'),
};
const store = {
  get: (k, d) => { try { return localStorage.getItem('phone.' + k) || d; } catch (_) { return d; } },
  set: (k, v) => { try { localStorage.setItem('phone.' + k, v); } catch (_) { /* private mode */ } },
};
const WALLS = ['ios', 'ocean', 'graphite'];
const state = { theme: document.documentElement.dataset.scheme || store.get('theme', 'light'), wall: WALLS.includes(store.get('wall', 'ios')) ? store.get('wall', 'ios') : 'ios', shotFilter: 'all' };
const isNarrow = () => window.matchMedia('(max-width: 760px)').matches;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const duration = (milliseconds) => reducedMotion.matches ? 0 : milliseconds;
const track = (name, params) => { if (window.track) window.track(name, params); };
// Phone changes made by the page (pair, demo): no focus moves, no analytics, no hint, no sheet.
let quiet = 0;
const quietly = (fn) => { quiet++; try { return fn(); } finally { quiet--; } };

// ---------- Status bars & clocks ----------
const SBAR_ICONS = '<img class="sb-icons on-dark" src="/assets/ios/sbar-icons-white.png" alt=""><img class="sb-icons on-light" src="/assets/ios/sbar-icons-black.png" alt="">';
document.querySelectorAll('[data-sbar]').forEach((el) => {
  el.innerHTML = `${el.hasAttribute('data-noclock') ? '' : '<span class="sb-time js-clock"></span>'}${SBAR_ICONS}`;
});

// Browsers often ship no Uzbek date data ("M12 2, Wed"), so Uzbek is formatted by hand.
const UZ_DAYS = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'];
const UZ_MONTHS = ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avg', 'sen', 'okt', 'noy', 'dek'];
function formatLockDate(d) {
  if (LANG === 'uz') return `${UZ_DAYS[d.getDay()]} ${d.getDate()}-${UZ_MONTHS[d.getMonth()]}`;
  const s = d.toLocaleDateString(T('date_locale'), { weekday: 'short', month: 'short', day: 'numeric' }).replace(/,/g, '').replace(/\.(?=\s|$)/g, '');
  return s.charAt(0).toUpperCase() + s.slice(1); // "ср 2 дек" → "Ср 2 дек", as on iOS
}

const tashkentTime = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tashkent', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
function tick() {
  const d = new Date();
  const hour = LANG === 'en' ? (d.getHours() % 12 || 12) : d.getHours(); // iOS: 12-hour without AM/PM in English
  const t = `${hour}:${String(d.getMinutes()).padStart(2, '0')}`;
  document.querySelectorAll('.js-clock').forEach((el) => { el.textContent = t; });
  els.lockDate.textContent = formatLockDate(d);
  // Analog clock widget shows Elbek's local time (Tashkent).
  const [h, m, s] = tashkentTime.format(d).split(':').map(Number);
  const rot = (id, deg) => { const el = $(id); if (el) el.setAttribute('transform', `rotate(${deg} 50 50)`); };
  rot('hHand', (h % 12) * 30 + m * 0.5);
  rot('mHand', m * 6 + s * 0.1);
  rot('sHand', s * 6);
  const loc = $('locTime');
  if (loc) loc.textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
(function drawTicks() {
  const g = $('clockTicks');
  if (!g) return;
  let html = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    const r1 = i % 3 === 0 ? 34 : 37.5;
    html += `<line x1="${50 + r1 * Math.sin(a)}" y1="${50 - r1 * Math.cos(a)}" x2="${50 + 41 * Math.sin(a)}" y2="${50 - 41 * Math.cos(a)}" stroke="#1c1c1e" stroke-width="${i % 3 === 0 ? 2.2 : 1.2}" stroke-linecap="round"/>`;
  }
  g.innerHTML = html;
})();
tick();
setInterval(tick, 1000);

// ---------- Theme & wallpaper ----------
function applyPrefs() {
  els.screen.dataset.theme = state.theme;
  els.sheetSys.dataset.theme = state.theme;
  if (state.wall === 'ios') delete els.screen.dataset.wall; else els.screen.dataset.wall = state.wall;
}
applyPrefs();
document.addEventListener('schemechange', (e) => {
  if (state.theme === e.detail) return;
  state.theme = e.detail;
  applyPrefs();
  [els.sysBody, els.sheetSys].forEach((c) => { if (c.dataset.app === 'settings' && !c.hidden) renderSys(c, 'settings'); });
});

// ---------- Phone scale ----------
const phoneFrame = $('phone');
const phoneDevice = phoneFrame.querySelector('.device');
let phoneScale = 1;
function fitPhone() {
  const width = phoneFrame.getBoundingClientRect().width;
  if (!width) return;
  phoneScale = width / phoneDevice.offsetWidth;
  phoneDevice.style.transform = `scale(${phoneScale})`;
}
fitPhone();
new ResizeObserver(fitPhone).observe(phoneFrame);

// ---------- Info panel ----------

// ---------- Icons ----------
function glyphHTML(id) {
  const app = APPS.find((a) => a.id === id);
  return `<img src="${app ? app.icon : iconSrc(id)}" alt="">`;
}
function iconButton(id) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'app-icon';
  b.dataset.open = id;
  b.setAttribute('aria-label', T('open_x', { name: NAMES[id] }));
  b.innerHTML = `${glyphHTML(id)}<span class="app-label">${NAMES[id]}</span>`;
  return b;
}
document.querySelectorAll('.icons[data-page]').forEach((grid) => {
  PAGES[grid.dataset.page].forEach((id) => grid.append(iconButton(id)));
});

// ---------- Lock screen ----------
function unlock() {
  if (!els.screen.classList.contains('locked')) return;
  const focusHome = document.activeElement === els.lock;
  els.screen.classList.remove('locked');
  els.lock.inert = true;
  els.home.inert = false;
  if (focusHome) els.home.querySelector('[data-open]').focus({ preventScroll: true });
  if (!quiet) track('phone_unlock');
}
// Swipe up (the lock screen follows the finger) or tap to unlock.
let lockY = null;
els.lock.addEventListener('pointerdown', (e) => { lockY = e.clientY; els.lock.setPointerCapture(e.pointerId); });
els.lock.addEventListener('pointermove', (e) => {
  if (lockY === null) return;
  const dy = Math.max(0, (lockY - e.clientY) / phoneScale);
  els.lock.style.transition = 'none';
  els.lock.style.transform = dy ? `translateY(${-dy}px)` : '';
});
els.lock.addEventListener('pointerup', (e) => {
  if (lockY === null) return;
  const dy = (lockY - e.clientY) / phoneScale;
  lockY = null;
  els.lock.style.transition = '';
  els.lock.style.transform = '';
  if (dy > 40 || Math.abs(dy) < 6) {
    const note = Math.abs(dy) < 6 ? document.elementFromPoint(e.clientX, e.clientY)?.closest('.notif[data-app]') : null;
    unlock();
    if (note) setTimeout(() => openAny(note.dataset.app), duration(420));   // after the lock has slid away
  }
});
els.lock.addEventListener('pointercancel', () => {
  lockY = null;
  els.lock.style.transition = '';
  els.lock.style.transform = '';
});
els.lock.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); unlock(); } });
els.lock.addEventListener('click', (e) => { if (e.detail === 0) unlock(); });

// ---------- Home pages: swipe, page dots, pull-down search ----------
const dots = [...document.querySelectorAll('.pill-dots i')];
let swipeTimer = null;
function updateDots() {
  const i = Math.round(els.pager.scrollLeft / Math.max(1, els.pager.clientWidth));
  dots.forEach((d, k) => d.classList.toggle('on', k === i));
}
updateDots();
els.pager.addEventListener('scroll', () => {
  updateDots();
  els.home.classList.add('swiping');
  clearTimeout(swipeTimer);
  swipeTimer = setTimeout(() => els.home.classList.remove('swiping'), 1200);
}, { passive: true });

let drag = null;
let suppressClick = false;
els.pager.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  drag = { x: e.clientX, y: e.clientY, left: els.pager.scrollLeft, axis: null, mouse: e.pointerType === 'mouse' };
});
window.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  const dy = e.clientY - drag.y;
  if (!drag.axis && Math.hypot(dx, dy) > 6) drag.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
  if (drag.axis === 'x' && drag.mouse) {
    els.pager.classList.add('dragging');
    els.pager.scrollLeft = drag.left - dx / phoneScale;
  }
  if (drag.axis === 'y' && dy > 45) { // pull down anywhere on the home screen → Spotlight
    suppressClick = true;
    drag = null;
    openSpot();
  }
});
window.addEventListener('pointerup', () => {
  if (!drag) return;
  if (drag.axis) suppressClick = true;
  if (drag.axis === 'x' && drag.mouse) {
    const w = els.pager.clientWidth;
    els.pager.classList.remove('dragging');
    els.pager.scrollTo({ left: Math.round(els.pager.scrollLeft / w) * w, behavior: 'smooth' });
  }
  drag = null;
  setTimeout(() => { suppressClick = false; }, 0);
});
els.pager.addEventListener('click', (e) => { if (suppressClick) { e.stopPropagation(); e.preventDefault(); } }, true);
els.pill.addEventListener('click', openSpot);

// ---------- Spotlight ----------
const ITEMS = [
  ...APPS.map((a) => ({ id: a.id, name: a.name, sub: a.award || T('real_app'), keywords: `${a.title} ${a.award || ''} swift wwdc`.trim() })),
  ...Object.entries(SYS).map(([id, v]) => ({ id, name: v.name, sub: v.sub, keywords: v.keywords })),
  { id: 'mailto', name: T('email_elbek'), sub: EMAIL, keywords: 'contact hire', href: `mailto:${EMAIL}`, glyph: 'mail' },
  { id: 'linkedin', name: 'LinkedIn', sub: 'linkedin.com/in/elbek-m', keywords: 'profile contact', href: LINKEDIN, glyph: 'in' },
];
function miniGlyph(item) {
  return item.glyph ? `<img src="${iconSrc(item.glyph)}" alt="">` : glyphHTML(item.id);
}
function renderResults(q) {
  const query = q.trim().toLowerCase();
  els.spotResults.replaceChildren();
  if (!query) return;
  ITEMS.filter((it) => `${it.name} ${it.sub} ${it.keywords}`.toLowerCase().includes(query)).forEach((it) => {
    const row = document.createElement(it.href ? 'a' : 'button');
    row.className = 'spot-row';
    if (it.href) { row.href = it.href; if (!it.href.startsWith('mailto')) { row.target = '_blank'; row.rel = 'noopener'; } }
    else { row.type = 'button'; row.dataset.open = it.id; }
    row.innerHTML = `<span class="mini">${miniGlyph(it)}</span><span>${it.name}<small>${it.sub}</small></span>`;
    row.addEventListener('click', () => { track('phone_search', { query: query.slice(0, 40), result: it.name }); closeSpot(); });
    els.spotResults.append(row);
  });
}
['magnit', 'sawab', 'experience', 'about'].forEach((id) => els.spotSuggest.append(iconButton(id)));
function openSpot() {
  if (els.screen.classList.contains('locked') || !els.spot.hidden) return;
  els.spot.hidden = false;
  els.home.inert = true;
  els.spotInput.value = '';
  renderResults('');
  setTimeout(() => els.spotInput.focus({ preventScroll: true }), 60);
}
function closeSpot() {
  if (els.spot.hidden) return;
  els.spot.hidden = true;
  els.home.inert = false;
  els.pill.focus({ preventScroll: true });
}
els.spotInput.addEventListener('input', () => renderResults(els.spotInput.value));
els.spot.addEventListener('click', (e) => {
  if (e.target === els.spot || e.target.classList.contains('spot-label')) closeSpot();
});

// ---------- System app screens ----------
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CHEV = '<span class="chev" aria-hidden="true"><svg viewBox="0 0 8.33 13" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M1.6 1.3l5.3 5.2-5.3 5.2"/></svg></span>';
const row = ({ icon = '', title, sub = '', value = '', href = '', action = '', chevron = false, link = false }) => {
  const tag = href ? 'a' : action ? 'button' : 'div';
  const attrs = href ? ` href="${href}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}` : action ? ` type="button" data-action="${action}"` : '';
  return `<${tag} class="row${icon ? ' with-icon' : ''}${link ? ' link' : ''}"${attrs}>${icon ? `<span class="ri">${icon}</span>` : ''}<span class="rt">${title}${sub ? `<small>${sub}</small>` : ''}</span>${value ? `<span class="rv">${value}</span>` : ''}${chevron ? CHEV : ''}</${tag}>`;
};
// Header card, as at the top of an iOS 27 Settings page: app icon, title, description.
const head = (id, desc) => `<div class="sys-head"><img src="${iconSrc(id)}" alt=""><h1>${SYS[id].name}</h1><p>${desc}</p></div>`;

// Showcase for a real app: header, a strip of key screens, then where to get it.
function appScreen(app) {
  const shots = SHOTS.map((s, i) => ({ ...s, i })).filter((s) => s.app === app.id);
  return `
    <div class="sys-head app-head"><img src="${app.icon}" alt=""><h1>${esc(app.name)}</h1><p>${esc(app.title)}</p></div>
    <div class="strip">${shots.map((s) => `<button type="button" data-action="shot:${s.i}" aria-label="${esc(app.name + ' — ' + s.label)}"><img src="${s.src}" alt="" loading="lazy"></button>`).join('')}</div>
    <p class="group-foot">${shots.map((s) => esc(s.label)).join(' · ')}</p>
    <div class="note"><p>${esc(app.what)}</p></div>
    <div class="group-label">${T('get_app')}</div>
    <div class="group">
      ${[['App Store', app.stores.ios], ['Google Play', app.stores.android]].filter(([, href]) => href).map(([title, href]) => row({ title, href, chevron: true })).join('')}
    </div>`;
}

// A job whose app is on this phone: opens the app.
const jobRow = (id, role) => {
  const app = APPS.find((a) => a.id === id);
  return row({ icon: `<img src="${app.icon}" alt="">`, title: app.name, sub: `${role} · ${T('when_' + id)}`, action: `open:${id}`, chevron: true });
};

const SCREENS = {
  about: () => `
    ${head('about', `${esc(T('brand'))} · ${T('role')}`)}
    <div class="note">
      <div class="when">${T('bio')}</div>
      <p>${esc(T('bio1'))}</p>
      <p>${esc(T('bio2'))}</p>
    </div>
    <div class="group-label">${T('details')}</div>
    <div class="group">
      ${row({ title: T('based_in'), value: T('uzbekistan') })}
      ${row({ title: T('works_at'), value: 'Magnit' })}
      ${row({ title: T('builds_with'), value: T('builds_with_val') })}
    </div>
    <div class="group-label">${T('get_in_touch')}</div>
    <div class="group">
      ${row({ title: T('email'), sub: EMAIL, href: `mailto:${EMAIL}`, chevron: true })}
      ${row({ title: 'LinkedIn', sub: 'linkedin.com/in/elbek-m', href: LINKEDIN, chevron: true })}
      ${row({ title: 'GitHub', sub: 'github.com/elbeekk', href: GITHUB, chevron: true })}
    </div>`,

  experience: () => `
    ${head('experience', SYS.experience.sub)}
    <div class="group-label">${T('now')}</div>
    <div class="group">
      ${jobRow('magnit', T('exp_row_sub'))}
    </div>
    <div class="group-label">${T('before')}</div>
    <div class="group">
      ${jobRow('sawab', T('exp_dev'))}
      ${row({ icon: '<img src="/assets/icons/noor.png" alt="">', title: 'Noor', sub: `${T('exp_dev')} · ${T('when_noor')}`, href: 'https://apps.apple.com/uz/app/id6737517568', chevron: true })}
      ${row({ icon: '<img src="/assets/icons/homefix.png" alt="">', title: 'HomeFix', sub: `${T('exp_freelance')} · ${T('when_homefix')}` })}
      ${row({ icon: '<img src="/assets/icons/githubit.png" alt="">', title: 'Githubit', sub: `${T('exp_dev')} · ${T('when_githubit')}`, href: 'https://githubit.com/', chevron: true })}
    </div>
    <p class="group-foot">${T('exp_foot')}</p>
    <div class="group-label">${T('awards')}</div>
    <div class="group">
      ${APPS.filter((a) => a.award).map((a) => row({ icon: `<img src="${a.icon}" alt="">`, title: a.name, sub: a.award, action: `open:${a.id}`, chevron: true })).join('')}
      ${row({ title: T('hack_title'), sub: T('hack_desc') })}
    </div>
    <div class="group-label">${T('education')}</div>
    <div class="group">
      ${row({ title: T('academy_title'), sub: T('academy_desc') })}
    </div>
    <div class="group-label">${T('what_i_do')}</div>
    <div class="note"><p>${esc(T('do_text'))}</p></div>
    <div class="group-label">${T('ratings_uz')}</div>
    <div class="group">
      ${row({ title: 'Magnit', value: T('magnit_rating') })}
      ${row({ title: 'Sawab', value: T('sawab_rating') })}
    </div>`,

  screens: () => {
    const list = SHOTS.map((s, i) => ({ ...s, i })).filter((s) => state.shotFilter === 'all' || s.app === state.shotFilter);
    const seg = ['all', ...APPS.map((a) => a.id)].map((f) => `<button type="button" data-action="seg:${f}" class="${state.shotFilter === f ? 'on' : ''}">${f === 'all' ? T('all') : NAMES[f]}</button>`).join('');
    return `
      ${head('screens', SYS.screens.sub)}
      <div class="seg" role="tablist">${seg}</div>
      <div class="shots">${list.map((s) => `<button type="button" data-action="shot:${s.i}" aria-label="${esc(NAMES[s.app] + ' — ' + s.label)}"><img src="${s.src}" alt="" loading="lazy"></button>`).join('')}</div>
      <p class="group-foot" style="margin-top:12px">${T('shots_foot', { n: list.length })}</p>`;
  },

  location: () => `
    ${head('location', SYS.location.sub)}
    <div class="map" role="img" aria-label="${esc(T('map_aria'))}">
      <svg viewBox="0 0 358 220" width="100%" height="100%" aria-hidden="true">
        <rect width="358" height="220" fill="#e9eef2"/>
        <path d="M0 168 C70 150 120 182 200 160 S310 128 358 142 V220 H0Z" fill="#cfe4f6"/>
        <rect x="26" y="26" width="76" height="48" rx="8" fill="#d3ead8"/>
        <rect x="244" y="54" width="86" height="52" rx="8" fill="#d3ead8"/>
        <path d="M0 98 H358 M152 0 V220 M0 30 L358 196" stroke="#fff" stroke-width="8"/>
        <path d="M60 0 V220 M260 0 V140 M0 140 H260" stroke="#fff" stroke-width="3.5"/>
        <g transform="translate(179 100)"><circle r="22" fill="#007aff" opacity="0.16"/><circle r="9" fill="#007aff" stroke="#fff" stroke-width="3"/></g>
      </svg>
    </div>
    <div class="group">
      ${row({ title: T('based_in'), value: T('uzbekistan') })}
      ${row({ title: T('time_zone'), value: T('tz_val') })}
      ${row({ title: T('local_time'), value: '<span id="locTime">--:--</span>' })}
    </div>
    <p class="group-foot">${T('loc_foot')}</p>`,

  settings: () => {
    const walls = { ios: `url(/assets/ios/wall-home${state.theme === 'dark' ? '_dark' : ''}@2x.webp) center / cover`, ocean: 'linear-gradient(160deg,#7ee8fa,#2f80ed 55%,#0b1d45)', graphite: 'linear-gradient(160deg,#6b6f7a,#2a2c33 60%,#0e0f12)' };
    const picks = Object.entries(walls).map(([k, bg]) => `<button type="button" data-action="wall:${k}" class="${state.wall === k ? 'on' : ''}" style="background:${bg}" aria-label="${esc(T('wall_' + k))}"></button>`).join('');
    const langs = [['en', 'EN'], ['ru', 'RU'], ['uz', 'UZ']].map(([k, l]) => `<button type="button" data-action="lang:${k}" class="${LANG === k ? 'on' : ''}" lang="${k}">${l}</button>`).join('');
    return `
      ${head('settings', SYS.settings.sub)}
      <div class="group">${row({ icon: `<img src="${iconSrc('about')}" alt="">`, title: esc(T('brand')), sub: T('settings_profile_sub') })}</div>
      <div class="group-label">${T('display')}</div>
      <div class="group">
        <label class="row"><span class="rt">${T('dark_mode')}</span><input type="checkbox" class="switch" data-action="theme" ${state.theme === 'dark' ? 'checked' : ''} aria-label="${esc(T('dark_mode'))}"></label>
        <div class="row"><span class="rt">${T('wallpaper')}</span><span class="wall-pick">${picks}</span></div>
        <div class="row"><span class="rt">${T('language')}</span><span class="seg seg-inline">${langs}</span></div>
      </div>
      <div class="group-label">${T('about_site')}</div>
      <div class="group">
        ${row({ title: T('built_with'), value: 'HTML · CSS · JS' })}
        ${row({ title: T('analytics'), value: 'Google Analytics' })}
        ${row({ title: T('share_site'), action: 'share', link: true })}
      </div>
      <p class="group-foot">${T('settings_foot')}</p>`;
  },

  contact: () => `
    ${head('contact', T('contact_hero'))}
    <div class="group">
      ${row({ icon: `<img src="${iconSrc('mail')}" alt="">`, title: T('email'), sub: EMAIL, href: `mailto:${EMAIL}`, chevron: true })}
      ${row({ icon: `<img src="${iconSrc('in')}" alt="">`, title: 'LinkedIn', sub: 'linkedin.com/in/elbek-m', href: LINKEDIN, chevron: true })}
      ${row({ title: 'GitHub', sub: 'github.com/elbeekk', href: GITHUB, chevron: true })}
    </div>
    <p class="group-foot">${esc(T('avail'))}</p>
    <div class="group">
      ${row({ title: T('copy_email'), action: 'copy-email', link: true })}
      ${row({ title: T('share_portfolio'), action: 'share', link: true })}
    </div>
    <p class="group-foot">${T('replies')}</p>`,
};

function renderSys(container, id) {
  const app = APPS.find((a) => a.id === id);
  container.innerHTML = app ? appScreen(app) : SCREENS[id]();
  container.dataset.app = id;
  tick();
}

// Actions inside system apps (phone screen and full-screen sheet share these).
function onSysAction(e) {
  const t = e.target.closest('[data-action]');
  if (!t || t.dataset.action === 'theme') return;
  const [action, arg] = t.dataset.action.split(':');
  const container = e.currentTarget;
  if (action === 'open') openAny(arg, t.querySelector('img') || t);
  else if (action === 'seg') { state.shotFilter = arg; renderSys(container, 'screens'); }
  else if (action === 'shot') openShot(+arg, container);
  else if (action === 'wall') { state.wall = arg; store.set('wall', arg); applyPrefs(); renderSys(container, 'settings'); }
  else if (action === 'copy-email') copyText(EMAIL, T('email_copied'));
  else if (action === 'share') sharePortfolio();
  else if (action === 'lang') setLanguage(arg);
}
function onSysChange(e) {
  if (e.target.dataset.action !== 'theme') return;
  state.theme = e.target.checked ? 'dark' : 'light';
  if (window.setScheme) window.setScheme(state.theme); else store.set('theme', state.theme);
  applyPrefs();
  const c = e.currentTarget; if (c.dataset.app === 'settings') setTimeout(() => renderSys(c, 'settings'), 240);
}
[els.sysBody, els.sheetSys].forEach((c) => { c.addEventListener('click', onSysAction); c.addEventListener('change', onSysChange); });

// A screen in the Screens app (or a showcase) opens that app right on that screen.
function openShot(i, container) {
  const shot = SHOTS[i];
  if (container === els.sheetSys) { openGallery(shot); return; }
  const k = APPS.findIndex((a) => a.id === shot.app);
  openApp(APPS[k], k, null, shot.screen);
}

// The same viewer serves the project cards and the mobile phone's Screens app.
const gallery = $('gallery');
const galleryImage = $('galleryImage');
let galleryShots = [];
let galleryIndex = 0;
function showGalleryShot(index) {
  galleryIndex = (index + galleryShots.length) % galleryShots.length;
  const shot = galleryShots[galleryIndex];
  $('galleryApp').textContent = NAMES[shot.app];
  $('galleryTitle').textContent = shot.label;
  galleryImage.src = shot.src;
  galleryImage.alt = NAMES[shot.app] + ' · ' + shot.label;
  $('galleryCount').textContent = T('screen_position', { n: galleryIndex + 1, t: galleryShots.length });
}
function openGallery(shot) {
  galleryShots = SHOTS.filter((item) => item.app === shot.app);
  showGalleryShot(galleryShots.indexOf(shot));
  gallery.showModal();
  track('gallery_open', { app: shot.app });
}
$('galleryPrev').addEventListener('click', () => showGalleryShot(galleryIndex - 1));
$('galleryNext').addEventListener('click', () => showGalleryShot(galleryIndex + 1));
$('galleryClose').addEventListener('click', () => gallery.close());
gallery.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showGalleryShot(galleryIndex + (event.key === 'ArrowRight' ? 1 : -1));
});
gallery.addEventListener('click', (event) => {
  if (event.target !== gallery) return;
  const box = gallery.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) gallery.close();
});
const galleryView = gallery.querySelector('.gallery-view');
let swipeStart = null;
galleryView.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.pointerType === 'mouse') return;
  swipeStart = { x: event.clientX, y: event.clientY };
  galleryView.setPointerCapture(event.pointerId);
});
galleryView.addEventListener('pointercancel', () => { swipeStart = null; });
galleryView.addEventListener('pointerup', (event) => {
  if (!swipeStart || !event.isPrimary) return;
  const dx = event.clientX - swipeStart.x;
  const dy = event.clientY - swipeStart.y;
  swipeStart = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) showGalleryShot(galleryIndex + (dx < 0 ? 1 : -1));
});
document.querySelectorAll('[data-gallery]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !gallery.showModal) return;
    event.preventDefault();
    openGallery(SHOTS.find((shot) => shot.app === link.dataset.gallery));
  });
});

let toastTimer = null;
function toast(msg) {
  const target = els.sheet.open ? $('sheetStatus') : els.toast;
  [els.toast, $('sheetStatus')].forEach((el) => { el.hidden = true; });
  target.textContent = msg;
  target.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { target.hidden = true; }, 1700);
}
async function copyText(text, msg, notify = toast, fallback = text) {
  try { await navigator.clipboard.writeText(text); notify(msg); } catch (_) { notify(fallback); }
}
async function sharePortfolio() {
  track('share_click');
  if (navigator.share) {
    try { await navigator.share({ title: T('share_title'), url: SITE_URL }); return; } catch (_) { /* cancelled */ }
  }
  copyText(SITE_URL, T('link_copied'));
}

// ---------- Opening & closing apps (iOS zoom from / back into the icon) ----------
const EASE_OPEN = 'cubic-bezier(0.2, 0.9, 0.25, 1)';
const EASE_CLOSE = 'cubic-bezier(0.32, 0.9, 0.3, 1)';
let current = null; // { layer, id }
let phoneOpener = null;

// Where an app's icon sits on the home screen, in screen pt (layout offsets, so transitions in flight don't skew it).
function iconCenter(id, fromEl) {
  let el = fromEl && fromEl.closest && fromEl.closest('.home [data-open]');
  if (!el) el = [...els.home.querySelectorAll(`[data-open="${id}"]`)].find((e) => e.offsetParent);
  if (!el) return null;
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  for (let n = el; n && n !== els.screen; n = n.offsetParent) {
    x += n.offsetLeft;
    y += n.offsetTop;
    const p = n.offsetParent;
    if (p && p !== els.screen) { x -= p.scrollLeft; y -= p.scrollTop; }
  }
  if (x < 0 || x > 402) return null; // on another home page
  return { x, y, w: el.offsetWidth };
}
function iconTransform(id, fromEl) {
  const c = iconCenter(id, fromEl);
  return c ? `translate(${c.x - 201}px, ${c.y - 437}px) scale(${c.w / 402})` : 'scale(0.3)';
}

function launch(layer, id, fromEl) {
  const trigger = fromEl?.closest('a, button') || document.activeElement;
  if (!quiet && trigger instanceof HTMLElement && !current) phoneOpener = trigger;
  closeSpot();
  if (current && current.layer !== layer) { current.layer.hidden = true; }
  layer.getAnimations().forEach((a) => a.cancel());
  layer.style.transform = '';
  layer.style.borderRadius = '';
  layer.inert = false;
  layer.hidden = false;
  layer.animate([
    { transform: iconTransform(id, fromEl), borderRadius: '110px', opacity: 0.4 },
    { opacity: 1, offset: 0.35 },
    { transform: 'none', borderRadius: '0px', opacity: 1 },
  ], { duration: duration(520), easing: EASE_OPEN });
  current = { layer, id };
  els.home.classList.add('away');
  els.home.inert = true;
  els.screen.classList.add('in-app');
  els.screen.classList.toggle('in-sys', layer === els.sys);
  if (!quiet) layer.querySelector('button, a')?.focus({ preventScroll: true });
}

function openAny(id, fromEl) {
  const i = APPS.findIndex((a) => a.id === id);
  if (i >= 0) openApp(APPS[i], i, fromEl);
  else if (SYS[id]) openSys(id, fromEl);
}

function openSys(id, fromEl) {
  const def = SYS[id];
  if (!quiet) track('app_open', { app: id, app_name: id.charAt(0).toUpperCase() + id.slice(1) });
  if (def.action) { def.action(); return; }
  if (isNarrow() && !quiet) { openSheetSys(id); return; }
  renderSys(els.sysBody, id);
  els.sysBody.scrollTop = 0;
  launch(els.sys, id, fromEl);
}

let hinted = false;
function openApp(app, index, fromEl, screen) {
  if (!quiet) track('app_open', { app: app.id, app_name: app.name });
  if (isNarrow() && !quiet) { openSheetSys(app.id, app); return; }
  const ui = APP_UI[app.id];
  nav.app = app.id;
  nav.stack = [];
  els.appStack.replaceChildren();
  showScreen(screen || ui.start, 'reset');
  launch(els.app, app.id, fromEl);
  if (!hinted && !quiet) { // the first time, point out what can be tapped
    hinted = true;
    els.app.classList.add('hint');
    setTimeout(() => els.app.classList.remove('hint'), 3200);
  }
}

// ---------- Inside a real app: tabs, push / pop, edge swipe back ----------
const nav = { app: null, stack: [] }; // stack of { screen, el }
function buildView(appId, screen) {
  const def = APP_UI[appId].screens[screen];
  const v = document.createElement('div');
  v.className = 'app-view';
  v.innerHTML = `<img src="${screenSrc(appId, screen)}" alt="${esc(`${NAMES[appId]} — ${T(def.label)}`)}" draggable="false">`
    + def.hot.map(([x, y, w, h, act, label, round]) => `<button type="button" class="hot${round ? ' round' : ''}" data-act="${act}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px" aria-label="${esc(T(label))}"></button>`).join('');
  return v;
}
function setBar(screen) {
  els.appBar.classList.toggle('dark', APP_UI[nav.app].screens[screen].bar === 'dark');
}
const PUSH = { get duration() { return duration(440); }, easing: 'cubic-bezier(0.2, 0.85, 0.25, 1)' };
function showScreen(screen, mode) {
  const top = nav.stack[nav.stack.length - 1];
  if (mode === 'tab' && top && top.screen === screen && nav.stack.length === 1) return;
  const el = buildView(nav.app, screen);
  setBar(screen);
  if (mode === 'push' && top) {
    els.appStack.append(el);
    el.classList.add('push-top');
    top.el.classList.add('under');
    top.el.inert = true;
    el.animate([{ transform: 'translateX(100%)' }, { transform: 'none' }], PUSH);
    top.el.animate([{ transform: 'none' }, { transform: 'translateX(-30%)' }], { ...PUSH, fill: 'forwards' });
    nav.stack.push({ screen, el });
    if (!quiet) el.querySelector('button')?.focus({ preventScroll: true });
    return;
  }
  // tab switch / reset: the tab's root replaces everything, instantly (as UITabBarController does)
  els.appStack.replaceChildren(el);
  nav.stack = [{ screen, el }];
  if (mode === 'tab') {
    const activeTab = el.querySelector('[data-act="tab:' + screen + '"]');
    if (!quiet) (activeTab || el.querySelector('button'))?.focus({ preventScroll: true });
  }
}
function popScreen(fromX = 0) {
  if (nav.stack.length < 2) { showScreen(APP_UI[nav.app].start, 'tab'); return; }
  const top = nav.stack.pop();
  const under = nav.stack[nav.stack.length - 1];
  top.el.inert = true;
  under.el.inert = false;
  if (!quiet) under.el.querySelector('[data-act="push:' + top.screen + '"]')?.focus({ preventScroll: true });
  setBar(under.screen);
  under.el.getAnimations().forEach((a) => a.cancel());
  under.el.classList.remove('under');
  under.el.animate([{ transform: `translateX(${-30 + fromX * 0.3}%)`, filter: 'brightness(0.9)' }, { transform: 'none', filter: 'none' }], PUSH);
  top.el.animate([{ transform: `translateX(${fromX}%)` }, { transform: 'translateX(100%)' }], PUSH).onfinish = () => top.el.remove();
}

let soonTimer = 0;
els.appStack.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]');
  if (!b || appSwipe.moved) return;
  const [act, arg] = b.dataset.act.split(':');
  if (act === 'tab') showScreen(arg, 'tab');
  else if (act === 'push') showScreen(arg, 'push');
  else if (act === 'back') popScreen();
  else if (act === 'soon' && Date.now() > soonTimer) { soonTimer = Date.now() + 400; toast(T('in_full_app')); }
  track('app_tap', { app: nav.app, action: b.dataset.act });
});

// Interactive "swipe from the left edge to go back", like UINavigationController.
const appSwipe = { x: null, dx: 0, moved: false };
els.app.addEventListener('pointerdown', (e) => {
  appSwipe.moved = false;
  const left = (e.clientX - els.screen.getBoundingClientRect().left) / phoneScale;
  if (nav.stack.length < 2 || left > 28) return;
  appSwipe.x = e.clientX;
  appSwipe.dx = 0;
});
els.app.addEventListener('pointermove', (e) => {
  if (appSwipe.x === null) return;
  appSwipe.dx = Math.max(0, (e.clientX - appSwipe.x) / phoneScale);
  if (!appSwipe.moved && appSwipe.dx > 6) { // a real drag: capture now (capturing on press would eat taps on Back)
    appSwipe.moved = true;
    try { els.app.setPointerCapture(e.pointerId); } catch (_) { /* pointer already gone */ }
  }
  if (!appSwipe.moved) return;
  const top = nav.stack[nav.stack.length - 1].el;
  const under = nav.stack[nav.stack.length - 2].el;
  const f = appSwipe.dx / 402;
  top.style.transform = `translateX(${appSwipe.dx}px)`;
  under.getAnimations().forEach((a) => a.cancel());
  under.style.transform = `translateX(${-30 * (1 - f)}%)`;
});
els.app.addEventListener('pointerup', () => {
  if (appSwipe.x === null) return;
  appSwipe.x = null;
  if (!appSwipe.moved) return;
  const top = nav.stack[nav.stack.length - 1].el;
  const under = nav.stack[nav.stack.length - 2].el;
  const pct = (appSwipe.dx / 402) * 100;
  top.style.transform = '';
  under.style.transform = '';
  if (pct > 33) popScreen(pct);
  else if (appSwipe.moved) {
    top.animate([{ transform: `translateX(${pct}%)` }, { transform: 'none' }], PUSH);
    under.animate([{ transform: `translateX(${-30 * (1 - pct / 100)}%)` }, { transform: 'translateX(-30%)' }], { ...PUSH, fill: 'forwards' });
  }
  setTimeout(() => { appSwipe.moved = false; }, 0);
});

// ---------- Going home: the app shrinks back into its icon ----------
function goHome() {
  if (els.screen.classList.contains('locked')) { unlock(); return; }
  closeSpot();
  if (!current) return;
  const { layer, id } = current;
  current = null;
  const from = getComputedStyle(layer).transform;
  const radius = layer.style.borderRadius || '0px';
  layer.style.transform = '';
  layer.style.borderRadius = '';
  layer.getAnimations().forEach((a) => a.cancel());
  els.home.classList.remove('away');
  els.home.inert = false;
  layer.inert = true;
  els.screen.classList.remove('in-app', 'in-sys');
  layer.animate([
    { transform: from === 'none' ? 'none' : from, borderRadius: radius, opacity: 1 },
    { opacity: 1, offset: 0.6 },
    { transform: iconTransform(id), borderRadius: '110px', opacity: 0 },
  ], { duration: duration(460), easing: EASE_CLOSE }).onfinish = () => { if (current?.layer !== layer) layer.hidden = true; };
  const homeIcon = els.home.querySelector('[data-open="' + id + '"]') || els.pill;
  if (!quiet) (phoneOpener?.isConnected && !phoneOpener.closest('[hidden], [inert]') && phoneOpener !== document.body ? phoneOpener : homeIcon).focus({ preventScroll: true });
  phoneOpener = null;
}

// ---------- Full-screen sheet on phones ----------
function openSheetSys(id, app) {
  els.sheetTitle.textContent = app ? app.name : SYS[id].name;
  els.sheetIcon.hidden = !app;
  if (app) els.sheetIcon.src = app.icon;
  renderSys(els.sheetSys, id);
  els.sheetSys.hidden = false;
  els.sheetSys.scrollTop = 0;
  if (!els.sheet.open) els.sheet.showModal();
  els.sheetClose.focus({ preventScroll: true });
}
els.sheet.addEventListener('close', () => {
  els.sheetSys.hidden = true;
});

document.querySelectorAll('[data-print]').forEach((b) => { b.hidden = false; b.addEventListener('click', () => window.print()); });
$('copyEmail').hidden = false;
$('copyEmail').addEventListener('click', () => {
  copyText(EMAIL, T('email_copied'), (msg) => { $('copyStatus').textContent = msg; }, T('copy_manual'));
});

// ---------- Wiring ----------
// Any icon (home pages, dock, Spotlight suggestions) opens its app.
els.screen.addEventListener('click', (e) => {
  const t = e.target.closest('[data-open]');
  if (!t || !els.screen.contains(t)) return;
  openAny(t.dataset.open, t.querySelector('img') || t);
});

$('sysBack').addEventListener('click', goHome);
// The home bar: tap, or drag it up. While dragging, the app follows the finger, shrinking into a card as on
// iOS; let go high enough (or flick) and it flies back into its icon, otherwise it settles back.
const homeDrag = { y: null, t: 0, dy: 0 };
els.homeBtn.addEventListener('pointerdown', (e) => {
  homeDrag.y = e.clientY;
  homeDrag.t = performance.now();
  homeDrag.dy = 0;
  els.homeBtn.setPointerCapture(e.pointerId);
});
els.homeBtn.addEventListener('pointermove', (e) => {
  if (homeDrag.y === null || !current) return;
  homeDrag.dy = Math.max(0, (homeDrag.y - e.clientY) / phoneScale);
  const k = Math.min(homeDrag.dy, 500) / 874;
  current.layer.getAnimations().forEach((a) => a.cancel());
  current.layer.style.transform = `translateY(${-homeDrag.dy * 0.55}px) scale(${1 - k * 0.9})`;
  current.layer.style.borderRadius = `${Math.min(56, homeDrag.dy * 0.5)}px`;
});
els.homeBtn.addEventListener('pointerup', () => {
  if (homeDrag.y === null) return;
  homeDrag.y = null;
  const fast = homeDrag.dy / Math.max(1, performance.now() - homeDrag.t) > 0.5;
  if (!current || homeDrag.dy < 4 || homeDrag.dy > 90 || (fast && homeDrag.dy > 20)) { goHome(); return; }
  const { layer } = current;
  const from = layer.style.transform;
  const radius = layer.style.borderRadius;
  layer.style.transform = '';
  layer.style.borderRadius = '';
  layer.animate([{ transform: from, borderRadius: radius }, { transform: 'none', borderRadius: '0px' }], { duration: duration(360), easing: EASE_OPEN });
});
els.homeBtn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goHome(); } });
els.homeBtn.addEventListener('click', (e) => { if (e.detail === 0) goHome(); });
els.sheetClose.addEventListener('click', () => els.sheet.close());
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || gallery.open || els.sheet.open) return;
  if (!els.spot.hidden) closeSpot();
  else if (current) goHome();
});

// ---------- Pair: the page and the phone show the same thing ----------
const pairCaption = $('pairCaption');
const rows = [...document.querySelectorAll('.work-row')];
const followTargets = [...rows, $('experience')].filter((el) => el && el.closest('.pair'));
const wide = window.matchMedia('(min-width: 1051px)');
const P = { demo: false, token: 0, hover: false, line: null };   // line = what the reading line last pointed at
const topScreen = () => (nav.stack.length ? nav.stack[nav.stack.length - 1].screen : null);
const inApp = () => Boolean(current && current.layer === els.app);

function syncPair() {                                    // phone -> page
  const id = inApp() ? nav.app : null;
  const scr = id ? topScreen() : null;
  rows.forEach((row) => {
    row.toggleAttribute('data-active', row.dataset.app === id);
    row.querySelectorAll('[data-screen]').forEach((a) => {
      if (row.dataset.app === id && a.dataset.screen === scr) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  });
  pairCaption.textContent = id ? `${NAMES[id]}: ${T(APP_UI[id].screens[scr].label)}` : current ? NAMES[current.id] : T('phone_label');
}
new MutationObserver(syncPair).observe(els.appStack, { childList: true });
new MutationObserver(syncPair).observe(els.screen, { attributes: true, attributeFilter: ['class'] });

function showInPhone(appId, screen) {                    // page -> phone
  const i = APPS.findIndex((a) => a.id === appId);
  quietly(() => {
    unlock();
    if (!(inApp() && nav.app === appId)) { openApp(APPS[i], i, null, screen); return; }
    if (!screen || topScreen() === screen) return;
    const at = nav.stack.findIndex((s) => s.screen === screen);
    if (at >= 0 && at === nav.stack.length - 2) popScreen();
    else if (at >= 0) showScreen(screen, 'tab');
    else showScreen(screen, nav.stack[nav.stack.length - 1].el.querySelector(`[data-act="push:${screen}"]`) ? 'push' : 'tab');
  });
  syncPair();
}

// The row under the reading line drives the phone. The page only listens to scroll; it never controls it.
// Pointing counts only once the pointer has travelled 12 px since the page last scrolled, so rows that
// slide under a resting pointer do not fight the reading line.
const ptr = { x: 0, y: 0, ax: 0, ay: 0, seen: false };
addEventListener('pointermove', (e) => {
  if (!ptr.seen) { ptr.seen = true; ptr.ax = e.clientX; ptr.ay = e.clientY; }
  ptr.x = e.clientX; ptr.y = e.clientY;
}, { capture: true, passive: true });
const pointing = () => Math.hypot(ptr.x - ptr.ax, ptr.y - ptr.ay) > 12;

let followRaf = 0;
function follow() {
  followRaf = 0;
  if (!wide.matches) return;
  if (P.demo) { if (scrollY > 140) stopDemo(); else return; }
  if (P.hover || $('phone').querySelector(':focus-visible')) return;      // someone is using the phone
  const y = innerHeight * 0.3;
  const started = followTargets.filter((el) => el.getBoundingClientRect().top <= y);
  const target = started[started.length - 1];                             // the last row the line has reached; gaps between sections keep it
  const id = target ? target.dataset.app || 'experience' : null;
  if (id === P.line) return;                                              // act only when the line reaches another row
  P.line = id;
  if (id === 'experience') { quietly(() => { unlock(); openSys('experience'); }); syncPair(); }
  else if (id) showInPhone(id);
  else if (current && !els.screen.classList.contains('locked')) { quietly(goHome); syncPair(); }
}
addEventListener('scroll', () => {
  ptr.ax = ptr.x; ptr.ay = ptr.y;
  if (!followRaf) followRaf = requestAnimationFrame(follow);
}, { passive: true });
addEventListener('load', () => { if (scrollY > 140) follow(); });   // deep links and restored scroll

let intent = 0;
let intentRow = null;
rows.forEach((row) => {
  const id = row.dataset.app;
  const drive = (screen) => { stopDemo(); showInPhone(id, screen); };
  row.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !wide.matches || intentRow === row || !pointing()) return;
    if (inApp() && nav.app === id) return;
    clearTimeout(intent);
    intentRow = row;
    intent = setTimeout(() => { intentRow = null; drive(); }, 140);
  });
  row.addEventListener('pointerleave', () => { if (intentRow === row) { clearTimeout(intent); intentRow = null; } });
  row.addEventListener('focusin', (e) => {
    if (!wide.matches || e.target.matches('[data-screen]:not(:focus-visible)')) return;   // a mouse click on a thumbnail is handled by its click
    drive();
  });
  row.querySelectorAll('[data-screen]').forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;          // modified clicks open the image
    if (!wide.matches && !gallery.showModal) return;
    e.preventDefault();
    if (wide.matches) drive(a.dataset.screen);
    else { stopDemo(); openGallery(SHOTS.find((s) => s.app === id && s.screen === a.dataset.screen)); }
  }));
});
$('phone').addEventListener('pointerenter', () => { P.hover = true; });
$('phone').addEventListener('pointerleave', () => { P.hover = false; });
syncPair();

// ---------- Demo: one pass through the nine screens ----------
const pairRail = $('stage');
const pairToggle = $('pairToggle');
const touch = Object.assign(document.createElement('span'), { className: 'touch' });
touch.setAttribute('aria-hidden', 'true');
els.screen.append(touch);

const DEMO = [['magnit', ['tab:catalog', 'tab:cart']], ['sawab', ['push:product', 'push:cart']], ['camping', ['push:category', 'push:topic']]];
const STOP = Symbol('stop');
const alive = (tok) => { if (tok !== P.token) throw STOP; };
const sleep = (ms, tok) => new Promise((res, rej) => setTimeout(() => (tok === P.token ? res() : rej(STOP)), ms));
const preload = (src) => new Promise((res) => { const im = new Image(); im.onload = im.onerror = res; im.src = src; setTimeout(res, 2500); });

function renderDemo() {
  pairRail.toggleAttribute('data-demo', P.demo);
  pairToggle.querySelector('span').textContent = T(P.demo ? 'demo_pause' : 'demo_play');
  pairToggle.querySelector('path').setAttribute('d', P.demo ? 'M1.5 1h2.5v8H1.5zM6 1h2.5v8H6z' : 'M2 1l7 4-7 4z');
}
function stopDemo() {
  if (!P.demo) return;
  P.token++; P.demo = false;
  touch.classList.remove('on', 'down');
  renderDemo();
}
async function tap(pt, tok) {
  if (!pt) return;
  touch.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
  touch.classList.add('on');
  await sleep(520, tok);
  touch.classList.add('down');
  touch.style.transform = `translate(${pt.x}px, ${pt.y}px) scale(0.78)`;
  await sleep(130, tok);
  touch.classList.remove('down');
  touch.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
}
async function runDemo() {
  const tok = ++P.token;
  P.demo = true; renderDemo();
  try {
    if (els.screen.classList.contains('locked')) { await sleep(1300, tok); quietly(unlock); await sleep(950, tok); }
    else if (current) { quietly(goHome); await sleep(700, tok); }
    for (const [id, steps] of DEMO) {
      const i = APPS.findIndex((a) => a.id === id);
      const ui = APP_UI[id];
      await preload(screenSrc(id, ui.start)); alive(tok);
      await tap(iconCenter(id), tok);
      quietly(() => openApp(APPS[i], i)); touch.classList.remove('on');
      await sleep(1900, tok);
      for (const step of steps) {
        const [mode, screen] = step.split(':');
        const hot = ui.screens[topScreen()].hot.find((h) => h[4] === step);
        await preload(screenSrc(id, screen)); alive(tok);
        await tap(hot && { x: hot[0] + hot[2] / 2, y: hot[1] + hot[3] / 2 }, tok);
        quietly(() => showScreen(screen, mode)); touch.classList.remove('on');
        await sleep(1800, tok);
      }
      await tap({ x: 201, y: 861 }, tok);                       // the home indicator
      quietly(goHome); touch.classList.remove('on');
      await sleep(950, tok);
    }
    P.demo = false; renderDemo();
  } catch (e) { if (e !== STOP) throw e; }
}

pairToggle.hidden = false;
pairToggle.addEventListener('click', () => (P.demo ? stopDemo() : runDemo()));

// Any touch or key inside the phone hands control back to the visitor.
['pointerdown', 'keydown'].forEach((type) => $('phone').addEventListener(type, () => {
  const stray = isNarrow() && inApp();        // on narrow screens only the demo can leave an app open in the phone
  if (!P.demo && !stray) return;
  const app = inApp() ? APPS.find((a) => a.id === nav.app) : null;
  stopDemo();
  if (!isNarrow()) return;
  // Narrow screens: an app inside the small phone is too small to use. Put the phone back and, if this
  // turns out to be a tap, open that app in the sheet. The sheet waits for the click: opened on
  // pointerdown it would sit under the finger and receive the click itself.
  quietly(goHome);
  const finish = (e) => { e.stopPropagation(); e.preventDefault(); if (app) openApp(app, APPS.indexOf(app)); };
  $('phone').addEventListener('click', finish, { capture: true, once: true });
  setTimeout(() => $('phone').removeEventListener('click', finish, true), 700);
}, true));
document.addEventListener('visibilitychange', () => { if (document.hidden) stopDemo(); });

// Start by itself once per session, only when it is welcome.
const session = { get: (k) => { try { return sessionStorage.getItem(k); } catch (_) { return '1'; } }, set: (k) => { try { sessionStorage.setItem(k, '1'); } catch (_) { /* private mode */ } } };
new IntersectionObserver((entries) => {
  const entry = entries[entries.length - 1];
  if (P.demo && entry.intersectionRatio < 0.4) { stopDemo(); return; }
  if (entry.intersectionRatio < 0.6 || P.demo || session.get('demo')) return;
  if (reducedMotion.matches || navigator.connection?.saveData || document.hidden) return;
  if (!els.screen.classList.contains('locked')) return;          // the visitor already used the phone
  if (wide.matches && scrollY > 140) return;                     // arrived mid-page: the pair is in charge
  session.set('demo');
  runDemo();
}, { threshold: [0, 0.4, 0.6] }).observe($('phone'));
renderDemo();
