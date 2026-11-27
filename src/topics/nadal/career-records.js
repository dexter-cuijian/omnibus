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
  const {seasons,tournaments,source} = data.majorHistory;
  const majorTable = document.querySelector(".major-table");
  const winningSeasons = get("major-winning-seasons");
  const results = {
    W:"冠军", F:"亚军", SF:"四强", QF:"八强",
    "4R":"第四轮", "3R":"第三轮", "2R":"第二轮", "1R":"首轮",
    "3R-WO":"第三轮退赛", "SF-WO":"半决赛退赛", "-":"未参赛", X:"停办"
  };
  const starts = seasons.flatMap(({results}) => results).filter(result => result !== "-" && result !== "X").length;
  const wins = tournaments.reduce((sum, tournament) => sum + tournament.wins,0);
  const losses = tournaments.reduce((sum, tournament) => sum + tournament.losses,0);
  get("major-history-summary").textContent = `2003–2024 年 · ${starts} 次参赛 · ${wins} 胜 ${losses} 负`;
  majorTable.tHead.innerHTML = `<tr><th scope="col">年份</th>${tournaments.map(tournament =>
    `<th scope="col">${tournament.name}<small>${tournament.wins}–${tournament.losses}</small></th>`
  ).join("")}</tr>`;

  function showMajorSeasons() {
    const visible = winningSeasons.checked ? seasons.filter(season => season.results.some(code => code.startsWith("W"))) : seasons;
    majorTable.tBodies[0].innerHTML = visible.map(({year,results: roundCodes}) =>
      `<tr><th scope="row">${year}</th>${roundCodes.map((code,index) => {
        const tournament = tournaments[index];
        if (!code.startsWith("W")) return `<td data-result="${code}">${results[code]}</td>`;
        const url = titlePathUrl(`${year}-${tournament.code}`);
        return `<td data-result="W"><a href="${url}" aria-label="${year} 年${tournament.name}冠军">${results[code]} <span aria-hidden="true">↗</span></a></td>`;
      }).join("")}</tr>`
    ).join("");
  }

  winningSeasons.addEventListener("change",showMajorSeasons);
  showMajorSeasons();
  get("major-history-sources").innerHTML = [
    ["ATP · 生涯总战绩",source],
    ["美网 · 2019 年第二轮弃权记录","https://www.usopen.org/en_US/news/articles/2019-08-31/2019-08-31_key_matches_rafael_nadal_vs_hyeon_chung.html"],
    ...tournaments.map(tournament => [tournament.name + " · 官方档案",tournament.source])
  ].map(link).join("");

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
