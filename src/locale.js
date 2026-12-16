// GitHub Pages can't redirect by Accept-Language. Run before the first paint.
(() => {
  const isJapanese = path => /^\/ja(?:\/|$)/.test(path);
  // Remember the choice before Starlight navigates to the selected path.
  document.addEventListener('change', event => {
    if (!event.target.matches('starlight-lang-select select')) return;
    try {
      localStorage.setItem('locale', isJapanese(event.target.value) ? 'ja' : 'en');
    } catch {
      // Allow a manual switch to English even when storage is disabled.
      event.stopPropagation();
      const url = new URL(location.href);
      url.pathname = event.target.value;
      url.searchParams.set('lang', 'manual');
      location.assign(url);
    }
  }, true);

  const url = new URL(location.href);
  if (isJapanese(url.pathname) || url.searchParams.get('lang') === 'manual') return;
  let preferred;
  try {
    preferred = localStorage.getItem('locale');
  } catch {}
  preferred ||= navigator.languages
    .map(language => language.split('-')[0].toLowerCase())
    .find(language => language === 'ja' || language === 'en');
  if (preferred === 'ja') {
    url.pathname = '/ja' + url.pathname;
    location.replace(url);
  }
})();
