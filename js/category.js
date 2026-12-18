(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  const catId = document.body.dataset.category;
  const subEl = document.getElementById("categorySubtitle");
  const gridEl = document.getElementById("worksGrid");

  if (!data || !catId || !gridEl) return;

  const category = data.categories.find((c) => c.id === catId);
  const works = data.works[catId] || [];

  if (category && subEl) {
    subEl.textContent = category.pageTitle;
  }

  if (works.length === 3) {
    gridEl.classList.add("has-three");
  }

  works.forEach((work) => {
    const card = document.createElement("a");
    card.className = "work-card";
    card.href = `project.html?cat=${encodeURIComponent(catId)}&work=${encodeURIComponent(work.id)}`;
    card.setAttribute("aria-label", `${work.title} (${work.tools})`);

    card.innerHTML = `
      <img src="${work.preview}" alt="${work.title} preview" loading="lazy" />
      <div class="work-card__overlay">
        <h3 class="work-card__title">${work.title}</h3>
        <p class="work-card__tools">Tools : ${work.tools}</p>
      </div>
    `;

    gridEl.appendChild(card);
  });
})();
