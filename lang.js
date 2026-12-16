// Greek / English switch. Each text has a twin with lang="el" / lang="en"; only one language shows.
(function () {
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  function set(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-l]').forEach((el) => { el.hidden = el.dataset.l !== lang; });
    document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.set === lang)));
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => set(b.dataset.set)));
  set(saved === 'en' ? 'en' : 'el');
})();
