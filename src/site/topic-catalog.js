const europeanHistoryNavigation = [
  ['', '首页'], ['timeline/', '时间线'], ['people/', '人物'], ['documents/', '文献']
];

const omnibusTopics = [
  {
    id: 'chronicle', path: 'chronicle/', defaultHash: '#/chronicle/overview',
    sections: {
      timeline: ['#/exhibit', '#/house', '#/monarch', '#/event'],
      compare: ['#/compare', '#/henry'],
      map: ['#/map'],
      'wars-of-the-roses': ['#/map/wars-of-the-roses'],
      'norman-1066': ['#/map/norman-1066'],
      relations: ['#/relations'],
      portraits: ['#/gallery'],
      museum: ['#/walk']
    },
    title: '王冠纪年', titleId: 'cover-title',
    copy: '英国君王图谱 <span aria-hidden="true">·</span> 公元 43 年至今',
    icon: 'assets/crown.svg', image: 'assets/westminster-photochrom.webp',
    mobileImage: 'assets/westminster-cover-mobile.webp',
    alt: '约 1890 年的伦敦威斯敏斯特宫与街景',
    credit: ['威斯敏斯特宫 · 约 1890 年 · 美国国会图书馆','https://commons.wikimedia.org/wiki/File:Houses_of_Parliament,_London,_England_LCCN92518894.jpg']
  },
  {
    id: 'macondo', path: 'macondo/', defaultHash: '#/macondo/overview',
    sections: {
      tree: ['#/macondo', '#/macondo/section/tree'],
      names: ['#/macondo/section/names'],
      events: ['#/macondo/section/events', '#/macondo/event'],
      generations: ['#/macondo/section/generations'],
      background: ['#/macondo/section/background']
    },
    title: '百年孤独', titleId: 'cover-macondo-title', original: 'Cien años de soledad', originalLanguage: 'es',
    copy: '从马孔多的建立，读到布恩迪亚家族第七代。', icon: 'assets/macondo-butterfly.svg',
    image: 'assets/honda-panorama-cover.webp',
    mobileImage: 'assets/honda-panorama-cover-mobile.webp',
    alt: '俯瞰哥伦比亚托利马省翁达的屋顶、群山和马格达莱纳河',
    credit: ['翁达全景 · Philipp Weigell · CC BY 3.0 · 裁切与缩放','https://commons.wikimedia.org/wiki/File:Honda_(Panorama).jpg','https://creativecommons.org/licenses/by/3.0/'],
    localCover: {
      image: 'assets/macondo-local/macondo-town.webp',
      alt: '哥伦比亚剧集搭建的马孔多街道、广场与树木',
      credit: ['马孔多布景 · Vogue Taiwan 刊载','https://www.vogue.com.tw/article/lugares-donde-se-grabo-cien-anos-de-soledad-netflix']
    }
  },
  {
    id: 'nadal', path: 'nadal/',
    title: '纳达尔', titleId: 'cover-nadal-title', language: 'zh-CN',
    navigation: [
      ['', '首页'], ['career/', '时间线'], ['classics/', '经典比赛'], ['paris/', '法网'],
      ['clay/', '红土'], ['rivals/', '宿敌'], ['records/', '生涯纪录'], ['gallery/', '冠军展馆']
    ],
    copy: '红土之王 <span aria-hidden="true">·</span> 生涯时间线、经典对决与冠军展馆',
    icon: 'nadal/assets/nadal-bull.png', image: 'nadal/assets/nadal-paris-2006-cover.jpg',
    mobileImage: 'nadal/assets/nadal-cover-mobile.webp',
    alt: '纳达尔捧着 2006 年法网冠军奖杯',
    credit: ['法网 2006 · Sylvain Weber · CC BY-SA 2.0','https://commons.wikimedia.org/wiki/File:Nadal_photographi%C3%A9.jpg','https://creativecommons.org/licenses/by-sa/2.0/'],
    localCover: {
      image: 'nadal/assets/local-preview/paris-2019-trophy.jpg?v=2',
      alt: '纳达尔捧着 2019 年法网冠军奖杯竖起拇指',
      credit: ['法网 2019 · Corinne Dubreuil / FFT','https://www.rolandgarros.com/en-us/photo-gallery/gallery-12-years-of-rafa-nadal-rg-wins']
    }
  },
  {
    id: 'france', path: 'france/', title: '王权之后', titleId: 'cover-france-title',
    navigation: europeanHistoryNavigation, language: 'zh-CN',
    copy: '法国 · 从王朝、革命与帝国读到共和国。',
    icon: 'france/assets/fleur-de-lis.svg', image: 'france/assets/bastille.webp',
    alt: '让-皮埃尔·乌埃尔描绘的巴士底狱攻占场景',
    credit: ['让-皮埃尔·乌埃尔 · 巴士底狱攻占图 · 公有领域','https://commons.wikimedia.org/wiki/File:Prise_de_la_Bastille.jpg']
  },
  {
    id: 'germany', path: 'germany/', title: '边界两侧', titleId: 'cover-germany-title',
    navigation: europeanHistoryNavigation, language: 'zh-CN',
    copy: '德国 · 从诸邦与帝国读到分裂与再统一。',
    icon: 'germany/assets/brandenburg-gate.svg', image: 'germany/assets/checkpoint.webp',
    alt: '1989 年柏林查理检查站附近的街景',
    credit: ['Frits Wiarda · 查理检查站 · CC BY-SA 3.0','https://commons.wikimedia.org/wiki/File:891119b_berlin_checkpoint_charlie_grenzuebergang.jpg','https://creativecommons.org/licenses/by-sa/3.0/']
  },
  {
    id: 'spain', path: 'spain/', title: '王冠与两岸', titleId: 'cover-spain-title',
    navigation: europeanHistoryNavigation, language: 'zh-CN',
    copy: '西班牙 · 王冠联合、跨洋帝国与现代自治。',
    icon: 'spain/assets/atlantic-sail.svg', image: 'spain/assets/alhambra.webp',
    mobileImage: 'spain/assets/alhambra-mobile.webp',
    alt: '格拉纳达阿尔罕布拉宫与远处的内华达山脉',
    credit: ['Photoglob Company · 格拉纳达阿尔罕布拉宫 · 美国国会图书馆','https://www.loc.gov/pictures/item/2017660753/']
  },
  {
    id: 'italy', path: 'italy/', title: '从城邦到共和国', titleId: 'cover-italy-title',
    navigation: europeanHistoryNavigation, language: 'zh-CN',
    copy: '意大利 · 半岛诸邦、统一建国与共和国诞生。',
    icon: 'italy/assets/city-tower.svg', image: 'italy/assets/venice.webp',
    mobileImage: 'italy/assets/venice-mobile.webp',
    alt: '卡纳莱托画中的威尼斯大运河，远处是里亚托桥',
    credit: ['卡纳莱托 · 《威尼斯大运河，南望里亚托桥》 · 大都会艺术博物馆','https://www.metmuseum.org/art/collection/search/438100']
  },
  {
    id: "watergate", path: "watergate/", title: "水门案卷", titleId: "cover-watergate-title",
    navigation: [["", "首页"], ["timeline/", "案卷时间线"]], language: 'zh-CN',
    copy: "水门事件 · 从闯入、公开听证读到总统录音和特赦。", icon: "watergate/assets/mark.svg",
    image: "watergate/assets/cover.webp", mobileImage: "watergate/assets/cover-mobile.webp",
    alt: "尼克松辞职信",
    credit: ["尼克松辞职信 · Richard Nixon / U.S. National Archives · 公有领域 · 缩放与页面裁切", "https://commons.wikimedia.org/wiki/File:Letter_of_Resignation_of_Richard_M._Nixon%2C_1974.jpg"]
  },
  {
    id: "titanic", path: "titanic/", title: "冰海余波", titleId: "cover-titanic-title",
    navigation: [["", "首页"], ["voyage/", "航程与调查"]], language: 'zh-CN',
    copy: "泰坦尼克号 · 从首航、获救者证词读到海难调查。", icon: "titanic/assets/mark.svg",
    image: "titanic/assets/cover.webp", mobileImage: "titanic/assets/cover-mobile.webp",
    alt: "泰坦尼克号启航",
    credit: ["泰坦尼克号启航 · Photographer unknown · 公有领域 · 缩放与页面裁切", "https://commons.wikimedia.org/wiki/File:1912_Titanic_Departure.jpg"]
  },
  {
    id: "rome", path: "rome/", title: "元老院之后", titleId: "cover-rome-title",
    navigation: [["", "首页"], ["collections/", "藏品对读"]], language: 'zh-CN',
    copy: "古罗马 · 从内战钱币与大理石肖像读到元首制。", icon: "rome/assets/mark.svg",
    image: "rome/assets/cover.webp", mobileImage: "rome/assets/cover-mobile.webp",
    alt: "奥古斯都大理石肖像",
    credit: ["奥古斯都大理石肖像 · The Metropolitan Museum of Art, 07.286.115 · CC0 · 缩放与页面裁切", "https://www.metmuseum.org/art/collection/search/247993", "https://creativecommons.org/publicdomain/zero/1.0/"]
  },
  {
    id: "cuba", path: "cuba/", title: "十三天", titleId: "cover-cuba-title",
    navigation: [["", "首页"], ["days/", "逐日档案"]], language: 'zh-CN',
    copy: "古巴导弹危机 · 按日期对读三方档案与公开声明。", icon: "cuba/assets/mark.svg",
    image: "cuba/assets/cover.webp", mobileImage: "cuba/assets/cover-mobile.webp",
    alt: "圣克里斯托瓦尔航拍，1962 年 11 月 1 日",
    credit: ["圣克里斯托瓦尔航拍，1962 年 11 月 1 日 · U.S. Air Force · 公有领域 · 缩放与页面裁切", "https://commons.wikimedia.org/wiki/File:Cubacrisis_01_Nov_1962.jpg"]
  },
  {
    id: "senna", path: "senna/", title: "发车灯熄灭", titleId: "cover-senna-title",
    navigation: [["", "首页"], ["seasons/", "冠军赛季"]], language: 'zh-CN',
    copy: "塞纳 · 三个冠军赛季与改变职业生涯的比赛。", icon: "senna/assets/mark.svg",
    image: "senna/assets/cover.webp", mobileImage: "senna/assets/cover-mobile.webp",
    alt: "塞纳在 1991 年美国大奖赛",
    credit: ["塞纳在 1991 年美国大奖赛 · Stuart Seeger · CC BY 2.0 · 缩放与页面裁切", "https://commons.wikimedia.org/wiki/File:Ayrton_Senna_1991_USA.jpg", "https://creativecommons.org/licenses/by/2.0/"]
  },
  {
    id: "silk", path: "silk/", title: "长安向西", titleId: "cover-silk-title",
    navigation: [["", "首页"], ["routes/", "地点与书信"]], language: 'zh-CN',
    copy: "丝绸之路 · 沿长安—天山廊道读遗址、驿路和粟特书信。", icon: "silk/assets/mark.svg",
    image: "silk/assets/cover.webp", mobileImage: "silk/assets/cover-mobile.webp",
    alt: "交河故城",
    credit: ["交河故城 · Radosław Botev / Fundacja Nomos · CC BY 3.0 PL · 缩放与页面裁切", "https://commons.wikimedia.org/wiki/File:Jiaohe_ruins_%281%29.jpg", "https://creativecommons.org/licenses/by/3.0/pl/"]
  }
];

