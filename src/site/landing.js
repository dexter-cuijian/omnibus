function landing() {
  const target = landingTopic();
  const initial = target || omnibusTopics[0];
  return `<div class="cover-guide"${target ? ` data-positioning="${target.titleId}"` : ''}>
  <header class="landing-masthead"><a href="./">万象志</a></header>
  ${omnibusTopics.map((topic,index) => {
    const heading = index === 0 ? 'h1' : 'h2';
    return `<section class="cover cover-${topic.id}" aria-labelledby="${topic.titleId}">
      <div class="cover-copy">
        ${topic.icon ? `<img src="${topic.icon}" alt="" width="48" height="48">` : ''}
        ${topic.original ? `<p class="cover-original" lang="${topic.originalLanguage}">${topic.original}</p>` : ''}
        <${heading} id="${topic.titleId}" tabindex="-1">${topic.title}</${heading}>
        <p>${topic.copy}</p>
        <a class="cover-entry" href="${topic.defaultHash ? topicRouteUrl(topic.defaultHash) : topic.path}" ${topic.language ? `hreflang="${topic.language}"` : ''} aria-label="开始阅读${topic.title}${topic.id === 'nadal' ? '专题' : ''}">开始阅读 <span aria-hidden="true">→</span></a>
      </div>
      <figure class="cover-art">
        <picture>
          ${topic.mobileImage ? `<source media="(max-width: 700px)" srcset="${topic.mobileImage}">` : ''}
          <img src="${topic.image}" alt="${topic.alt}" ${topic === initial ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>
        </picture>
        <figcaption>${sourceNote(...topic.credit)}</figcaption>
      </figure>
    </section>`;
  }).join('')}
  </div>`;
}

function mountLanding(guide, signal) {
  const covers = [...guide.querySelectorAll('.cover')];
  if (location.protocol === 'file:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname)) {
    for (const {id,localCover} of omnibusTopics) {
      if (!localCover) continue;
      const cover = guide.querySelector('.cover-' + id);
      const preview = new Image();
      preview.src = localCover.image;
      preview.decode().then(() => {
        if (signal.aborted) return;
        const image = cover.querySelector('.cover-art img');
        image.parentElement.querySelector('source')?.remove();
        image.src = preview.src;
        image.alt = localCover.alt;
        cover.classList.add('cover-' + id + '-local');
        cover.querySelector('figcaption').innerHTML = sourceNote(...localCover.credit);
      }, () => {});
    }
  }

  covers.forEach((cover,index) => {
    cover.style.setProperty('--cover-palette',carouselPalettes[index % carouselPalettes.length]);
  });
  const titles = covers.map(cover => document.getElementById(cover.getAttribute('aria-labelledby')));
  if (titles.length < 2) return;
  const compact = matchMedia('(max-width: 700px)');
  const nav = document.createElement('nav');
  nav.className = 'cover-nav';
  nav.setAttribute('aria-label','首页专题目录');
  const list = document.createElement('ol');
  const position = document.createElement('button');
  position.type = 'button';
  position.className = 'cover-nav-position';
  nav.append(position);
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'cover-topic-trigger';
  for (const control of [trigger,position]) {
    control.setAttribute('aria-haspopup','dialog');
    control.setAttribute('aria-controls','cover-topic-sheet');
    control.setAttribute('aria-label','专题目录');
    control.title = '专题目录';
  }
  trigger.innerHTML = '<span class="cover-topic-list-icon" aria-hidden="true"></span>';
  const sheet = document.createElement('dialog');
  sheet.id = 'cover-topic-sheet';
  sheet.className = 'cover-topic-sheet';
  sheet.setAttribute('aria-labelledby','cover-topic-title');
  sheet.innerHTML = `<div class="cover-topic-sheet-content">
    <header><h2 id="cover-topic-title">专题目录</h2><button type="button" class="cover-topic-close" aria-label="关闭专题目录" autofocus>×</button></header>
  </div>`;
  const sheetContent = sheet.firstElementChild;
  const buttons = titles.map((title,index) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.coverTarget = title.id;
    const name = document.createElement('span');
    name.className = 'cover-nav-title';
    name.textContent = title.textContent;
    const dot = document.createElement('span');
    dot.className = 'cover-nav-dot';
    dot.setAttribute('aria-hidden','true');
    const thumbnail = document.createElement('img');
    thumbnail.className = 'cover-topic-thumbnail';
    thumbnail.alt = '';
    thumbnail.loading = 'lazy';
    thumbnail.decoding = 'async';
    button.append(thumbnail,name,dot);
    item.append(button);
    list.append(item);

    const next = index+1 < titles.length;
    const adjacent = titles[next ? index+1 : index-1];
    const step = document.createElement('button');
    step.type = 'button';
    step.className = 'cover-switch';
    step.dataset.coverTarget = adjacent.id;
    step.textContent = (next ? '下一专题 · ' : '上一专题 · ') + adjacent.textContent;
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden','true');
    arrow.textContent = next ? '↓' : '↑';
    step.append(arrow);
    covers[index].querySelector('.cover-copy').append(step);
    return button;
  });
  guide.prepend(nav,trigger,sheet);

  let current = -1;
  let focusIndex = -1;
  let pointerY;
  let frame = 0;
  let prefetchTimer;
  const prefetched = new Set();
  const arcSize = Math.min(5,buttons.length);
  let arcStart = 0;
  function updateArcWindow() {
    arcStart = Math.max(0,Math.min(current-Math.floor(arcSize/2),buttons.length-arcSize));
    buttons.forEach((button,index) => {
      button.parentElement.hidden = !sheet.contains(list) && (index < arcStart || index >= arcStart+arcSize);
    });
    position.textContent = `${String(current+1).padStart(2,'0')} / ${buttons.length}`;
    updateTopicArc();
  }
  function layoutTopicArc() {
    if (!nav.contains(list)) return;
    const middle = list.scrollTop + list.clientHeight/2;
    const halfSpan = Math.PI/4;
    const radius = 128;
    // With two topics, use the upper shoulder and the middle of the arc.
    const center = middle + (buttons.length === 2 ? 20 : 0);
    const height = Math.max(40,list.clientHeight/2-25);
    for (const button of buttons.slice(arcStart,arcStart+arcSize)) {
      const y = (button.offsetTop+button.offsetHeight/2-center)/height;
      const angle = Math.asin(Math.max(-1,Math.min(1,y))*Math.sin(halfSpan));
      const inset = radius * (Math.cos(angle)-Math.cos(halfSpan));
      button.style.setProperty('--arc-inset',`${inset}px`);
    }
  }
  function emphasizeTopics() {
    if (!nav.contains(list)) return;
    const focus = focusIndex < 0 ? current : focusIndex;
    const mouseY = pointerY === undefined ? undefined : pointerY-list.getBoundingClientRect().top+list.scrollTop;
    const visible = buttons.slice(arcStart,arcStart+arcSize);
    const distances = visible.map((button,i) => mouseY === undefined
      ? Math.abs(focus-arcStart-i)
      : Math.abs(mouseY-button.offsetTop-button.offsetHeight/2)/button.offsetHeight);
    const closest = Math.min(...distances);
    const closestIndex = distances.indexOf(closest);
    visible.forEach((button,i) => {
      const distance = distances[i]-closest;
      button.style.setProperty('--topic-scale',Math.max(.63,1.13-distance*.14));
      button.style.setProperty('--topic-opacity',Math.max(.5,1-distance*.15));
      button.classList.toggle('cover-nav-emphasis',i === closestIndex);
    });
  }
  function updateTopicArc() {
    layoutTopicArc();
    emphasizeTopics();
  }
  function placeTopicList() {
    if (compact.matches || sheet.open) sheetContent.append(list);
    else nav.prepend(list);
    updateArcWindow();
  }
  const syncMenu = () => {
    if (sheet.open) sheet.close();
    nav.hidden = compact.matches;
    placeTopicList();
  };
  syncMenu();
  compact.addEventListener('change',syncMenu,{signal});
  function revealCurrentInMenu() {
    if (current < 0 || !sheet.open) return;
    const item = buttons[current].getBoundingClientRect();
    const bounds = list.getBoundingClientRect();
    if (item.top < bounds.top) list.scrollTop += item.top-bounds.top;
    if (item.bottom > bounds.bottom) list.scrollTop += item.bottom-bounds.bottom;
  }
  function markCurrentCover() {
    frame = 0;
    const midpoint = innerHeight/2;
    const index = covers.findIndex(cover => cover.getBoundingClientRect().bottom > midpoint);
    if (index < 0 || index === current) return;
    buttons[current]?.removeAttribute('aria-current');
    buttons[index].setAttribute('aria-current','location');
    current = index;
    const address = new URL(location.href);
    if (index === 0) address.searchParams.delete('topic');
    else address.searchParams.set('topic',omnibusTopics[index].id);
    if (address.href !== location.href) history.replaceState(history.state,'',address);
    updateArcWindow();
    revealCurrentInMenu();
    clearTimeout(prefetchTimer);
    const url = covers[index].querySelector('.cover-entry').href;
    if (!prefetched.has(url) && !navigator.connection?.saveData) {
      // Only warm the topic the reader has stopped on.
      prefetchTimer = setTimeout(() => {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = url;
        document.head.append(link);
        prefetched.add(url);
      },250);
    }
  }
  const scheduleUpdate = () => { if (!frame) frame = requestAnimationFrame(markCurrentCover); };
  window.addEventListener('scroll',scheduleUpdate,{passive:true,signal});
  window.addEventListener('resize',() => {
    updateTopicArc();
    scheduleUpdate();
  },{signal});
  function openTopicDirectory() {
    buttons.forEach((button,index) => {
      const cover = covers[index];
      const topic = omnibusTopics[index];
      const image = cover.querySelector('.cover-art img');
      const preview = cover.classList.contains('cover-' + topic.id + '-local');
      button.querySelector('img').src = preview ? image.src : topic.mobileImage || image.src;
    });
    sheet.showModal();
    placeTopicList();
    revealCurrentInMenu();
  }
  trigger.addEventListener('click',openTopicDirectory,{signal});
  position.addEventListener('click',openTopicDirectory,{signal});
  sheet.addEventListener('close',placeTopicList,{signal});
  sheet.addEventListener('click',event => {
    if (event.target === sheet || event.target.closest('.cover-topic-close')) sheet.close();
  },{signal});
  list.addEventListener('pointermove',event => {
    if (event.pointerType === 'touch') return;
    pointerY = event.clientY;
    emphasizeTopics();
  },{signal});
  list.addEventListener('scroll',updateTopicArc,{passive:true,signal});
  list.addEventListener('pointerleave',() => {
    pointerY = undefined;
    emphasizeTopics();
  },{signal});
  list.addEventListener('focusin',event => {
    focusIndex = buttons.indexOf(event.target);
    pointerY = undefined;
    emphasizeTopics();
  },{signal});
  list.addEventListener('focusout',event => {
    if (list.contains(event.relatedTarget)) return;
    focusIndex = -1;
    emphasizeTopics();
  },{signal});
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const showCover = cover => cover.scrollIntoView({behavior:reducedMotion.matches ? 'instant' : 'smooth'});
  const home = guide.querySelector('.landing-masthead a');
  home.addEventListener('click',event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    showCover(covers[0]);
  },{signal});
  let wheelTimer;
  let wheelDistance = 0;
  let wheelHandled = false;
  function resetWheel() {
    wheelDistance = 0;
    wheelHandled = false;
  }
  window.addEventListener('wheel',event => {
    if (current < 0 || event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    if (sheet.open) {
      if (!event.composedPath().includes(list)) event.preventDefault();
      return;
    }
    if (list.scrollHeight > list.clientHeight && event.composedPath().includes(list)) return;
    event.preventDefault();

    // The momentum events from one gesture share a single cover change.
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(resetWheel,240);
    if (wheelHandled) return;

    const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
    const delta = event.deltaY * scale;
    const bounds = covers[current].getBoundingClientRect();
    const available = delta > 0 ? bounds.bottom-innerHeight : -bounds.top;
    if (bounds.height > innerHeight+1 && available > 1) {
      const distance = Math.min(Math.abs(delta),available);
      window.scrollBy({top:Math.sign(delta)*distance,behavior:'instant'});
      wheelHandled = distance >= available-1;
      return;
    }
    wheelDistance += delta;
    if (Math.abs(wheelDistance) < 24) return;
    wheelHandled = true;
    const next = Math.min(covers.length-1,Math.max(0,current+Math.sign(wheelDistance)));
    if (next !== current) showCover(covers[next]);
  },{passive:false,signal});
  signal.addEventListener('abort',() => {
    cancelAnimationFrame(frame);
    clearTimeout(wheelTimer);
    clearTimeout(prefetchTimer);
  },{once:true});
  guide.addEventListener('click',event => {
    const button = event.target.closest('[data-cover-target]');
    if (!button) return;
    const title = document.getElementById(button.dataset.coverTarget);
    if (sheet.open) sheet.close();
    title.focus({preventScroll:true});
    showCover(title.closest('.cover'));
  },{signal});

  if (!guide.dataset.positioning) {
    markCurrentCover();
  } else {
    const title = document.getElementById(guide.dataset.positioning);
    requestAnimationFrame(() => {
      if (signal.aborted) return;
      title.closest('.cover').scrollIntoView({block:'start',behavior:'instant'});
      guide.removeAttribute('data-positioning');
      title.focus({preventScroll:true});
      markCurrentCover();
    });
  }
}
