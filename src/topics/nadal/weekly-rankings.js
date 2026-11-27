(() => {
  const yearPicker = get("ranking-year");
  const status = get("ranking-status");
  const chart = get("ranking-chart");
  const slider = get("ranking-week");
  const output = get("ranking-selection");
  const table = get("ranking-table-details");
  const ctx = chart.getContext("2d");
  const format = new Intl.NumberFormat("zh-CN");
  const weekMs = 7 * 86400000;
  const padding = {left:48,right:18,top:20,bottom:26};

  fetch("weekly-rankings.json").then(response => {
    if (!response.ok) throw Error("Rankings unavailable");
    return response.json();
  }).then(({rankings,attribution,source,license,licenseUrl}) => {
    const points = rankings.map(([date,rank,score],index) => ({
      date,rank,score,time:Date.parse(date),delta:index ? rankings[index-1][1]-rank : null
    }));
    const years = [...new Set(points.map(point => point.date.slice(0,4)))];
    let visible = points;
    let selected = 0;
    const deltaText = delta => delta === null ? "首条记录" :
      delta === 0 ? "持平" : (delta > 0 ? "上升 " : "下降 ") + Math.abs(delta) + " 位";

    yearPicker.replaceChildren(new Option("生涯总览",""), ...years.map(year => new Option(year+" 年",year)));
    yearPicker.disabled = false;
    status.textContent = `${points.length.toLocaleString()} 条榜单记录 · ${points[0].date} 至 ${points.at(-1).date}`;
    get("ranking-view").hidden = false;
    get("ranking-sources").innerHTML = [
      [attribution+" · 单打排名历史",source],[license,licenseUrl],
      ["ATP · 历任世界第一","https://www.atptour.com/en/rankings/former-no-1s"],
      ["ATP · 2020 排名冻结规则","https://www.atptour.com/-/media/files/rulebook/2020/2020-atp-rulebook_25aug.pdf"]
    ].map(link).join("");

    function plot() {
      if (!ctx) return;
      const {width,height} = chart.getBoundingClientRect();
      if (width <= padding.left + padding.right || height === 0) return;
      const scale = devicePixelRatio || 1;
      chart.width = Math.round(width * scale);
      chart.height = Math.round(height * scale);
      ctx.setTransform(scale,0,0,scale,0,0);
      const start = visible[0].time;
      const end = visible.at(-1).time;
      const maxRank = Math.max(...visible.map(point => point.rank));
      const ticks = [1,2,5,10,20,50,100,200,500,1000,2000];
      const limit = ticks.find(rank => rank >= Math.max(5,maxRank)) ?? maxRank;
      const x = point => padding.left + (point.time-start)/(end-start || weekMs)*(width-padding.left-padding.right);
      const y = rank => padding.top + Math.log(rank)/Math.log(limit)*(height-padding.top-padding.bottom);
      ctx.font = "12px system-ui";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#d8b797";
      const markers = limit > 50 ? [1,5,10,50,100,500,1000,2000] : ticks;
      for (const rank of markers.filter(rank => rank <= limit)) {
        ctx.fillText(String(rank),6,y(rank));
        ctx.strokeStyle = "#e3bb9533";
        ctx.beginPath();
        ctx.moveTo(padding.left,y(rank));
        ctx.lineTo(width-padding.right,y(rank));
        ctx.stroke();
      }
      ctx.strokeStyle = "#eaa87b";
      ctx.lineWidth = 1.8;
      for (let i=1;i<visible.length;i++) {
        const previous = visible[i-1];
        const point = visible[i];
        ctx.setLineDash(point.time-previous.time > weekMs ? [3,4] : []);
        ctx.beginPath();
        ctx.moveTo(x(previous),y(previous.rank));
        ctx.lineTo(x(point),y(point.rank));
        ctx.stroke();
      }
      ctx.setLineDash([]);
      const point = visible[selected];
      ctx.fillStyle = "#ffe2c5";
      ctx.beginPath();
      ctx.arc(x(point),y(point.rank),5,0,Math.PI*2);
      ctx.fill();
      ctx.font = "11px system-ui";
      if (yearPicker.value) {
        ctx.fillText(visible[0].date.slice(5),padding.left,height-11);
        ctx.textAlign = "right";
        ctx.fillText(visible.at(-1).date.slice(5),width-padding.right,height-11);
      } else {
        const labelYears = width < 480 ? ["2002","2008","2014","2020"] : ["2002","2005","2008","2011","2014","2017","2020","2023"];
        for (const year of labelYears) {
          const tick = x({time:Date.UTC(Number(year),0,1)});
          if (tick < width-padding.right-15) ctx.fillText(year,tick,height-11);
        }
      }
    }

    function showPoint(index) {
      selected = index;
      slider.value = String(index);
      const {date,rank,score,delta} = visible[index];
      const description = `${date} · 第 ${rank} 名 · ${deltaText(delta)}${score == null ? "" : " · "+format.format(score)+" 分"}`;
      output.textContent = description;
      slider.setAttribute("aria-valuetext",description);
      plot();
    }

    function fillTable() {
      if (!table.open) return;
      get("ranking-rows").innerHTML = [...visible].reverse().map(({date,rank,score,delta}) =>
        `<tr><th scope="row"><time datetime="${date}">${date}</time></th><td>${rank}</td><td>${deltaText(delta)}</td><td>${score == null ? "—" : format.format(score)}</td></tr>`
      ).join("");
    }

    function selectYear() {
      const year = yearPicker.value;
      visible = year ? points.filter(point => point.date.startsWith(year)) : points;
      slider.max = String(visible.length-1);
      slider.disabled = visible.length === 1;
      showPoint(year ? 0 : points.findIndex(point => point.rank === 1));
      fillTable();
    }

    yearPicker.addEventListener("change",selectYear);
    slider.addEventListener("input",() => showPoint(Number(slider.value)));
    table.addEventListener("toggle",fillTable);
    chart.addEventListener("click",event => {
      const bounds = chart.getBoundingClientRect();
      const duration = visible.at(-1).time - visible[0].time;
      const time = visible[0].time + duration*(event.clientX-bounds.left-padding.left)/(bounds.width-padding.left-padding.right);
      const closest = visible.reduce((best,point,i) =>
        Math.abs(point.time-time) < Math.abs(visible[best].time-time) ? i : best,0);
      showPoint(closest);
    });
    new ResizeObserver(plot).observe(chart);
    selectYear();
  }).catch(() => {
    status.textContent = "排名档案暂时无法加载。";
  });
})();
