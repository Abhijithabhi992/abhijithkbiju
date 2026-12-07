const progressBar = document.querySelector(".scroll-progress");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
const year = document.querySelector("#current-year");

year.textContent = new Date().getFullYear();

function updateScrollProgress() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
  }
});

const heroArt = document.querySelector(".hero-art");
const signalButtons = document.querySelectorAll(".float-label");
const signalCaption = document.querySelector(".art-caption-text");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

signalButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const wasActive = button.classList.contains("is-active");
    signalButtons.forEach((signal) => {
      signal.classList.remove("is-active");
      signal.setAttribute("aria-pressed", "false");
    });
    if (wasActive) {
      signalCaption.textContent = "TAP A SIGNAL TO EXPLORE";
      return;
    }
    button.classList.add("is-active");
    button.setAttribute("aria-pressed", "true");
    signalCaption.textContent = button.dataset.detail;
  });
});

if (!prefersReducedMotion) {
  const root = document.documentElement;
  let pointerX = 0;
  let pointerY = 0;
  let pointerFrame = 0;

  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (pointerFrame) return;
    pointerFrame = requestAnimationFrame(() => {
      root.style.setProperty("--page-pointer-x", `${pointerX}px`);
      root.style.setProperty("--page-pointer-y", `${pointerY}px`);
      pointerFrame = 0;
    });
  }, { passive: true });
}

if (heroArt && !prefersReducedMotion && hasFinePointer) {
  heroArt.addEventListener("pointermove", (event) => {
    const bounds = heroArt.getBoundingClientRect();
    heroArt.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    heroArt.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  });
  heroArt.addEventListener("pointerleave", () => {
    heroArt.style.removeProperty("--pointer-x");
    heroArt.style.removeProperty("--pointer-y");
  });
}

const revealTargets = document.querySelectorAll(
  ".section-label, .about-grid, .principle, .section-heading, .focus-card, .work-item, .work-note, .contact-content",
);

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  document.documentElement.classList.add("reveal-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((target) => revealObserver.observe(target));
}

const gameRoot = document.querySelector(".game-console");
if (gameRoot) window.initNeuralLeap(gameRoot);
