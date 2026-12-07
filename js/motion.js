/* Motion for every page: entrance of sections as they come into view, live app screens, card stagger.
   Content is visible without this script; with "reduce motion" turned on, nothing moves. */
{
const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduce && "IntersectionObserver" in window) {
  document.documentElement.classList.add("motion");
  const targets = document.querySelectorAll(".head, .card, .step, .sup, .feat, .plat, .slide, .panel, .vbox, .notes, .stat, .gshot, .close .wrap");
  const show = el => {
    el.classList.add("in");
    /* the stagger delay must not slow down later hover effects */
    setTimeout(() => { el.style.transitionDelay = ""; }, 1400);
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px 12% 0px", threshold: 0.05 });
  targets.forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) { el.classList.add("in"); return; }   /* already on screen: no entrance, but its screen comes alive */
    const sibs = [...el.parentElement.children].filter(x => x.matches(el.tagName));
    el.style.transitionDelay = (Math.max(0, sibs.indexOf(el)) % 4) * 90 + "ms";
    el.classList.add("rv");
    io.observe(el);
  });
  /* safety net: never leave anything hidden */
  setTimeout(() => document.querySelectorAll(".rv:not(.in)").forEach(show), 9000);
}
}
