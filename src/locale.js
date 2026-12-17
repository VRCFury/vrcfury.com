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
  // Bookmarks from the combined SPS guide, including links opened on the same page.
  if (url.pathname.endsWith('/sps/compatibility/')) {
    function followMovedSection() {
      const target = new URL(location.href);
      if (target.hash === '#performance') {
        target.pathname = target.pathname.replace(/compatibility\/$/, 'performance/');
      } else if (target.hash === '#auto-mode' || target.hash === '#menu-settings') {
        target.pathname = target.pathname.replace(/compatibility\/$/, 'menus/');
      } else {
        return false;
      }
      location.replace(target);
      return true;
    }
    if (followMovedSection()) return;
    window.addEventListener('hashchange', followMovedSection);
  }
  if (isJapanese(url.pathname)) {
    // starlight-image-zoom hardcodes both labels and clones the dialog from a template.
    document.addEventListener('DOMContentLoaded', () => {
      for (const button of document.querySelectorAll('.starlight-image-zoom-control[aria-label^="Zoom image"]')) {
        button.ariaLabel = button.ariaLabel.replace(/^Zoom image/, '画像を拡大');
      }
      const dialog = document.querySelector('starlight-image-zoom template');
      dialog?.content.querySelector('button')?.setAttribute('aria-label', '拡大表示を閉じる');
    });
    return;
  }
  if (url.searchParams.get('lang') === 'manual') return;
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
