/* about.html: live clocks, milestone line, role filter */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const clocks = $$("[data-clocks] li");
  const tick = () => clocks.forEach(li => {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: li.dataset.tz, hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    const h = +parts.find(p => p.type === "hour").value, m = +parts.find(p => p.type === "minute").value;
    li.querySelector("[data-time]").textContent = String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
    li.querySelector(".h").style.transform = `rotate(${(h % 12) * 30 + m * 0.5}deg)`;
    li.querySelector(".m").style.transform = `rotate(${m * 6}deg)`;
    li.classList.toggle("day", h >= 8 && h < 19); li.classList.toggle("night", !(h >= 8 && h < 19));
  });
  if (clocks.length) { tick(); setInterval(tick, 20000); }

  const line = document.querySelector("[data-line] ol");
  if (line) {
    if (reduce || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") line.style.setProperty("--lp", "84%");
    else ScrollTrigger.create({ trigger: line, start: "top 85%", end: "top 35%", scrub: true, onUpdate: s => line.style.setProperty("--lp", (s.progress * 84).toFixed(1) + "%") });
  }

  const f = document.querySelector("[data-jobf]");
  if (f) $$("button", f).forEach(b => b.addEventListener("click", () => {
    $$("button", f).forEach(x => x.classList.toggle("on", x === b));
    $$("[data-jobs] li").forEach(li => li.classList.toggle("hide", b.dataset.f !== "all" && li.dataset.g !== b.dataset.f));
  }));
})();
