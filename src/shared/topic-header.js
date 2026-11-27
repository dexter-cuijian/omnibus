(() => {
  const siteRoot = new URL('../../', document.currentScript.src);
  document.querySelectorAll('.topic-header').forEach((header,index) => {
    const compact = matchMedia(header.classList.contains('macondo-top') ? '(max-width: 1100px)' : '(max-width: 740px)');
    const row = header.querySelector('.top-inner') || header;
    const topicId = header.dataset.topicHeader || (header.classList.contains('macondo-top') ? 'macondo' : 'chronicle');
    const topic = omnibusTopics.find(entry => entry.id === topicId);
    let brand = row.querySelector('.topic-home-link');
    if (!brand && topic?.navigation) {
      brand = document.createElement('a');
      brand.className = 'brand topic-home-link';
      brand.textContent = topic.title;
      const nav = document.createElement('nav');
      nav.setAttribute('aria-label','专题导览');
      const topicRoot = new URL(topic.path, siteRoot);
      for (const [path, title] of topic.navigation) {
        const link = document.createElement('a');
        link.href = new URL(path, topicRoot).href;
        link.textContent = title;
        if (link.pathname === location.pathname) link.setAttribute('aria-current','page');
        nav.append(link);
      }
      row.replaceChildren(brand,nav);
    }
    if (!brand) return;
    if (!brand.querySelector('img') && topic?.icon) {
      const image = document.createElement('img');
      image.src = new URL(topic.icon, siteRoot).href;
      image.alt = '';
      image.width = 36;
      image.height = 36;
      brand.prepend(image);
    }
    if (topic) {
      const coverUrl = new URL(siteRoot);
      coverUrl.searchParams.set('topic',topic.id);
      brand.href = coverUrl.href;
    }
    brand.setAttribute('aria-label','返回专题封面');
    const siteName = document.createElement('a');
    siteName.className = 'topic-site-name';
    siteName.href = siteRoot.href;
    siteName.textContent = '万象志';
    const identity = document.createElement('div');
    identity.className = 'topic-identity';
    brand.replaceWith(identity);
    identity.append(brand,siteName);
    const actions = document.createElement('div');
    actions.className = 'topic-header-actions';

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
    actions.append(toggle);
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
