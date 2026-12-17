/* Echo page */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* search filters */
  const s = document.querySelector("[data-search]");
  if (s) {
    const bs = [...s.querySelectorAll("[data-f]")], rs = [...s.querySelectorAll("[data-t]")];
    bs.forEach(b => b.addEventListener("click", () => {
      bs.forEach(x => x.classList.toggle("on", x === b));
      rs.forEach(r => (r.hidden = b.dataset.f !== "all" && r.dataset.t !== b.dataset.f));
    }));
  }
  /* thread to task: the three steps arrive in order once */
  const f = document.querySelector("[data-flow]");
  if (f && !reduce) {
    f.classList.add("play");
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { f.classList.add("in"); o.disconnect(); } }, { threshold: 0.4 }).observe(f);
  }
  /* time zones: the "now" line follows real UTC time */
  const tz = document.querySelector("[data-tz]");
  if (tz) { const d = new Date(); tz.style.setProperty("--nowf", ((d.getUTCHours() * 60 + d.getUTCMinutes()) / 1440).toFixed(3)); }
})();
