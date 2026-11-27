(() => {
  const footer = document.querySelector('[data-topic-footer]');
  if (!footer) return;

  const siteRoot = new URL('../../', document.currentScript.src);
  footer.innerHTML = `<div class="topic-footer-inner">
    <div class="topic-footer-actions">
      <div class="topic-footer-links">
        <nav aria-label="项目与许可">
          <a href="https://github.com/dexter-cuijian/omnibus">源代码</a>
          <a href="https://github.com/dexter-cuijian/omnibus/blob/main/THIRD_PARTY_NOTICES.md">素材与许可</a>
        </nav>
        <div class="topic-footer-discovery" hidden>
          <button type="button" id="topic-footer-label" aria-expanded="false" aria-controls="topic-footer-related">其他专题 <span aria-hidden="true"></span></button>
          <nav id="topic-footer-related" aria-labelledby="topic-footer-label" inert></nav>
        </div>
      </div>
      <button type="button" data-back-top>回到顶部 <span aria-hidden="true">↑</span></button>
    </div>
  </div>`;

  const discovery = footer.querySelector('.topic-footer-discovery');
  const trigger = discovery.querySelector('button');
  const related = discovery.querySelector('nav');
  function showTopics(show) {
    trigger.setAttribute('aria-expanded', String(show));
    related.inert = !show;
  }

  discovery.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') showTopics(true);
  });
  discovery.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && !discovery.contains(document.activeElement)) showTopics(false);
  });
  trigger.addEventListener('click', () => showTopics(related.inert));
  discovery.addEventListener('focusout', event => {
    if (!discovery.contains(event.relatedTarget) && !discovery.matches(':hover')) showTopics(false);
  });
  discovery.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || related.inert) return;
    event.preventDefault();
    showTopics(false);
    trigger.focus();
  });
  document.addEventListener('click', event => {
    if (!discovery.contains(event.target)) showTopics(false);
  });
  const standalone = document.querySelector('[data-topic-header]')?.dataset.topicHeader;
  function updateTopics() {
    const current = standalone || document.body.dataset.activeTopic;
    const others = current ? omnibusTopics.filter(topic => topic.id !== current) : [];
    showTopics(false);
    discovery.hidden = others.length === 0;
    related.replaceChildren(...others.map(topic => {
      const link = document.createElement('a');
      link.href = topic.defaultHash ? topicRouteUrl(topic.defaultHash, siteRoot) : new URL(topic.path, siteRoot);
      link.textContent = topic.title;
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