function landingTopic() {
  const id = new URLSearchParams(location.search).get('topic');
  return omnibusTopics.find(topic => topic.id === id);
}

const topicSections = omnibusTopics.flatMap(topic => {
  const sections = Object.entries(topic.sections || {}).map(([slug,routes]) => ({path: topic.path + slug + '/', routes}));
  if (topic.defaultHash && !sections.some(({routes}) => routes.includes(topic.defaultHash))) {
    sections.push({path:topic.path,routes:[topic.defaultHash]});
  }
  return sections;
});

function topicRouteUrl(hash, base = document.baseURI) {
  if (hash === '#/') return new URL('./', base).href;
  let section;
  let matchedRoute = '';
  for (const candidate of topicSections) {
    for (const route of candidate.routes) {
      if (route.length > matchedRoute.length && (hash === route || hash.startsWith(route + '/'))) {
        section = candidate;
        matchedRoute = route;
      }
    }
  }
  if (!section) return new URL(hash, base).href;
  const url = new URL(section.path, base);
  if (hash !== section.routes[0] && hash !== '#/macondo/section/tree') url.hash = hash;
  return url.href;
}

function goToTopicRoute(hash) {
  location.assign(topicRouteUrl(hash));
}

if (typeof module !== 'undefined') module.exports = omnibusTopics;
