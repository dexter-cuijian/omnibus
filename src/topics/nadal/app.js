const data = window.nadalData;
const get = id => document.getElementById(id);
const link = ([name, url]) => `<a class="source" href="${url}">${name} ↗</a>`;
const pageWithArt = document.querySelector("[data-page-art]");
if (pageWithArt) {
  const pagePhotos = {
    "paris-2017-action": {
      title:"2017 年法网 · 纳达尔对阵巴西拉什维利", credit:"François GOGLINS", licenseName:"CC BY-SA 4.0",
      source:"https://commons.wikimedia.org/wiki/File:Paris-FR-75-open_de_tennis-2-6--17-Roland_Garros-Rafael_Nadal-11.jpg"
    },
    "montecarlo-2007": {
      title:"2007 年蒙特卡洛大师赛", credit:"Lijian Zhang", licenseName:"CC BY-SA 2.0",
      source:"https://commons.wikimedia.org/wiki/File:Nadal_1_Monte_Carlo_2007.jpg"
    },
    "big-three": {
      title:"网坛三巨头 · 档案照片组图", credit:"si.robi、Christian Mesiano（Meganenohito 合成）", licenseName:"CC BY-SA 2.0",
      source:"https://commons.wikimedia.org/wiki/File:Big_Three_(tennis).jpg"
    }
  };
  const artId = pageWithArt.dataset.pageArt;
  const photo = pagePhotos[artId] || data.photos.find(item => item.id === artId);
  if (photo) {
    const credit = `${photo.title} · ${photo.credit} · ${photo.licenseName}`;
    pageWithArt.insertAdjacentHTML("afterbegin", `<a class="page-art-credit" href="${photo.source}" title="${credit}" aria-label="背景照片 · ${credit}">照片来源 ↗</a>`);
    if (artId === "big-three" && ["localhost","127.0.0.1","[::1]"].includes(location.hostname)) {
      const preview = new Image();
      preview.src = "assets/local-preview/laver-cup-big-three.jpg";
      preview.decode().then(() => {
        pageWithArt.querySelector(".page-art img").src = preview.src;
        const attribution = pageWithArt.querySelector(".page-art-credit");
        const title = "2022 年拉沃尔杯 · 费德勒、纳达尔和德约科维奇 · Laver Cup 官方图集";
        attribution.href = "https://lavercup.com/photos/2022/09/24/hello-goodbye-gallery";
        attribution.title = title;
        attribution.setAttribute("aria-label", "背景照片 · " + title);
        pageWithArt.classList.add("big-three-local");
      }, () => {});
    }
  }
}
const matchLink = (id, label) => {
  const match = data.matches.find(item => item.id === id);
  const page = match?.tags.includes("经典对决") ? "classics/" : "career/";
  return `<a href="${page}#match/${id}" class="quiet">${label} ↗</a>`;
};
const face = name => {
  const portrait = data.portraits[name];
  return portrait ? `<img class="player-face" src="${portrait.image}" alt="" width="50" height="50">` : "";
};
const portraitLink = name => {
  const portrait = data.portraits[name];
  return portrait ? link([`肖像 · ${name} · ${portrait.credit}`,portrait.source])+link([portrait.license,portrait.licenseUrl]) : "";
};
const filters = (items, selected) => items.map(([id,name]) =>
  `<button type="button" data-filter="${id}" aria-pressed="${id === selected}">${name}</button>`).join("");

const classics = get("career")?.dataset.classics === "true";
const matchesForPage = classics
  ? data.matches.filter(match => match.tags.includes("经典对决"))
  : [...data.matches,...(data.careerMilestones || [])].sort((a,b) => a.date.localeCompare(b.date));
