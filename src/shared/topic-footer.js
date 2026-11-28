(() => {
  const footer = document.querySelector('[data-topic-footer]');
  if (!footer) return;

  const siteRoot = new URL('../../', document.currentScript.src);
  const notes = footer.querySelector('[data-topic-footer-notes]');
  footer.innerHTML = `<div class="topic-footer-inner">
    <div class="topic-footer-actions">
      <div class="topic-footer-links">
        <nav aria-label="项目与许可">
          <a href="https://github.com/dexter-cuijian/omnibus">源代码</a>
          <a href="https://github.com/dexter-cuijian/omnibus/blob/main/THIRD_PARTY_NOTICES.md" aria-label="素材与许可"><span class="footer-label">素材与许可</span><span class="footer-label-short" aria-hidden="true">素材</span></a>
        </nav>
        <div class="topic-footer-discovery" hidden>
          <button type="button" id="topic-footer-label" aria-expanded="false" aria-controls="topic-footer-related">其他专题 <span aria-hidden="true"></span></button>
          <nav id="topic-footer-related" aria-labelledby="topic-footer-label" inert></nav>
        </div>
      </div>
      <button type="button" data-back-top aria-label="回到顶部"><span class="footer-label">回到顶部</span> <span aria-hidden="true">↑</span></button>
    </div>
  </div>`;
  if (notes) footer.querySelector('.topic-footer-links').append(notes);

  const discovery = footer.querySelector('.topic-footer-discovery');
  const trigger = discovery.querySelector('button');
  const related = discovery.querySelector('nav');
  let pinned = false;
  function showTopics(show) {
    trigger.setAttribute('aria-expanded', String(show));
    related.inert = !show;
  }
  function closeTopics() {
    pinned = false;
    showTopics(false);
  }

  discovery.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') showTopics(true);
  });
  discovery.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && !pinned && !discovery.contains(document.activeElement)) closeTopics();
  });
  trigger.addEventListener('click', event => {
    if (pinned || (event.detail === 0 && !related.inert)) closeTopics();
    else {
      pinned = true;
      showTopics(true);
    }
  });
  discovery.addEventListener('focusout', event => {
    if (!discovery.contains(event.relatedTarget) && !discovery.matches(':hover')) closeTopics();
  });
  discovery.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || related.inert) return;
    event.preventDefault();
    closeTopics();
    trigger.focus();
  });
  document.addEventListener('click', event => {
    if (!discovery.contains(event.target)) closeTopics();
  });
  const standalone = document.querySelector('[data-topic-header]')?.dataset.topicHeader;
  function updateTopics() {
    const current = standalone || document.body.dataset.activeTopic;
    const topics = current ? omnibusTopics : [];
    closeTopics();
    discovery.hidden = topics.length === 0;
    related.replaceChildren(...topics.map(topic => {
      const link = document.createElement('a');
      link.href = topic.defaultHash ? topicRouteUrl(topic.defaultHash, siteRoot) : new URL(topic.path, siteRoot);
      if (topic.id === current) link.setAttribute('aria-current','true');
      const icon = document.createElement('img');
      icon.src = new URL(topic.icon, siteRoot).href;
      icon.alt = '';
      icon.width = 16;
      icon.height = 16;
      link.append(icon,topic.title);
      return link;
    }));
  }
  updateTopics();
  if (!standalone) {
    new MutationObserver(updateTopics).observe(document.body,{attributeFilter:['data-active-topic']});
  }

  footer.querySelector('[data-back-top]').addEventListener('click', () => {
    const brand = [...document.querySelectorAll('.topic-home-link')].find(link => link.getClientRects().length);
    brand?.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  });
})();
