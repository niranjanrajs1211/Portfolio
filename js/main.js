const menuButton = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector(".primary-nav");

if (menuButton && primaryNavigation) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    primaryNavigation.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
    primaryNavigation.classList.toggle("is-open", !isExpanded);
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

function enableMotionEffects() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarsePointer = window.matchMedia("(pointer: coarse)");
  const shouldAnimate = !reducedMotion.matches && !coarsePointer.matches;

  initializeScrollReveals(shouldAnimate);
  initializeCountUps(shouldAnimate);
  initializeTimelineDraw(shouldAnimate);

  if (!shouldAnimate) return;

  initializeSkillCardGlow();

  const entranceElements = document.querySelectorAll("[data-entrance]");
  requestAnimationFrame(() => {
    entranceElements.forEach((element) => element.classList.add("is-entering"));
  });

  const magneticElements = Array.from(document.querySelectorAll("[data-magnetic]"));
  const magneticRange = 80;
  const magneticStrength = 0.18;

  document.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;

    magneticElements.forEach((element) => {
      const bounds = element.getBoundingClientRect();
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;
      const deltaX = event.clientX - centerX;
      const deltaY = event.clientY - centerY;
      const distance = Math.hypot(deltaX, deltaY);

      if (distance < magneticRange) {
        const influence = 1 - distance / magneticRange;
        element.style.transform = `translate3d(${deltaX * influence * magneticStrength}px, ${deltaY * influence * magneticStrength}px, 0)`;
      } else {
        element.style.transform = "";
      }
    });
  });

  document.addEventListener("pointerleave", () => {
    magneticElements.forEach((element) => {
      element.style.transform = "";
    });
  });

  document.querySelectorAll("[data-parallax-panel]").forEach((panel) => {
    const grid = panel.querySelector(".hero-panel-grid");
    const glow = panel.querySelector(".hero-panel-glow");
    if (!grid || !glow) return;

    panel.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;

      const bounds = panel.getBoundingClientRect();
      const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
      const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;
      grid.style.setProperty("--grid-x", `${offsetX * -8}px`);
      grid.style.setProperty("--grid-y", `${offsetY * -8}px`);
      glow.style.setProperty("--glow-x", `${offsetX * 18}px`);
      glow.style.setProperty("--glow-y", `${offsetY * 18}px`);
    });

    panel.addEventListener("pointerleave", () => {
      grid.style.setProperty("--grid-x", "0px");
      grid.style.setProperty("--grid-y", "0px");
      glow.style.setProperty("--glow-x", "0px");
      glow.style.setProperty("--glow-y", "0px");
    });
  });
}

function initializeScrollReveals(shouldAnimate) {
  const elements = Array.from(document.querySelectorAll("[data-scroll-reveal]"));
  if (!shouldAnimate || !("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-revealed"));
    return;
  }

  elements.forEach((element) => {
    const siblings = Array.from(element.parentElement.children)
      .filter((sibling) => sibling.hasAttribute("data-scroll-reveal"));
    element.style.setProperty("--reveal-delay", `${siblings.indexOf(element) * 80}ms`);
    const revealDirection = element.dataset.revealFrom;
    if (revealDirection === "left" || revealDirection === "right") {
      element.classList.add(`scroll-reveal-from-${revealDirection}`);
    }
    element.classList.add("is-pending");
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove("is-pending");
      entry.target.classList.add("is-revealed");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16 });

  elements.forEach((element) => observer.observe(element));
}

function initializeCountUps(shouldAnimate) {
  const counters = Array.from(document.querySelectorAll("[data-count-up]"));
  const setFinalValue = (element) => {
    const decimals = Number(element.dataset.countDecimals || 0);
    element.textContent = Number(element.dataset.countUp).toFixed(decimals);
  };

  if (!shouldAnimate || !("IntersectionObserver" in window)) {
    counters.forEach(setFinalValue);
    return;
  }

  counters.forEach((element) => {
    const decimals = Number(element.dataset.countDecimals || 0);
    element.textContent = (0).toFixed(decimals);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const element = entry.target;
      const target = Number(element.dataset.countUp);
      const decimals = Number(element.dataset.countDecimals || 0);
      const duration = 1100;
      let startTime;

      const updateCount = (timestamp) => {
        if (startTime === undefined) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        element.textContent = (target * easedProgress).toFixed(decimals);

        if (progress < 1) {
          window.requestAnimationFrame(updateCount);
        } else {
          element.textContent = target.toFixed(decimals);
        }
      };

      window.requestAnimationFrame(updateCount);
      observer.unobserve(element);
    });
  }, { threshold: 0.45 });

  counters.forEach((element) => observer.observe(element));
}

function initializeTimelineDraw(shouldAnimate) {
  const progressLine = document.querySelector("[data-timeline-progress]");
  const timeline = progressLine && progressLine.closest("[data-education-timeline]");
  if (!progressLine || !timeline) return;

  if (!shouldAnimate) {
    progressLine.style.transform = "scaleY(1)";
    return;
  }

  let animationFrame = 0;
  const updateProgress = () => {
    if (animationFrame) return;
    animationFrame = window.requestAnimationFrame(() => {
      animationFrame = 0;
      const bounds = timeline.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight - bounds.top) / bounds.height));
      progressLine.style.transform = `scaleY(${progress})`;
    });
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();
}

function initializeSkillCardGlow() {
  document.querySelectorAll("[data-card-glow]").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--my", `${event.clientY - bounds.top}px`);
    });
  });
}

enableMotionEffects();