const matchCategories = [["全部","全部"],["法网","法网"],["红土","红土"],["复出",classics ? "复出" : "伤病与复出"]];
if (!classics) matchCategories.push(["经典对决","经典对决"],["奥运","奥运"],["里程碑","里程碑"]);
let matchFilter = "全部";
let matchId = classics ? "wimbledon-2008" : matchesForPage[0].id;
function renderMatchVideos(title, videos, preview = false) {
  return `<section class="match-video-section"><h4>比赛视频</h4>
    <div class="match-video-list">${videos.map((video,index) => `<article class="match-video">
      <div><strong>${video.kind}</strong><small>${video.publisher}${video.access ? " · " + video.access : ""}</small></div>
      ${video.youtube ? `<button type="button" class="match-video-play" data-youtube="${video.youtube}" data-video-title="${title} · ${video.kind}">
        ${preview && index === 0 ? `<img src="https://i.ytimg.com/vi/${video.youtube}/hqdefault.jpg" alt="" loading="lazy" decoding="async">` : ""}
        <span>▶ 站内播放</span></button>` : ""}
      <a class="source" href="${video.url}" target="_blank" rel="noopener noreferrer">官方播放页 ↗</a>
      </article>`).join("")}</div>
  </section>`;
}

function renderMatchStory(story, title, preview) {
  return `<div class="match-recap">
    <section><h4>赛前背景</h4><p>${story.context}</p></section>
    <section><h4>比赛经过</h4><ol class="match-moments">${story.moments.map(([score,title,text]) =>
      `<li><span class="match-moment-score">${score}</span><strong>${title}</strong><p>${text}</p></li>`).join("")}</ol></section>
    <section><h4>赛后影响</h4><p>${story.impact}</p></section>
    ${story.videos?.length ? renderMatchVideos(title, story.videos, preview) : ""}
    <section><h4>比赛资料</h4><div class="sources">${story.sources.map(link).join("")}</div></section>
  </div>`;
}
function renderMatchPhoto(photo) {
  if (!photo) return "";
  return `<figure class="match-photo">
    <img src="${photo.image}" alt="${photo.title}" loading="lazy" decoding="async">
    <figcaption>${photo.caption}<small>${link([photo.credit,photo.source])} · ${link([photo.licenseName,photo.licenseUrl])}</small></figcaption>
  </figure>`;
}
function matchRow(entry) {
  const date = entry.date.split("-");
  return `<button type="button" class="match-row" data-match="${entry.id}"><time datetime="${entry.date}">${date[0]}${date.length > 1 ? `<small>${date.slice(1).join(".")}</small>` : ""}</time>
    <span><b>${entry.title}</b><small>${entry.event}${entry.label ? " · " + entry.label : ""}</small></span></button>`;
}

function timelineList(matches) {
  if (classics) return matches.map(matchRow).join("");
  let previousEnd = 0;
  return data.careerPhases.map(phase => {
    const entries = matches.filter(entry => {
      const year = Number(entry.date.slice(0,4));
      return year > previousEnd && year <= phase.end;
    });
    previousEnd = phase.end;
    return entries.length ? `<section class="career-period" aria-label="${phase.title}">
      <h3><span>${phase.years}</span>${phase.title}</h3>${entries.map(matchRow).join("")}</section>` : "";
  }).join("");
}

function entryLinks(entry) {
  return `${entry.related ? link(entry.related) : ""}
    ${!classics && entry.tags.includes("经典对决") ? matchLink(entry.id,"看完整比赛回顾") : ""}`;
}

function positionSelectedMatch() {
  const list = get("match-list");
  const selected = list.querySelector('[aria-pressed="true"]');
  if (selected) list.scrollTop += selected.getBoundingClientRect().top - list.getBoundingClientRect().top - 65;
}

