(() => {
  const siteRoot = new URL('../../', document.currentScript.src);
  for (const header of document.querySelectorAll('[data-topic-header]')) {
    const topic = omnibusTopics.find(entry => entry.id === header.dataset.topicHeader);
    if (!topic?.navigation) continue;
    const topicRoot = new URL(topic.path, siteRoot);
    const brand = document.createElement('a');
    brand.className = 'brand topic-home-link';
    brand.href = siteRoot.href;
    brand.setAttribute('aria-label','返回万象志首页');
    if (topic.icon) {
      const image = document.createElement('img');
      image.src = new URL(topic.icon, siteRoot).href;
      image.alt = '';
      brand.append(image);
    }
    brand.append(topic.title);

    const nav = document.createElement('nav');
    nav.setAttribute('aria-label','专题导览');
    for (const [path, title] of topic.navigation) {
      const link = document.createElement('a');
      link.href = new URL(path, topicRoot).href;
      link.textContent = title;
      if (link.pathname === location.pathname) link.setAttribute('aria-current','page');
      nav.append(link);
    }
    header.replaceChildren(brand,nav);
  }
  document.querySelectorAll('.topic-header').forEach((header,index) => {
    const compact = matchMedia(header.classList.contains('macondo-top') ? '(max-width: 1100px)' : '(max-width: 740px)');
    const row = header.querySelector('.top-inner') || header;
    const topic = header.dataset.topicHeader || (header.classList.contains('macondo-top') ? 'macondo' : 'chronicle');
    const brand = row.querySelector('.topic-home-link');
    brand.href = siteRoot.href;
    const siteName = document.createElement('span');
    siteName.className = 'topic-site-name';
    siteName.textContent = '万象志';
    const royalLabel = header.classList.contains('royal-top') && brand.querySelector('span');
    if (royalLabel) royalLabel.insertBefore(siteName,royalLabel.querySelector('small'));
    else brand.append(siteName);
    const actions = document.createElement('div');
    actions.className = 'topic-header-actions';
    const cover = document.createElement('a');
    const coverUrl = new URL(siteRoot);
    coverUrl.searchParams.set('topic',topic);
    cover.href = coverUrl.href;
    cover.className = 'topic-cover-link';
    cover.textContent = '专题封面';

    const panels = [...header.querySelectorAll('.tabs, .searchbox, .royal-sections, .macondo-top nav, .mast nav')];
    if (!panels.length) return;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'topic-menu-toggle';
    toggle.textContent = '栏目';
    panels.forEach((panel,position) => {
      panel.id ||= `topic-menu-${index}-${position}`;
      panel.dataset.topicMenuPanel = '';
    });
    toggle.setAttribute('aria-controls',panels.map(panel => panel.id).join(' '));
    actions.append(toggle,cover);
    row.append(actions);
    function setOpen(open) {
      header.toggleAttribute('data-topic-compact',compact.matches);
      const expanded = compact.matches && open;
      toggle.setAttribute('aria-expanded',String(expanded));
      header.toggleAttribute('data-topic-menu-open',expanded);
      panels.forEach(panel => { panel.hidden = compact.matches && !expanded; });
    }
    setOpen(false);
    compact.addEventListener('change',() => setOpen(false));
    toggle.addEventListener('click',() => setOpen(toggle.getAttribute('aria-expanded') === 'false'));
    document.addEventListener('click',event => {
      if (toggle.getAttribute('aria-expanded') === 'true' &&
          (!header.contains(event.target) || event.target.closest('a'))) setOpen(false);
    });
    document.addEventListener('keydown',event => {
      if (event.key !== 'Escape' || event.defaultPrevented || toggle.getAttribute('aria-expanded') !== 'true') return;
      setOpen(false);
      toggle.focus();
    });
  });
})();
