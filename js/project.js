(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const params = new URLSearchParams(window.location.search);
  const rawCat = params.get("cat") || "3d";
  const category = data.categories.find((c) => c.id === rawCat) || data.categories[1];
  const catId = category.id;
  const list = data.works[catId] || [];

  const rawWorkId = params.get("work");
  let workIdx = list.findIndex((w) => w.id === rawWorkId);
  if (workIdx === -1) workIdx = 0;

  const work = list[workIdx];
  if (!work) return;

  document.title = `${work.title} — SOMMEILT`;

  const subEl = document.getElementById("categorySubtitle");
  const mainImgBtn = document.getElementById("mainPreviewBtn");
  const thumbsWrap = document.getElementById("projectThumbs");
  const titleEl = document.getElementById("projectTitle");
  const toolsEl = document.getElementById("projectTools");
  const descEl = document.getElementById("projectDesc");
  const prevLink = document.getElementById("prevWorkLink");
  const nextLink = document.getElementById("nextWorkLink");
  const backLink = document.getElementById("backToListLink");
  const prevTitleEl = document.getElementById("prevWorkTitle");
  const nextTitleEl = document.getElementById("nextWorkTitle");

  if (subEl) subEl.textContent = category.pageTitle;
  if (titleEl) titleEl.textContent = work.title;
  if (toolsEl) toolsEl.textContent = `Tools : ${work.tools}`;
  if (descEl) descEl.textContent = work.description;

  if (mainImgBtn && work.images[0]) {
    mainImgBtn.innerHTML = `<img src="${work.images[0]}" alt="${work.title} main preview" />`;
    mainImgBtn.addEventListener("click", () => openLightbox(0));
  }

  if (thumbsWrap) {
    work.images.slice(1).forEach((src, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-tile";
      btn.setAttribute("aria-label", `Open ${work.title} image ${i + 2}`);
      btn.innerHTML = `<img src="${src}" alt="${work.title} detail ${i + 1}" />`;
      btn.addEventListener("click", () => openLightbox(i + 1));
      thumbsWrap.appendChild(btn);
    });
  }

  const prevIdx = (workIdx - 1 + list.length) % list.length;
  const nextIdx = (workIdx + 1) % list.length;
  const prevWork = list[prevIdx];
  const nextWork = list[nextIdx];

  if (backLink) {
    backLink.href = category.pageUrl;
  }
  if (prevLink && prevWork) {
    prevLink.href = `project.html?cat=${encodeURIComponent(catId)}&work=${encodeURIComponent(prevWork.id)}`;
    if (prevTitleEl) prevTitleEl.textContent = prevWork.title;
  }
  if (nextLink && nextWork) {
    nextLink.href = `project.html?cat=${encodeURIComponent(catId)}&work=${encodeURIComponent(nextWork.id)}`;
    if (nextTitleEl) nextTitleEl.textContent = nextWork.title;
  }

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  let lbIndex = 0;

  function renderLightbox() {
    if (!lightboxImg) return;
    lightboxImg.src = work.images[lbIndex];
    lightboxImg.alt = `${work.title} image ${lbIndex + 1}`;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    lbIndex = index;
    renderLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    lbIndex = (lbIndex + delta + work.images.length) % work.images.length;
    renderLightbox();
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => stepLightbox(1));

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });
})();