function renderMatches(rebuild = false) {
  const matches = matchesForPage.filter(m => matchFilter === "全部" || m.tags.includes(matchFilter));
  if (!matches.some(m => m.id === matchId)) matchId = matches[0].id;
  if (rebuild) {
    get("match-list").innerHTML = timelineList(matches);
    if (get("career-count")) get("career-count").textContent = `显示 ${matches.length} 个生涯节点`;
  }
  get("match-filters").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === matchFilter));
  get("match-list").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.match === matchId));
  const m = matches.find(item => item.id === matchId);
  if (!m.sets) {
    get("match-detail").innerHTML = `<div class="match-meta"><time datetime="${m.date}">${m.date.replaceAll("-",".")} / ${m.event}</time><span class="badge">${m.label}</span></div>
      <h3>${m.title}</h3><p class="story">${m.story}</p><div class="sources">${m.sources.map(link).join("")}${entryLinks(m)}</div>`;
    return;
  }

  const recap = classics && data.matchStories?.[m.id];
  const photo = data.matchPhotos?.[m.id];
  const videos = data.matchVideos?.[m.id];
  const score = m.sets.map(([a,b,t],i) => `<div class="set ${a>b ? "win" : ""}"><small>第 ${i+1} 盘</small><strong>${a}–${b}${t!=null ? `<sup>(${t})</sup>` : ""}</strong></div>`).join("");
  const wins = m.sets.filter(([a,b])=>a>b).length;
  get("match-detail").innerHTML = `<div class="match-meta"><span>${m.date.replaceAll("-",".")} / ${m.event}</span><span class="badge">${m.surface} · ${m.round}</span></div>
    <h3>${m.title}</h3><div class="fixture">
      <span class="fixture-player"><span>纳达尔</span></span>
      <span class="fixture-score"><b>${wins}–${m.sets.length-wins}</b><span class="badge">${m.won ? "胜" : "负"}</span></span>
      <span class="fixture-player"><span>${m.opponent}</span></span></div>
    <div class="score" aria-label="逐盘比分">${score}</div>
    <p class="small">每盘纳达尔在前，括号内为抢七负方得分。</p>
    ${renderMatchPhoto(photo)}
    ${recap ? renderMatchStory(recap, m.title, !photo) : `<p class="story">${m.story}</p><div class="sources">${m.sources.map(link).join("")}${entryLinks(m)}</div>${videos?.length ? renderMatchVideos(m.title,videos,!photo) : ""}`}`;
}
if (get("career")) {
  get("match-detail").addEventListener("click", event => {
    const button = event.target.closest("[data-youtube]");
    if (!button) return;
    const frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + button.dataset.youtube + "?autoplay=1";
    frame.title = button.dataset.videoTitle;
    frame.allow = "autoplay; encrypted-media; picture-in-picture";
    frame.allowFullscreen = true;
    button.closest(".match-video").append(frame);
    button.remove();
    frame.focus();
  });
  if (get("career-phases")) get("career-phases").innerHTML = data.careerPhases.map(phase =>
    `<a href="career/#${phase.kind ?? "match"}/${phase.first}"><span>${phase.years}</span>${phase.title}</a>`).join("");
  get("match-filters").innerHTML = filters(matchCategories, matchFilter);
  get("match-filters").addEventListener("click", e => {
    if (!e.target.dataset.filter) return;
    matchFilter = e.target.dataset.filter;
    renderMatches(true);
    positionSelectedMatch();
  });
  get("match-list").addEventListener("click", e => {
    const button = e.target.closest("[data-match]");
    if (!button) return;
    matchId = button.dataset.match;
    if (!classics) {
      const entry = matchesForPage.find(item => item.id === matchId);
      history.replaceState(null,"",location.pathname + location.search + `#${entry.sets ? "match" : "milestone"}/${matchId}`);
    }
    renderMatches();
  });
  renderMatches(true);
  positionSelectedMatch();
}

const majorRounds = ["第一轮","第二轮","第三轮","第四轮","四分之一决赛","半决赛","决赛"];
function titlePathUrl(id) {
  const [year,tournament] = id.split("-");
  return tournament === "pa" ? `paris/#path/${year}` : `majors/#path/${id}`;
}
function renderPathRounds(matches) {
  return matches.map((match,i) =>
    `<li><span class="paris-round">${majorRounds[i]}</span>
      <div><strong>${match.name}</strong><small lang="en">${match.nameEn}</small>
        ${match.recap ? matchLink(match.recap,"看比赛回顾") : ""}</div>
      <div class="paris-round-score">${match.walkover ? "<small>对手赛前退赛，直接晋级</small>" :
        match.score.split(" ").map(set => `<span>${set}</span>`).join("")}
        ${match.retired ? "<small>对手退赛</small>" : ""}</div></li>`).join("");
}

