const languageLink = document.querySelector('.lang-switch');
languageLink?.addEventListener('click', () => {
  const target = new URL(languageLink.href);
  if (target.pathname.endsWith('/search.html')) {
    const query = new URLSearchParams(location.search).get('q');
    if (query) target.searchParams.set('q', query);
  }
  if (/^#(?:attacks|recipes|loot|phase-\d+|group-\d+|model-\d+|fish-directory|weapons-stage-\d+|weapon-stages|weapon-types)$/.test(location.hash)) target.hash = location.hash;
  languageLink.href = target.href;
});
