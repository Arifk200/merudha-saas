/* Solutions page */
(() => {
  const sz = document.querySelector("[data-size]");
  if (sz) {
    const r = sz.querySelector("[data-sz]"), out = sz.querySelector("[data-sz-out]"), ps = [...sz.querySelectorAll("[data-szp]")];
    const LBL = ["3", "12", "200+"];
    const set = () => {
      const v = +r.value;
      r.style.setProperty("--p", (v / 2) * 100 + "%");
      out.textContent = LBL[v];
      ps.forEach(p => p.classList.toggle("on", +p.dataset.szp === v));
    };
    r.addEventListener("input", set); set();
  }
  const life = document.querySelector(".life");
  if (life) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) life.classList.add("in");
    else new IntersectionObserver(([e], o) => { if (e.isIntersecting) { life.classList.add("in"); o.disconnect(); } }, { threshold: 0.4 }).observe(life);
  }
})();