if (get("major-paths")) {
  const paths = data.majorPaths;
  const picker = get("major-path-picker");
  const groups = [["ao","澳网"],["wi","温网"],["us","美网"]];
  const ids = Object.keys(paths);
  picker.innerHTML = groups.map(([code,name]) => `<div class="major-path-group">
    <strong>${name}</strong>
    <div>${ids.filter(id => id.endsWith("-" + code)).map(id =>
      `<a href="${titlePathUrl(id)}" data-path="${id}" aria-label="${id.slice(0,4)} 年${name}">${id.slice(0,4)}</a>`
    ).join("")}</div></div>`).join("");
  function showPath() {
    const selected = location.hash.match(/^#path\/(\d{4}-(?:ao|wi|us))$/)?.[1];
    const id = Object.hasOwn(paths,selected) ? selected : "2022-ao";
    const title = data.championships.find(entry => entry.id === id);
    const path = paths[id];
    for (const choice of picker.querySelectorAll("[data-path]")) {
      if (choice.dataset.path === id) choice.setAttribute("aria-current","true");
      else choice.removeAttribute("aria-current");
    }
    get("major-path-title").textContent = `${title.year} 年 · ${title.event}`;
    get("major-path-rounds").innerHTML = renderPathRounds(path.matches);
    const usOpenArchive = ["美网官方 · 纳达尔参赛回顾",
      "https://www.usopen.org/en_US/news/articles/2024-10-10/best_photos_of_rafael_nadal_through_the_years_at_the_us_open.html"];
    const sources = id.endsWith("-us") ? [path.source,usOpenArchive] : [path.source];
    get("major-path-sources").innerHTML = sources.map(link).join("") +
      `<a class="source" href="gallery/#title/${id}">看冠军展柜 ↗</a>`;
  }
  window.addEventListener("hashchange",showPath);
  showPath();
}

if (get("paris")) {
  get("paris-source").href = data.paris.source;
  get("paris-finals").innerHTML = `<ol class="finals-list">${data.paris.finals.map(([year,opponent,score]) =>
    `<li><time datetime="${year}">${year}</time><span>${opponent}</span><small>${score}</small></li>`).join("")}</ol>`;
  get("paris-finals-sources").innerHTML = data.paris.finalsSources.map(link).join("");
  const years = get("paris-years");
  years.innerHTML = data.paris.years.map(year =>
    `<a href="paris/#path/${year}" data-paris-year="${year}">${year}</a>`).join("");
  function renderParisPath() {
    const selected = location.hash.match(/^#path\/(\d{4})$/)?.[1];
    const year = data.paris.paths[selected] ? Number(selected) : data.paris.years.at(-1);
    const path = data.paris.paths[year];
    years.querySelectorAll("a").forEach(anchor => {
      if (Number(anchor.dataset.parisYear) === year) anchor.setAttribute("aria-current","true");
      else anchor.removeAttribute("aria-current");
    });
    get("paris-path-year").textContent = `${year} 年 · 第 ${data.paris.years.indexOf(year)+1} 冠`;
    get("paris-rounds").innerHTML = renderPathRounds(path.matches);
    get("paris-path-sources").innerHTML = link(["法网官方 · 当年逐轮赛果",path.source]) +
      `<a class="source" href="gallery/#title/${year}-pa">看冠军展柜 ↗</a>`;
    return selected && Number(selected) === year;
  }
  window.addEventListener("hashchange", renderParisPath);
  if (renderParisPath()) get("paris-paths").scrollIntoView();
}
if (get("clay")) {
  get("clay-bars").innerHTML = [["法网",data.paris.years.length],...data.clay.events].map(([name,total]) =>
    `<a class="clay-line" href="${name === "法网" ? "paris/" : "gallery/#event/" + encodeURIComponent(name)}"><span>${name}</span><span class="bar" style="--value:${total/data.paris.years.length*100}%"></span><strong>${total}</strong></a>`).join("");
  get("clay-sources").innerHTML = data.clay.sources.map(link).join("");
}

if (get("rival-cards")) get("rival-cards").innerHTML = data.rivalries.map(r =>
  `<article class="rival"><h3><button type="button" class="rival-name rival-open" data-rival="${r.id}" aria-expanded="false" aria-controls="rival-archive">${face(r.name)}<span><small class="eyebrow">${r.en}</small><span>${r.name}</span></span><span class="rival-open-icon" aria-hidden="true">↘</span></button></h3>
  <div class="rival-report"><strong>${r.wins}<span>–</span>${r.losses}</strong><small>${r.wins+r.losses} 次交手</small></div>
  <div class="surface-results">${r.surfaces.map(([surface,w,l]) => `<div><small>${surface}</small><strong>${w}–${l}</strong></div>`).join("")}</div>
  <button class="rival-list-button" type="button" data-rival="${r.id}" aria-expanded="false" aria-controls="rival-archive">查看全部 ${r.wins+r.losses} 场交手 ↓</button>
  <div class="rival-matches">${r.matches.map(id => {const m = data.matches.find(x => x.id === id); return matchLink(id, m.date.slice(0,4)+" "+m.event)}).join("")}</div>
  <div class="sources">${link(["ATP · 交手来源",r.url])}${link(["ATP · 场地统计依据",r.surfaceSource])}</div>
  <details class="portrait-credits"><summary>肖像来源</summary><div class="sources">${portraitLink(r.name)}</div></details></article>`).join("");

const titleCategories = [["all","全部 92"],["major","大满贯 22"],["clay","红土 63"],["hard","硬地 25"],["grass","草地 4"]];
const surfaces = {clay:"红土",hard:"硬地",grass:"草地"};
let titleFilter = "all";
let titleId = "2022-pa";
let titleEvent = "";
function trophyArt(title) {
  const documentedTrophy = data.trophies[title.id.slice(5)];
  if (documentedTrophy) return documentedTrophy;
  return title.id === "2008-bj" ?
    {image:"assets/trophies/medal.svg",name:"奥运金牌示意"} :
    {image:"assets/trophies/cup.svg",name:"冠军奖杯示意"};
}
function trophyMarkup(title, decorative = true) {
  const art = trophyArt(title);
  return `<img class="cup-art" src="${art.image}" alt="${decorative ? "" : art.name}">`;
}
const displayTitle = t => `<button type="button" class="trophy-tile" data-title="${t.id}" data-surface="${t.surface}" aria-label="${t.year} 年 ${t.event}，${t.surface}">${trophyMarkup(t)}<span>${t.event}</span></button>`;
if (get("vault")) {
  get("title-year").innerHTML = '<option value="">所有年份</option>' + [...new Set(data.championships.map(t => t.year))].map(y => `<option>${y}</option>`).join("");
  get("title-filters").innerHTML = filters(titleCategories,titleFilter);
  function clearEventFilter() {
    titleEvent = "";
    if (location.hash.startsWith("#event/")) {
      const filterHash = titleFilter === "all" ? "#vault" : "#vault?" + titleFilter;
      history.replaceState(null, "", location.pathname + location.search + filterHash);
    }
  }

  function renderTitles(rebuild = false) {
    const selectedYear = get("title-year").value;
    const titles = data.championships.filter(t =>
      (!selectedYear || t.year === Number(selectedYear)) && (!titleEvent || t.event === titleEvent) &&
      (titleFilter === "all" || (titleFilter === "major" ? t.major : t.surface === surfaces[titleFilter])));
    if (!titles.some(t => t.id === titleId)) titleId = titles.at(-1)?.id;
    if (rebuild) {
      const years = new Map();
      for (const title of titles) {
        if (!years.has(title.year)) years.set(title.year, []);
        years.get(title.year).push(title);
      }
      get("title-wall").innerHTML = years.size ? [...years].reverse().map(([year, items]) =>
        `<div class="shelf"><h3>${year}<small>${items.length} 冠</small></h3><div class="shelf-items">${items.map(displayTitle).join("")}</div></div>`).join("") :
        '<p class="empty">这一年没有符合条件的冠军。</p>';
    }
    get("title-filters").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === titleFilter));
    get("title-wall").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.title === titleId));
    get("title-count").innerHTML = (titleEvent ? `${titleEvent} · <button id="clear-event" type="button" class="inline">清除赛事筛选</button> · ` : "") + `显示 ${titles.length} 项冠军`;
    get("clear-event")?.addEventListener("click", () => {
      clearEventFilter();
      renderTitles(true);
      get("title-filters").querySelector('[aria-pressed="true"]').focus();
    });
    const t = titles.find(t => t.id === titleId);
    const art = t && trophyArt(t);
    get("title-detail").innerHTML = t ? `<div class="exhibit-art">${trophyMarkup(t,false)}<span class="exhibit-year" aria-hidden="true">${t.year}</span></div><div class="exhibit-body"><div class="eyebrow">${t.year} / ${t.surface}${t.major ? " / 大满贯" : ""}</div>
      <h3>${t.event}</h3><p class="muted">${t.en} · ${art.name}</p>${t.note ? `<p>${t.note}</p>` : ""}
      ${t.major ? `<a class="quiet" href="${titlePathUrl(t.id)}">看完整夺冠路径 ↗</a>` : ""}
      ${t.match ? matchLink(t.match,"看决赛比分与故事") : ""}
      ${data.photos.some(photo => photo.titleId === t.id) ? `<a class="quiet" href="gallery/#photo/${data.photos.find(photo => photo.titleId === t.id).id}">看本场夺冠照片 ↗</a>` : ""}
      <div class="sources">${art.source ? link(["奖杯图 · "+art.credit,art.source])+link([art.license,art.licenseUrl]) : ""}${link(["ATP · 冠军资料",t.source])}${link(["ATP · 当季赛果档案",t.results])}</div></div>` : "";
    get("title-detail").hidden = !t;
  }
  get("title-filters").addEventListener("click", e => {
    if (!e.target.dataset.filter) return;
    titleFilter = e.target.dataset.filter;
    clearEventFilter();
    renderTitles(true);
  });
  get("title-year").addEventListener("change", () => renderTitles(true));
  get("title-wall").addEventListener("click", e => {
    const button = e.target.closest("[data-title]");
    if (!button) return;
    titleId = button.dataset.title;
    renderTitles();
    if (matchMedia("(max-width: 740px)").matches) get("title-detail").scrollIntoView({block:"nearest"});
  });
  get("vault-sources").innerHTML = [link(["ATP · 完整冠军档案",data.championshipSources.archive]),link(["ATP · 赛事年鉴",data.championshipSources.guide])].join("");
  get("other-titles").innerHTML = data.honours.map(h =>
    `<article><h3>${h.name}</h3><p>${h.text}</p><div class="sources">${h.sources.map(link).join("")}</div></article>`).join("") + `<ul class="doubles-list">${data.doubles.map(t =>
    `<li><span>${t.year}</span><strong>${t.event}</strong><span>${t.partner}</span>${link(["赛果",t.source])}</li>`).join("")}</ul>`;
  renderTitles(true);
  data.photosReady?.then(() => renderTitles());
}

