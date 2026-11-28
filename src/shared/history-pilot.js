export function mountHistoryPilot(topic) {
  const page = document.body.dataset.historyPage;
  const root = document.querySelector('#pilot');
  const periods = topic.periods || [];
  const sortedEvents = [...topic.events].sort((left,right) => left.date.localeCompare(right.date));
  const eventsById = new Map(sortedEvents.map(event => [event.id,event]));
  const guidedPaths = topic.guidedPaths || [];
  const entryReading = new URLSearchParams(location.search).get('reading');
  let reading = guidedPaths.find(path => path.id === entryReading);
  const linkedEvent = eventsById.get(location.hash.slice(1));
  if (reading && linkedEvent && !reading.events.includes(linkedEvent.id)) reading = undefined;
  const eventPeriod = event => periods.findLast(([,start]) => event.date >= start)?.[0];
  const entryPeriod = new URLSearchParams(location.search).get('period');
  const dateLabel = ({date,displayDate}) => displayDate || date.replace(/^0+(?=\d)/,'').replaceAll('-','.');
  const readingUrl = path => `timeline/?reading=${encodeURIComponent(path.id)}#${path.events[0]}`;
  function sectionHero(title) {
    const art = topic.sectionArt[page];
    return `
      <section class="history-section-hero" aria-labelledby="section-title">
        <figure class="history-section-art">
          <img src="${art.image}" alt="${art.alt}" style="object-position:${art.position}" fetchpriority="high">
          <figcaption>
            <a href="${art.source}">${art.credit}</a>
            ${art.license ? `<a href="${art.license}" aria-label="查看图片许可">许可 ↗</a>` : ''}
          </figcaption>
        </figure>
        <div class="history-section-copy frame">
          <h1 id="section-title">${title}</h1>
        </div>
      </section>`;
  }

  if (page === 'people' || page === 'documents') {
    const title = page === 'people' ? '关键人物' : '制度与文献';
    root.innerHTML = `
      ${sectionHero(title)}
      <section class="collection frame" id="${page}" aria-labelledby="section-title">
        <div class="collection-grid">
          ${topic[page].map(([name,caption,copy,event]) => `
            <article>
              <p class="card-caption">${caption}</p><h2>${name}</h2>
              <p>${copy}</p><a href="timeline/#${event}">查看关联事件 <span aria-hidden="true">↗</span></a>
            </article>`).join('')}
        </div>
      </section>`;
    return;
  }
  if (page === 'overview') {
    const highlights = topic.highlights.map(id => eventsById.get(id));
    const comparison = topic.overviewComparison;
    root.innerHTML = `
    <section class="hero frame" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="hero-period">${topic.name} <span>${topic.period}</span></p>
        <h1 id="hero-title">${topic.title}</h1>
        <p class="hero-description">${topic.description}</p>
        <a class="start" href="timeline/">浏览时间线 <span aria-hidden="true">→</span></a>
      </div>
      <figure class="hero-art">
        <img src="${topic.image}" alt="${topic.alt}" fetchpriority="high" width="${topic.imageWidth || 1280}" height="${topic.imageHeight}">
        <figcaption><a href="${topic.imageSource}">${topic.credit}</a>${topic.imageLicense ? ` <a href="${topic.imageLicense}" aria-label="查看图片许可">许可 ↗</a>` : ''}</figcaption>
      </figure>
    </section>
    <section class="collection frame overview" aria-labelledby="overview-title">
      <h2 id="overview-title">专题导览</h2>
      <div class="collection-grid">
        <article><h3>时间线</h3><p>${periods.length} 个时期 · ${sortedEvents.length} 件事件</p><a href="timeline/">按时期阅读 ↗</a></article>
        <article><h3>人物</h3><p>${topic.people.length} 位关键人物及其关联事件</p><a href="people/">查看人物 ↗</a></article>
        <article><h3>文献</h3><p>${topic.documents.length} 份制度文献与出处</p><a href="documents/">查看文献 ↗</a></article>
      </div>
    </section>
    ${guidedPaths.length ? `<section class="history-overview-highlights frame" aria-labelledby="history-guides-title">
      <h2 id="history-guides-title">专题导读</h2>
      <div class="history-highlight-list history-reading-paths">
        ${guidedPaths.map(path => `<a href="${readingUrl(path)}"><h3>${path.title} <span aria-hidden="true">↗</span></h3>
          <p>${path.description}</p><small>${path.events.length} 个节点</small></a>`).join('')}
      </div>
    </section>` : ''}
    ${comparison ? `<section class="history-comparison frame" aria-labelledby="history-comparison-title">
      <h2 id="history-comparison-title">${comparison.title}</h2>
      <div class="history-comparison-years" role="group" aria-label="选择对照年代">
        ${comparison.snapshots.map(([year,id],index) => `<button type="button" data-comparison-id="${id}" aria-pressed="${index === 0}">${year}</button>`).join('')}
      </div>
      <article data-comparison-result aria-live="polite"></article>
    </section>` : ''}
    <section class="history-overview-highlights frame" aria-labelledby="history-highlights-title">
      <h2 id="history-highlights-title">从一件史事读起</h2>
      <div class="history-highlight-list">
        ${highlights.map(event => `<a href="timeline/#${event.id}">
          <time datetime="${event.date}">${dateLabel(event)}</time>
          <h3>${event.title} <span aria-hidden="true">↗</span></h3>
          <p>${event.summary}</p>
        </a>`).join('')}
      </div>
    </section>`;
    if (comparison) {
      const controls = [...root.querySelectorAll('[data-comparison-id]')];
      const result = root.querySelector('[data-comparison-result]');
      function showComparison(id) {
        const event = eventsById.get(id);
        const context = comparison.snapshots.find(([,eventId]) => eventId === id)[2];
        controls.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.comparisonId === id)));
        result.innerHTML = `<h3>${event.title}</h3><p>${context || event.summary}</p>
          <a href="timeline/#${id}">查看事件与出处 ↗</a>`;
      }
      controls.forEach(button => button.addEventListener('click',() => showComparison(button.dataset.comparisonId)));
      showComparison(comparison.snapshots[0][1]);
    }
    return;
  }
  root.innerHTML = `
    ${sectionHero('时间线')}
    <section class="reading" id="chronology" aria-labelledby="chronology-title">
      <div class="frame history-timeline-layout">
        <aside class="history-period-index" aria-labelledby="periods-title">
          <h2 id="periods-title">时期索引</h2>
          <ul>
            <li><button type="button" data-period="" aria-pressed="false"><strong>全部时期</strong></button></li>
            ${periods.map(([id,,name,range]) => `
              <li><button type="button" data-period="${id}" aria-pressed="false">
                <strong>${name}</strong><span>${range}</span>
              </button></li>`).join('')}
          </ul>
          <label class="history-period-picker">时期
            <select>
              <option value="">全部时期</option>
              ${periods.map(([id,,name,range]) => `<option value="${id}">${name} · ${range}</option>`).join('')}
            </select>
          </label>
        </aside>
        <div class="history-timeline-content">
          <div class="reading-head">
            <div><h2 id="chronology-title">事件与解读</h2><p id="event-count" role="status"></p>
              <a href="timeline/#chronology" class="history-exit-reading" data-period="" hidden>返回完整时间线</a></div>
            <div class="filters" role="group" aria-label="筛选事件">
              ${['全部', ...topic.filters].map((tag,i) => `<button type="button" data-filter="${tag}" aria-pressed="${i===0}">${tag}</button>`).join('')}
            </div>
          </div>
          <p class="history-period-description" hidden></p>
          <div class="workspace">
            <div class="timeline">
              <ol id="entries" aria-label="时间线事件"></ol>
            </div>
            <article class="detail" aria-labelledby="event-title">
              <div class="event-navigation" aria-label="切换事件">
                <button type="button" data-step="-1" aria-label="上一事件">←</button>
                <button type="button" data-step="1" aria-label="下一事件">→</button>
              </div>
              <div id="event-content"></div>
              <p class="sr-only" id="event-announcement" aria-live="polite"></p>
            </article>
          </div>
        </div>
      </div>
    </section>`;

  const entries = document.querySelector('#entries');
  const content = document.querySelector('#event-content');
  const announcement = document.querySelector('#event-announcement');
  const filters = [...document.querySelectorAll('[data-filter]')];
  const steps = [...document.querySelectorAll('[data-step]')];
  const periodButtons = [...document.querySelectorAll('button[data-period]')];
  const periodPicker = root.querySelector('.history-period-picker select');
  const periodDescription = root.querySelector('.history-period-description');
  const chronology = document.querySelector('#chronology');
  const count = document.querySelector('#event-count');
  const exitReading = chronology.querySelector('.history-exit-reading');

  let period = !reading && periods.some(([id]) => id === entryPeriod)
    && (!linkedEvent || eventPeriod(linkedEvent) === entryPeriod) ? entryPeriod : '';
  let filter = '全部';
  let visible = sortedEvents;
  let selected = linkedEvent || (reading && eventsById.get(reading.events[0])) || sortedEvents[0];

  function renderEntries() {
    entries.innerHTML = visible.map(event => `
      <li><button type="button" data-event="${event.id}">
        <time datetime="${event.date}">${dateLabel(event)}</time>
        <span>${event.title}</span>
      </button></li>`).join('');
  }

  function select(event, {updateUrl = true, announce = false, reveal = true} = {}) {
    selected = event;
    if (updateUrl) {
      const url = new URL(location.href);
      url.hash = event.id;
      if (!reading) url.searchParams.delete('reading');
      if (period) url.searchParams.set('period',period);
      else url.searchParams.delete('period');
      history.replaceState(null, '', url);
    }
    for (const button of entries.querySelectorAll('button')) {
      if (button.dataset.event === event.id) {
        button.setAttribute('aria-current','true');
        if (reveal) {
          const row = button.getBoundingClientRect();
          const list = entries.getBoundingClientRect();
          const mobile = matchMedia('(max-width: 760px)').matches;
          if (mobile) entries.scrollLeft += row.left - list.left - (list.width - row.width) / 2;
          else if (row.top < list.top || row.bottom > list.bottom) entries.scrollTop += row.top - list.top;
        }
      } else button.removeAttribute('aria-current');
    }
    steps[0].disabled = visible.indexOf(event) === 0;
    steps[1].disabled = visible.indexOf(event) === visible.length - 1;

    const counterpart = topic.related?.[event.id];
    const relatedId = counterpart?.[1].match(/^timeline\/#(.+)$/)?.[1];
    const relatedEvent = eventsById.get(relatedId);
    const counterpartHref = reading?.events.includes(relatedId)
      ? `timeline/?reading=${encodeURIComponent(reading.id)}#${relatedId}`
      : period && relatedEvent && eventPeriod(relatedEvent) === period
        ? `timeline/?period=${encodeURIComponent(period)}#${relatedId}`
        : counterpart?.[1];
    content.innerHTML = `
      <p class="event-meta"><time datetime="${event.date}">${dateLabel(event)}</time><span>${event.place}</span></p>
      <h3 id="event-title">${event.title}</h3>
      <p class="event-summary">${event.summary}</p>
        <h4>${event.states.length === 3 ? '同一时点的三个视角' : topic.changeTitle}</h4>
        <div class="states" data-columns="${event.states.length}">${event.states.map(([label,title,copy]) => `
        <section class="state">
          <p class="state-label">${label}</p>
          <h5>${title}</h5>
          <p>${copy}</p>
        </section>`).join('')}</div>
        ${counterpart ? `<p class="counterpart"><a href="${counterpartHref}">${counterpart[0]} ↗</a></p>` : ''}
        <details class="evidence">
        <summary>资料来源 <span>${event.sources.length}</span></summary>
        <ul>${event.sources.map(([institution,title,url]) => `
          <li><span>${institution}</span><a href="${url}">${title} ↗</a></li>`).join('')}</ul>
      </details>`;
    if (announce) announcement.textContent = `${event.title}，${dateLabel(event)}`;
  }

  function applyFilters({preferred = selected, updateUrl = true, announce = true} = {}) {
    const inPeriod = reading ? reading.events.map(id => eventsById.get(id)) :
      period ? sortedEvents.filter(event => eventPeriod(event) === period) : sortedEvents;
    visible = filter === '全部' ? inPeriod : inPeriod.filter(event => event.tags.includes(filter));
    for (const button of filters) {
      const tag = button.dataset.filter;
      button.disabled = tag !== '全部' && !inPeriod.some(event => event.tags.includes(tag));
      button.setAttribute('aria-pressed',String(tag === filter));
    }
    periodButtons.forEach(button => button.setAttribute('aria-pressed',String(!reading && button.dataset.period === period)));
    periodPicker.value = period;
    const currentPeriod = periods.find(([id]) => id === period);
    const label = reading?.title || currentPeriod?.[2] || '全部时期';
    count.textContent = `${label} · ${visible.length} 件事件`;
    periodDescription.textContent = currentPeriod?.[4] || '';
    periodDescription.hidden = !currentPeriod;
    exitReading.hidden = !reading;
    renderEntries();
    select(visible.includes(preferred) ? preferred : visible[0], {updateUrl, announce});
  }

  applyFilters({updateUrl:Boolean((entryReading && !reading) || (entryPeriod && !period)), announce:false});

  function choosePeriod(id) {
    reading = undefined;
    period = id;
    filter = '全部';
    applyFilters();
    chronology.scrollIntoView({block:'start'});
  }

  entries.addEventListener('click', event => {
    const button = event.target.closest('[data-event]');
    if (button) select(visible.find(item => item.id === button.dataset.event), {announce:true});
  });
  for (const button of filters) {
    button.addEventListener('click',() => {
      filter = button.dataset.filter;
      applyFilters();
    });
  }
  for (const control of root.querySelectorAll('[data-period]')) {
    control.addEventListener('click',event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      choosePeriod(control.dataset.period);
    });
  }
  periodPicker.addEventListener('change',() => choosePeriod(periodPicker.value));
  for (const button of steps) {
    button.addEventListener('click', () => {
      const next = visible[visible.indexOf(selected) + Number(button.dataset.step)];
      if (next) select(next, {announce:true});
    });
  }

  function revealLinkedEvent() {
    const event = eventsById.get(location.hash.slice(1));
    if (!event) return;
    if (visible.includes(event)) select(event, {updateUrl:false});
    else {
      const leaveReading = Boolean(reading && !reading.events.includes(event.id));
      if (leaveReading) reading = undefined;
      const movePeriod = Boolean(period && eventPeriod(event) !== period);
      if (movePeriod) period = eventPeriod(event) || '';
      filter = '全部';
      applyFilters({preferred:event, updateUrl:leaveReading || movePeriod});
    }
    chronology.scrollIntoView({block:'start'});
  }
  window.addEventListener('hashchange',revealLinkedEvent);
  revealLinkedEvent();
}
