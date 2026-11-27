(() => {
  const archive = get("rival-archive");
  const controls = {
    year:get("rival-year"),
    surface:get("rival-surface"),
    result:get("rival-result"),
    order:get("rival-order")
  };
  let opponent = null;
  let opener = null;

  function renderRows() {
    const records = data.rivalArchive[opponent.id].matches;
    const matches = records.filter(([year,,surface,,won]) =>
      (!controls.year.value || year === Number(controls.year.value)) &&
      (!controls.surface.value || surface.endsWith(controls.surface.value)) &&
      (!controls.result.value || won === (controls.result.value === "win"))
    );
    if (controls.order.value === "newest") matches.reverse();

    get("rival-count").textContent = `显示 ${matches.length} / ${records.length} 场`;
    get("rival-empty").hidden = matches.length > 0;
    archive.querySelector(".archive-table-wrap").hidden = !matches.length;
    get("rival-rows").innerHTML = matches.map(([year,event,surface,round,won,score,retired,story]) =>
      `<tr>
        <td class="archive-year">${year}</td>
        <th scope="row" class="archive-event">${event}${story ? `<small>${matchLink(story,"比赛回顾")}</small>` : ""}</th>
        <td class="archive-surface">${surface}</td><td class="archive-round">${round}</td>
        <td class="archive-result"><span class="match-outcome ${won ? "outcome-win" : "outcome-loss"}">${won ? "纳达尔胜" : "纳达尔负"}</span></td>
        <td class="archive-score">${score.split(" / ").map(set => `<span>${set}</span>`).join("")}${retired ? '<small>对手退赛</small>' : ""}</td>
      </tr>`
    ).join("");
  }

  function syncButtons() {
    get("rival-cards").querySelectorAll("[data-rival]").forEach(button => {
      button.setAttribute("aria-expanded", button.dataset.rival === opponent?.id);
    });
  }

  function closeArchive() {
    archive.hidden = true;
    opponent = null;
    syncButtons();
    opener?.focus();
  }

  function openArchive(button) {
    opponent = data.rivalries.find(rival => rival.id === button.dataset.rival);
    opener = button;
    const {matches,sources} = data.rivalArchive[opponent.id];
    const years = [...new Set(matches.map(([year]) => year))].reverse();
    controls.year.innerHTML = '<option value="">全部</option>' + years.map(year => `<option>${year}</option>`).join("");
    controls.surface.value = "";
    controls.result.value = "";
    controls.order.value = "newest";
    get("rival-archive-heading").textContent = `纳达尔 vs ${opponent.name}`;
    get("rival-sources").innerHTML = sources.map(link).join("");
    get("rival-footnote").textContent = opponent.id === "federer" ?
      "2019 年印第安维尔斯半决赛因纳达尔赛前退赛未开打。" :
      "比赛开始后退赛的场次保留已完成的比分和退赛标记。";
    archive.hidden = false;
    syncButtons();
    renderRows();
    get("rival-archive-heading").focus({preventScroll:true});
    archive.scrollIntoView({block:"start"});
  }

  get("rival-cards").addEventListener("click", event => {
    const button = event.target.closest("[data-rival]");
    if (!button) return;
    if (opponent?.id === button.dataset.rival) {
      opener = button;
      closeArchive();
    } else {
      openArchive(button);
    }
  });
  get("rival-archive-close").addEventListener("click", closeArchive);
  Object.values(controls).forEach(control => control.addEventListener("change", renderRows));
})();
