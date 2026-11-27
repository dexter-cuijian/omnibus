(() => {
  const siteRoot = new URL('./', document.currentScript.src);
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
  const compact = matchMedia('(max-width: 740px)');
  document.querySelectorAll('.topic-header').forEach((header,index) => {
    const row = header.querySelector('.top-inner') || header;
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
    row.append(toggle);
    function setOpen(open) {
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
