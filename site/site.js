(() => {
  const root = document.documentElement;
  const KEY = 'phone.theme';
  const media = matchMedia('(prefers-color-scheme: dark)');
  const stored = () => { try { return localStorage.getItem(KEY); } catch (_) { return null; } };
  const meta = document.querySelector('meta[name="theme-color"]');
  const btn = document.getElementById('themeToggle');
  function apply(t) {
    root.dataset.scheme = t;
    if (meta) meta.content = t === 'dark' ? '#111111' : '#ffffff';
    if (btn) btn.setAttribute('aria-pressed', String(t === 'dark'));
    document.dispatchEvent(new CustomEvent('schemechange', { detail: t }));
  }
  window.setScheme = (t) => { try { localStorage.setItem(KEY, t); } catch (_) { /* private mode */ } apply(t); };
  if (btn) { btn.hidden = false; btn.addEventListener('click', () => window.setScheme(root.dataset.scheme === 'dark' ? 'light' : 'dark')); }
  media.addEventListener('change', (e) => { if (!stored()) apply(e.matches ? 'dark' : 'light'); });
  addEventListener('storage', (e) => { if (e.key === KEY && e.newValue) apply(e.newValue); });
  apply(root.dataset.scheme || (media.matches ? 'dark' : 'light'));
})();

// Case-study lightbox
(() => {
const frames = [...document.querySelectorAll('.study-frames a')];
const box = document.getElementById('studyBox');
if (frames.length && box && box.showModal) {
  const img = box.querySelector('img');
  const count = box.querySelector('[role="status"]');
  let at = 0;
  const show = (i) => { at = (i + frames.length) % frames.length; img.src = frames[at].href; img.alt = frames[at].querySelector('img').alt; count.textContent = `${at + 1} / ${frames.length}`; };
  frames.forEach((a, i) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); show(i); box.showModal();
  }));
  box.querySelector('[data-prev]').addEventListener('click', () => show(at - 1));
  box.querySelector('[data-next]').addEventListener('click', () => show(at + 1));
  box.querySelector('[data-close]').addEventListener('click', () => box.close());
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(at - 1); else if (e.key === 'ArrowRight') show(at + 1); });
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
}
})();