function showHash() {
  const hash = location.hash.slice(1);
  if (get("career") && /^(match|milestone)\//.test(hash)) {
    const id = hash.split("/")[1];
    if (!matchesForPage.some(m => m.id === id)) return;
    matchId = id;
    matchFilter = "全部";
    renderMatches(true);
    positionSelectedMatch();
    get("match-list").querySelector('[aria-pressed="true"]').focus({preventScroll:true});
    get("career").scrollIntoView();
  } else if (get("vault") && (/^(title|event|season)\//.test(hash) || /^vault\?(major|clay|hard|grass)$/.test(hash))) {
    if (hash.startsWith("season/")) {
      const year = Number(hash.slice(7));
      if (!data.championships.some(title => title.year === year)) return;
      titleFilter = "all";
      titleEvent = "";
      get("title-year").value = year;
    } else if (hash.startsWith("event/")) {
      let eventName;
      try {
        eventName = decodeURIComponent(hash.slice(6));
      } catch {
        return;
      }
      const tournament = data.championships.find(title => title.event === eventName);
      if (!tournament) return;
      titleEvent = tournament.event;
      titleFilter = data.clay.events.some(([name]) => name === titleEvent) ? "clay" : "all";
      get("title-year").value = "";
    } else if (hash.startsWith("title/")) {
      const title = data.championships.find(t => t.id === hash.slice(6));
      if (!title) return;
      titleId = title.id;
      titleFilter = "all";
      titleEvent = "";
      get("title-year").value = title.year;
    } else {
      titleFilter = hash.slice("vault?".length);
      titleEvent = "";
      get("title-year").value = "";
    }
    renderTitles(true);
    get("vault").scrollIntoView();
  }
}
window.addEventListener("hashchange", showHash);
showHash();
