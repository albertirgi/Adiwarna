// Scroll reveal. Give an element data-reveal (variants in index.css) and it animates in once,
// the first time it scrolls into view. Elements entering together are staggered.
const STAGGER = 70; // ms between elements entering together
const LONGEST = 1600; // ms, the longest reveal transition in index.css
let holdUntil = 0;

/** Delay reveals that would start in the next `ms` (the route curtain is still covering them). */
export const holdReveals = (ms) => {
  holdUntil = performance.now() + ms;
};

const reveal = (el, delay) => {
  el.style.transitionDelay = `${delay}ms`;
  el.classList.add("is-in");
  // Then drop the reveal styles so the element's own transitions (hover etc.) apply again.
  setTimeout(() => {
    el.removeAttribute("data-reveal");
    el.classList.remove("is-in");
    el.style.transitionDelay = "";
  }, delay + LONGEST);
};

const io = new IntersectionObserver(
  (entries) => {
    const hold = Math.max(0, holdUntil - performance.now());
    entries
      .filter((e) => e.isIntersecting)
      .forEach(({ target: el }, i) => {
        io.unobserve(el);
        const go = () => reveal(el, hold + Math.min(i, 8) * STAGGER);
        if (el.tagName === "IMG" && !el.complete) {
          // wipe in the picture, not an empty box
          el.addEventListener("load", go, { once: true });
          el.addEventListener("error", go, { once: true });
        } else go();
      });
  },
  { rootMargin: "0px 0px -8% 0px" }
);

// Chrome won't lazy-load an image while it is fully clipped (the hidden state of data-reveal="img"),
// so fetch those ourselves as they approach the viewport.
const preload = new IntersectionObserver(
  (entries) =>
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.loading = "eager";
      preload.unobserve(target);
    }),
  { rootMargin: "1200px 0px" }
);

const seen = new WeakSet();
const scan = () => {
  for (const el of document.querySelectorAll("[data-reveal]")) {
    if (!seen.has(el)) {
      seen.add(el);
      io.observe(el);
      if (el.tagName === "IMG" && el.loading === "lazy") preload.observe(el);
    }
  }
};

document.documentElement.classList.add("js-reveal");
new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
scan();
