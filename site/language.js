/* Each translation has its own crawlable URL. Remember explicit language choices. */
(() => {
  const language = document.documentElement.lang;
  const links = [...document.querySelectorAll('.langs [data-lang]')];
  const paths = Object.fromEntries(links.map(link => [link.dataset.lang, link.pathname]));
  const remember = lang => {
    try { localStorage.setItem('lang', lang); } catch (_) { /* Storage is optional. */ }
  };
  const updateLinks = () => links.forEach(link => { link.hash = location.hash; });
  updateLinks();
  window.addEventListener('hashchange', updateLinks);
  links.forEach(link => link.addEventListener('click', () => remember(link.dataset.lang)));

  const url = new URL(location.href);
  const requested = url.searchParams.get('lang');
  let saved;
  try { saved = localStorage.getItem('lang'); } catch (_) { /* Storage is optional. */ }
  const explicit = Object.hasOwn(paths, requested);
  if (explicit) {
    remember(requested);
    url.searchParams.delete('lang');
  }
  const target = explicit ? requested : (location.pathname === '/' ? saved : null);
  if (target && target !== language && Object.hasOwn(paths, target)) {
    url.pathname = paths[target];
    location.replace(url);
    return;
  }
  if (explicit) history.replaceState(null, '', url);

  const suggestion = document.getElementById('languageSuggestion');
  if (!suggestion || explicit || saved || location.pathname !== '/') return;
  const labels = {ru: 'Открыть портфолио на русском', uz: 'Portfolioni o‘zbekcha ko‘rish'};
  function suggest(lang) {
    if (!Object.hasOwn(labels, lang)) return;
    suggestion.href = paths[lang] + location.search + location.hash;
    suggestion.lang = suggestion.hreflang = lang;
    suggestion.textContent = labels[lang] + ' →';
    suggestion.addEventListener('click', () => remember(lang), {once: true});
    suggestion.hidden = false;
  }
  const preferred = (navigator.languages || [navigator.language])
    .map(value => String(value).toLowerCase().split('-')[0]).find(lang => Object.hasOwn(paths, lang));
  if (preferred) {
    suggest(preferred);
  } else {
    fetch('/geo.json').then(response => response.json()).then(({country}) => {
      if (country === 'UZ') suggest('uz');
      else if (['RU', 'KZ', 'KG', 'TJ', 'BY'].includes(country)) suggest('ru');
    }).catch(() => {});
  }
})();
