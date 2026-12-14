// Back link: return to the previous wiki page (the browser restores its scroll position).
// Falls back to the home page when the visitor arrived from outside the wiki.
(() => {
  const key = 'wiki-scroll:' + location.pathname;
  const saved = sessionStorage.getItem(key);
  if (saved && !location.hash) addEventListener('load', () => { if (scrollY === 0) scrollTo(0, +saved); });
  addEventListener('pagehide', () => sessionStorage.setItem(key, String(scrollY)));
  for (const link of document.querySelectorAll('a[data-back]')) link.addEventListener('click', event => {
    let fromWiki = false;
    try { fromWiki = new URL(document.referrer).origin === location.origin; } catch {}
    if (fromWiki && history.length > 1) { event.preventDefault(); history.back(); }
  });
})();
