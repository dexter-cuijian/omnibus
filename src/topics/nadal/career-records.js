(() => {
  const stats = data.careerRecords;
  const archive = data.championshipSources.archive;
  const matches = data.clay.wins + data.clay.losses;
  const clayRate = (100 * data.clay.wins / matches).toFixed(1);
  const highlights = [
    [data.career.titles,"巡回赛级单打冠军","gallery/","浏览冠军展馆"],
    [data.career.majors,"大满贯男单冠军","gallery/#vault?major","浏览大满贯奖杯"],
    [stats.masters,"大师赛单打冠军",stats.sources.masters,"ATP 大师赛记录"]
  ];
  get("record-highlights").innerHTML = highlights.map(([number,label,url,action]) =>
    `<article><strong>${number}</strong><h3>${label}</h3><a class="quiet" href="${url}">${action} ↗</a></article>`
  ).join("");
  const totals = new Map();
  for (const title of data.championships) {
    totals.set(title.year, (totals.get(title.year) ?? 0) + 1);
  }
  const peak = Math.max(...totals.values());
  get("record-seasons").innerHTML = [...totals].map(([year,count]) =>
    `<li><a href="gallery/#season/${year}" aria-label="${year} 年，${count} 冠，查看赛事">
      <time datetime="${year}">${year}</time><span class="season-bar" style="--length:${(100*count/peak).toFixed(1)}%" aria-hidden="true"></span><strong>${count} 冠</strong>
    </a></li>`
  ).join("");
  get("record-title-sources").innerHTML = [link(["ATP · 历年冠军档案",archive]),link(["ATP · 生涯回顾",stats.sources.retirement])].join("");

  const groups = [
    {
      name:"世界排名",
      rows:[
        [`${stats.noOneWeeks} 周`,"累计排名世界第一"],
        [`${stats.topTenWeeks} 周`,"连续位列世界前十"],
        [`${stats.yearEndNoOne.length} 次`,"年终世界第一",stats.yearEndNoOne.join("、")]
      ],
      links:[["ATP · 世界第一生涯",stats.sources.ranking],["ATP · 球员资料",data.career.source]]
    },
    {
      name:"红土与法网",
      rows:[
        [`${data.clay.titles} 冠`,"红土单打冠军"],
        [`${data.clay.streak} 场`,"红土单打连胜","2005–2007"],
        [`${clayRate}%`,"红土单打胜率",`${data.clay.wins} 胜 ${data.clay.losses} 负`],
        [`${data.paris.wins}–${data.paris.losses}`,"法网男单胜负",`${data.paris.years.length} 次夺冠`]
      ],
      links:[["ATP · 红土纪录",stats.sources.clay],["法网 · 生涯数据",data.paris.source]]
    },
    {
      name:"奥运成就",
      rows:[
        ["2008","北京奥运会男单金牌"],
        ["2016","里约奥运会男双金牌","搭档马克·洛佩斯"]
      ],
      links:[["ATP · 生涯回顾",stats.sources.retirement],["戴维斯杯 · 里约夺金回顾",stats.sources.olympicDoubles]]
    }
  ];
  get("record-details").innerHTML = groups.map(group =>
    `<article><h4>${group.name}</h4><dl>${group.rows.map(([value,label,note]) =>
      `<div><dt>${label}</dt><dd><strong>${value}</strong>${note ? `<small>${note}</small>` : ""}</dd></div>`
    ).join("")}</dl><div class="sources">${group.links.map(link).join("")}</div></article>`
  ).join("");
})();
