// Events within a season are listed alphabetically in the interface.
(() => {
  const seasons = {
    2004:"so",
    2005:"aq ba be bs cs d05 mc mo pa ro st",
    2006:"ba du mc pa ro",
    2007:"ba iw mc pa ro st",
    2008:"ba bj ca08 ha mc pa qu wi",
    2009:"ao ba iw mc ro",
    2010:"md mc pa ro tk us wi",
    2011:"ba mc pa",
    2012:"ba mc pa ro",
    2013:"aq ba ci iw md mc13 pa ro sp us",
    2014:"do md pa ri",
    2015:"bu ha sg",
    2016:"ba mc",
    2017:"ba be mc md pa us",
    2018:"ba ca08 mc pa ro",
    2019:"mc13 pa ro us",
    2020:"aq pa",
    2021:"ba ro",
    2022:"ao aq me pa"
  };
  const events = {
    so:["索波特","Sopot","红土"], aq:["阿卡普尔科","Acapulco","硬地"], ba:["巴塞罗那","Barcelona","红土"],
    be:["北京·中国公开赛","Beijing","硬地"], bs:["博斯塔德","Båstad","红土"], cs:["科斯塔杜绍伊皮","Costa do Sauipe","红土"],
    d05:["马德里","Madrid","硬地"], mc:["蒙特卡洛","Monte-Carlo","红土"], mo:["加拿大·蒙特利尔","Montreal","硬地"],
    pa:["法国公开赛","Roland-Garros","红土"], ro:["罗马","Rome","红土"], st:["斯图加特","Stuttgart","红土"],
    du:["迪拜","Dubai","硬地"], iw:["印第安维尔斯","Indian Wells","硬地"], bj:["北京奥运会男单","Beijing Olympics","硬地"],
    ca08:["加拿大·多伦多","Toronto","硬地"], ha:["汉堡","Hamburg","红土"], qu:["女王俱乐部","Queen’s Club","草地"],
    wi:["温布尔登","Wimbledon","草地"], ao:["澳大利亚公开赛","Australian Open","硬地"], md:["马德里","Madrid","红土"],
    tk:["东京","Tokyo","硬地"], us:["美国公开赛","US Open","硬地"], ci:["辛辛那提","Cincinnati","硬地"],
    mc13:["加拿大·蒙特利尔","Montreal","硬地"], sp:["圣保罗","São Paulo","红土"], do:["多哈","Doha","硬地"],
    ri:["里约热内卢公开赛","Rio de Janeiro","红土"], bu:["布宜诺斯艾利斯","Buenos Aires","红土"],
    sg:["斯图加特","Stuttgart","草地"], me:["墨尔本夏季系列赛","Melbourne Summer Set","硬地"]
  };
  const archive = "https://www.atptour.com/es/players/rafael-nadal/n409/titles-and-finals";
  const guide = "https://www.atptour.com/-/media/files/media-guide/2020/2020-atp-media-guide-player-bios-l-to-q.pdf";
  const majorCodes = ["ao","pa","wi","us"];
  const matches = {
    "2004-so":"sopot-2004", "2013-iw":"indian-wells-2013", "2005-pa":"rg-2005", "2006-pa":"rg-2006", "2008-wi":"wimbledon-2008", "2010-us":"us-open-2010", "2017-pa":"rg-2017",
    "2010-wi":"wimbledon-2010", "2017-us":"us-open-2017",
    "2005-d05":"madrid-2005", "2006-ro":"rome-2006",
    "2021-ba":"barcelona-2021", "2022-ao":"ao-2022", "2022-pa":"rg-2022"
  };

  window.nadalData.championshipSources = { archive, guide };
  window.nadalData.championships = Object.entries(seasons).flatMap(([year, codes]) =>
    codes.split(" ").map(code => {
      const [event, en, standardSurface] = events[code];
      const surface = code === "aq" && Number(year) < 2014 ? "红土" : standardSurface;
      const id = year + "-" + code;
      return {
        id, year:Number(year), event, en, surface, major:majorCodes.includes(code), match:matches[id] ?? null,
        note:code === "d05" ? "室内硬地。纳达尔的另外四座马德里冠军来自红土赛场。" :
          code === "bj" ? "这是北京奥运会男单金牌，也计入 ATP 巡回赛级单打冠军总数。" : null,
        source:Number(year) < 2020 ? guide : archive,
        results:"https://www.atptour.com/en/scores/results-archive?year=" + year
      };
    }).sort((a,b) => a.en.localeCompare(b.en))
  );
})();

window.nadalData.honours = [
  {name:"双打 · 11 冠",text:"包括 2016 年里约奥运会男双金牌，与马克·洛佩斯搭档。",sources:[["ATP · 双打统计","https://www.atptour.com/-/media/files/media-guide/2020/2020-atp-media-guide-player-bios-l-to-q.pdf#page=107"],["戴维斯杯 · 里约男双回顾","https://www.daviscup.com/es/noticias/marc-lopez-el-tenista-que-se-bano-en-oro-en-rio-2016"]]},
  {name:"戴维斯杯 · 5 个夺冠赛季",text:"西班牙在纳达尔参赛的 2004、2008、2009、2011、2019 年夺冠。2008 年他未出战决赛，ITF 退役报道将其个人冠军记为 4 次。",sources:[["戴维斯杯 · 历届冠军","https://www.daviscup.com/en/previous-champions"],["戴维斯杯 · 纳达尔参赛回顾","https://legacy-daviscup.itftennis.com/en/news/334897.aspx"],["ITF · 个人冠军统计","https://www.itftennis.com/en/news-and-media/articles/end-of-an-era-nadal-to-retire-at-this-year-s-davis-cup-final-8/"]]}
];

window.nadalData.doubles = [
  [2003,"乌马格","Álex López Morón"],[2004,"金奈","Tommy Robredo"],[2005,"多哈","Albert Costa"],
  [2008,"蒙特卡洛","Tommy Robredo"],[2009,"多哈","Marc López"],[2010,"印第安维尔斯","Marc López"],
  [2011,"多哈","Marc López"],[2012,"印第安维尔斯","Marc López"],[2015,"多哈","Juan Mónaco"],
  [2016,"里约奥运会男双","Marc López"],[2016,"北京·中国公开赛","Pablo Carreño Busta"]
].map(([year,event,partner]) => ({
  year,event,partner,source:event === "里约奥运会男双" ?
    "https://www.daviscup.com/es/noticias/marc-lopez-el-tenista-que-se-bano-en-oro-en-rio-2016" :
    "https://www.atptour.com/en/scores/results-archive?year=" + year
}));
