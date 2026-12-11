const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const coarsePointer = window.matchMedia("(pointer: coarse)");

if (!reducedMotion.matches && !coarsePointer.matches) {
  const dot = document.createElement("span");
  const ring = document.createElement("span");
  const ringVisual = document.createElement("span");
  dot.className = "custom-cursor-dot";
  ring.className = "custom-cursor-ring";
  ringVisual.className = "custom-cursor-ring-visual";
  ring.appendChild(ringVisual);
  ring.setAttribute("aria-hidden", "true");
  document.body.append(dot, ring);
  document.body.classList.add("custom-cursor-enabled");

  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  let ringX = pointerX;
  let ringY = pointerY;
  let isVisible = false;

  const moveCursor = (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
    if (!isVisible) {
      ringX = pointerX;
      ringY = pointerY;
      isVisible = true;
      dot.classList.add("is-visible");
      ring.classList.add("is-visible");
    }

    const target = event.target instanceof Element
      ? event.target.closest("a, button, [data-cursor-hover], .card, [data-component-type='card']")
      : null;
    ring.classList.toggle("is-expanded", Boolean(target));
    const projectCard = target && target.closest("[data-cursor-label='View'], .project-card");
    ring.classList.toggle("has-label", Boolean(projectCard));
    ringVisual.dataset.label = projectCard ? "View" : "";
  };

  const animateRing = () => {
    ringX += (pointerX - ringX) * 0.14;
    ringY += (pointerY - ringY) * 0.14;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    window.requestAnimationFrame(animateRing);
  };

  document.addEventListener("pointermove", moveCursor);
  document.addEventListener("pointerleave", () => {
    dot.classList.remove("is-visible");
    ring.classList.remove("is-visible");
  });
  document.addEventListener("pointerenter", () => {
    if (isVisible) {
      dot.classList.add("is-visible");
      ring.classList.add("is-visible");
    }
  });
  window.requestAnimationFrame(animateRing);
}
