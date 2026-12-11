(() => {
  function initializeCardTilt(selector = "[data-card-tilt]") {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");

    if (reducedMotion.matches || coarsePointer.matches) return;

    document.querySelectorAll(selector).forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;

        const bounds = card.getBoundingClientRect();
        const halfWidth = card.clientWidth / 2;
        const halfHeight = card.clientHeight / 2;
        if (!halfWidth || !halfHeight) return;

        const offsetX = (event.clientX - (bounds.left + bounds.width / 2)) / halfWidth;
        const offsetY = (event.clientY - (bounds.top + bounds.height / 2)) / halfHeight;
        const tiltX = Math.max(-1, Math.min(1, offsetY)) * -8;
        const tiltY = Math.max(-1, Math.min(1, offsetX)) * 8;

        card.style.setProperty("--tilt-x", `${tiltX}deg`);
        card.style.setProperty("--tilt-y", `${tiltY}deg`);
        card.style.setProperty("--glare-x", `${(offsetX + 1) * 50}%`);
        card.style.setProperty("--glare-y", `${(offsetY + 1) * 50}%`);
        card.classList.add("is-tilting");
      });

      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
        card.style.setProperty("--glare-x", "50%");
        card.style.setProperty("--glare-y", "50%");
        card.classList.remove("is-tilting");
      });
    });
  }

  window.initializeCardTilt = initializeCardTilt;
  initializeCardTilt();
})();
