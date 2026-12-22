// Run before rendering so visitors don't see the wrong language first.
(() => {
  const key = 'preferredLanguage';
  const url = new URL(location.href);
  const current = document.documentElement.lang;
  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch {
    // Storage may be disabled. Explicit language links still work.
  }

  const browserLanguage = (navigator.languages || [navigator.language])
    .map(tag => tag.toLowerCase().split('-')[0])
    .find(lang => lang === 'en' || lang === 'es');
  const preferred = saved === 'en' || saved === 'es' ? saved : browserLanguage;

  // Spanish URLs are explicit. The default English routes also serve as entry points.
  if (current === 'en' && preferred === 'es' && url.searchParams.get('lang') !== 'en') {
    // GitHub Pages also serves these pages without the .html ending.
    const name = url.pathname.match(/\/(CV|contact)(\.html)?$/)?.[1] || 'index';
    const page = `${name}.es.html`;
    location.replace(page + url.search + url.hash);
    return;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const link = document.querySelector('.lang-switch a, .nav-lang a');
    // Carry an explicit English choice across pages even when storage is blocked.
    if (link.hreflang === 'en') {
      link.search = '?lang=en';
    } else if (url.searchParams.get('lang') === 'en' && saved !== 'en') {
      document.querySelectorAll('.cv-btn, .nav-logo, a.mark, .links a[href="CV.html"], a[href="contact.html"]')
        .forEach(internal => { internal.search = '?lang=en'; });
    }
    link.addEventListener('click', () => {
      try {
        localStorage.setItem(key, link.hreflang);
      } catch {
        // Keep navigation available without persistent storage.
      }
    });
  });
})();
