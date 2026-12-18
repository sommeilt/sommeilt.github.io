(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  const stage = document.getElementById("carouselStage");
  const dotsWrap = document.getElementById("carouselDots");
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");

  if (stage && data && Array.isArray(data.categories)) {
    const categories = data.categories;
    const total = categories.length;
    let activeIndex = 1;
    const cards = [];
    const dots = [];

    categories.forEach((cat, idx) => {
      const card = document.createElement("div");
      card.className = "carousel-card";
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", `${cat.title}: ${cat.subtitle}`);
      card.dataset.index = String(idx);
      card.dataset.href = cat.pageUrl;

      card.innerHTML = `
        <img src="${cat.previewImage}" alt="${cat.title} preview" loading="lazy" />
        <div class="carousel-card__scrim"></div>
        <div class="carousel-card__text">
          <h3 class="carousel-card__title">${cat.title}</h3>
          <p class="carousel-card__sub">${cat.subtitle}</p>
        </div>
      `;

      card.addEventListener("click", () => {
        if (idx === activeIndex) {
          window.location.href = cat.pageUrl;
        } else {
          setActive(idx);
        }
      });

      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (idx === activeIndex) {
            window.location.href = cat.pageUrl;
          } else {
            setActive(idx);
          }
        }
      });

      stage.appendChild(card);
      cards.push(card);

      if (dotsWrap) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel-dot";
        dot.setAttribute("aria-label", `Select ${cat.title}`);
        dot.addEventListener("click", () => setActive(idx));
        dotsWrap.appendChild(dot);
        dots.push(dot);
      }
    });

    function getRole(idx, center) {
      if (idx === center) return "is-center";
      if (idx === (center - 1 + total) % total) return "is-left";
      return "is-right";
    }

    function setActive(newIndex) {
      const normalized = ((newIndex % total) + total) % total;
      if (normalized === activeIndex) return;

      const prevCenter = activeIndex;
      activeIndex = normalized;

      cards.forEach((card, idx) => {
        const oldRole = getRole(idx, prevCenter);
        const newRole = getRole(idx, activeIndex);
        const isWrap =
          (oldRole === "is-left" && newRole === "is-right") ||
          (oldRole === "is-right" && newRole === "is-left");

        card.classList.remove("is-left", "is-center", "is-right", "is-wrapping");
        if (isWrap) {
          card.classList.add("is-wrapping");
          window.setTimeout(() => card.classList.remove("is-wrapping"), 420);
        }
        card.classList.add(newRole);
        card.setAttribute("aria-pressed", newRole === "is-center" ? "true" : "false");
      });

      dots.forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === activeIndex);
      });
    }

    cards.forEach((card, idx) => {
      const role = getRole(idx, activeIndex);
      card.classList.add(role);
      card.setAttribute("aria-pressed", role === "is-center" ? "true" : "false");
    });
    dots.forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === activeIndex);
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => setActive(activeIndex - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => setActive(activeIndex + 1));
    }

    let touchStartX = null;
    stage.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    stage.addEventListener(
      "touchend",
      (e) => {
        if (touchStartX === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) > 40) {
          setActive(dx > 0 ? activeIndex - 1 : activeIndex + 1);
        }
      },
      { passive: true }
    );
  }

  const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
  const sections = navLinks
    .map((link) => ({
      link,
      el: document.getElementById(link.dataset.section)
    }))
    .filter((item) => item.el);

  if (sections.length) {
    function updateActiveNav() {
      const scrollMid = window.scrollY + window.innerHeight * 0.38;
      let current = sections[0];
      for (const item of sections) {
        const docTop = item.el.getBoundingClientRect().top + window.scrollY;
        if (scrollMid >= docTop) {
          current = item;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1];
      }
      sections.forEach((item) => {
        item.link.classList.toggle("is-active", item === current);
      });
    }

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
  }
})();
