/* Trail page interactions */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* view switcher */
  $$("[data-tv]").forEach(tv => {
    const bs = $$("[data-v]", tv), ps = $$("[data-p]", tv);
    bs.forEach(b => b.addEventListener("click", () => {
      bs.forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
      ps.forEach(p => p.classList.toggle("on", p.dataset.p === b.dataset.v));
    }));
  });

  /* rule switches */
  $$(".rules .sw").forEach(sw => {
    const li = sw.closest("li");
    const sync = () => { const on = sw.classList.contains("on"); sw.setAttribute("aria-checked", on); sw.setAttribute("aria-label", on ? "Rule on" : "Rule off"); li.classList.toggle("off", !on); };
    sync();
    sw.addEventListener("click", () => { sw.classList.toggle("on"); sync(); });
  });

  /* gantt bars and workload cells grow in once */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.3 });
  $$(".gantt, .wl").forEach(el => io.observe(el));
})();
