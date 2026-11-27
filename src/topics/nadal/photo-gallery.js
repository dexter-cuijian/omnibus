function mountPhotoGallery() {
  const wall = get("photo-wall");
  const dialog = get("photo-dialog");
  const filterList = get("photo-filters");
  const categories = ["全部", ...new Set(data.photos.map(photo => photo.group))];
  let category = "全部";
  let visible;
  let index = 0;

  function renderPhotos() {
    visible = category === "全部" ? [...data.photos] : data.photos.filter(photo => photo.group === category);
    filterList.querySelectorAll("button").forEach(button => button.setAttribute("aria-pressed", button.dataset.filter === category));
    wall.innerHTML = visible.map(photo => `<button type="button" class="photo-card" data-photo="${photo.id}">
      <img src="${photo.thumbnail || photo.image}" alt="" loading="lazy" decoding="async">
      <span class="photo-label"><small>${photo.date.slice(0,4)} · ${photo.group}</small><strong>${photo.title}</strong></span>
      <span class="photo-open" aria-hidden="true">↗</span></button>`).join("");
  }

  function updatePhoto() {
    const photo = visible[index];
    const image = get("photo-full");
    image.src = photo.image;
    image.alt = photo.title;
    get("photo-dialog-title").textContent = photo.title;
    get("photo-caption").textContent = photo.caption;
    get("photo-sources").innerHTML = [
      link([photo.credit + " · " + (photo.publisher || "Wikimedia Commons"), photo.source]),
      photo.licenseUrl ? link([photo.licenseName, photo.licenseUrl]) : `<span class="source">${photo.rights}</span>`,
      photo.titleId ? `<a class="source" href="gallery/#title/${photo.titleId}" data-go-title>看冠军档案 ↗</a>` : ""
    ].join("");
    get("photo-position").textContent = `${index+1} / ${visible.length}`;
    dialog.querySelector('[data-step="-1"]').disabled = index === 0;
    dialog.querySelector('[data-step="1"]').disabled = index === visible.length - 1;
  }

  function openPhoto(id) {
    index = visible.findIndex(photo => photo.id === id);
    if (index < 0) return;
    updatePhoto();
    if (!dialog.open) dialog.showModal();
  }

  function stepPhoto(step) {
    const next = index + step;
    if (next < 0 || next >= visible.length) return;
    index = next;
    updatePhoto();
    if (dialog.contains(document.activeElement) && document.activeElement.disabled) {
      dialog.querySelector(`[data-step="${-step}"]`).focus();
    }
  }

  filterList.innerHTML = filters(categories.map(name => [name,name]), category);
  filterList.addEventListener("click", event => {
    const name = event.target.closest("[data-filter]")?.dataset.filter;
    if (!name) return;
    category = name;
    renderPhotos();
  });
  wall.addEventListener("click", event => {
    const id = event.target.closest("[data-photo]")?.dataset.photo;
    if (id) openPhoto(id);
  });
  dialog.addEventListener("click", event => {
    const direction = event.target.closest("[data-step]")?.dataset.step;
    const title = event.target.closest("[data-go-title]");
    if (direction) stepPhoto(Number(direction));
    if (title) {
      dialog.close();
      if (location.hash === title.hash) showHash();
    }
    if (event.target === dialog || event.target.closest(".photo-close")) dialog.close();
  });
  dialog.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    stepPhoto(event.key === "ArrowLeft" ? -1 : 1);
  });

  function openFromHash() {
    if (!location.hash.startsWith("#photo/")) return;
    const id = location.hash.slice(7);
    if (!data.photos.some(photo => photo.id === id)) return;
    category = "全部";
    renderPhotos();
    get("photos").scrollIntoView();
    openPhoto(id);
  }
  window.addEventListener("hashchange", openFromHash);
  dialog.addEventListener("close", () => {
    if (location.hash.startsWith("#photo/")) {
      history.replaceState(null, "", location.pathname + location.search + "#photos");
    }
  });
  renderPhotos();
  openFromHash();
  data.photosReady?.then(() => {
    const refresh = () => {
      renderPhotos();
      openFromHash();
    };
    if (dialog.open) dialog.addEventListener("close", refresh, {once:true});
    else refresh();
  });
}

if (document.getElementById("photo-wall")) mountPhotoGallery();
