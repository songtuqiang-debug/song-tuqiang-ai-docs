
(function () {
  let indexPromise;

  function resolveUrl() {
    const configured = window.SEARCH_INDEX_URL || 'assets/data/search-index.json';
    return new URL(configured, window.location.href).toString();
  }

  function loadIndex() {
    if (!indexPromise) {
      indexPromise = fetch(resolveUrl(), { cache: 'no-store' })
        .then((res) => {
          if (!res.ok) throw new Error(`search index ${res.status}`);
          return res.json();
        })
        .catch((error) => {
          console.warn('[search] failed to load index', error);
          return [];
        });
    }
    return indexPromise;
  }

  function score(item, query) {
    const q = query.trim().toLocaleLowerCase();
    const hay = `${item.title} ${item.module} ${item.summary} ${item.content}`.toLocaleLowerCase();
    if (!q) return 0;
    if (item.title.toLocaleLowerCase().includes(q)) return 100;
    if (item.module.toLocaleLowerCase().includes(q)) return 80;
    if (item.summary.toLocaleLowerCase().includes(q)) return 60;
    return hay.includes(q) ? 30 : 0;
  }

  function relativeHref(href) {
    const cssHref = document.querySelector('link[rel="stylesheet"]').getAttribute('href');
    const cssUrl = new URL(cssHref, window.location.href);
    const baseUrl = new URL(cssUrl.href.replace(/assets\/css\/main\.css$/, ''));
    return new URL(href, baseUrl).toString();
  }

  function assetHref(path) {
    const indexUrl = new URL(resolveUrl());
    return new URL(`../${path}`, indexUrl).toString();
  }

  function bindBox(input) {
    const box = input.parentElement.querySelector('.search-results');
    if (!box) return;
    input.addEventListener('input', async () => {
      const query = input.value.trim();
      if (!query) {
        box.classList.remove('open');
        box.innerHTML = '';
        return;
      }
      const data = await loadIndex();
      const normalizedQuery = query.toLocaleLowerCase();
      const matches = data
        .map((item) => ({ item, score: score(item, normalizedQuery) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 8);
      box.innerHTML = matches.length
        ? matches.map(({ item }) => `<a class="search-result" href="${relativeHref(item.href)}"><strong>${item.title}</strong><span>${item.module} · ${item.summary}</span></a>`).join('')
        : `<div class="search-result search-empty-state"><img src="${assetHref('images/bird-thinking.svg')}" alt=""><span><strong>小鸟没找到这一页。</strong><span>换一个词试试，也许它躲在别的章节里。</span></span></div>`;
      box.classList.add('open');
    });
    input.addEventListener('focus', () => {
      if (input.value.trim() && box.innerHTML) box.classList.add('open');
    });
    document.addEventListener('click', (event) => {
      if (!input.parentElement.contains(event.target)) box.classList.remove('open');
    });
  }

  document.querySelectorAll('.site-search-input').forEach(bindBox);
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) {
      const input = document.querySelector('.site-search-input');
      if (input) {
        event.preventDefault();
        input.focus();
      }
    }
  });
})();
