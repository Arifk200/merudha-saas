/* Security page */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* data region selector */
  const rg = $("[data-rg]");
  if (rg) {
    const R = {
      us: ["United States", "Virginia · Oregon", "under 40 ms in North America"],
      eu: ["European Union", "Frankfurt · Dublin", "under 35 ms in Europe"],
      uk: ["United Kingdom", "London · second London zone", "under 20 ms in the UK"],
      in: ["India", "Mumbai · Hyderabad", "under 30 ms in India"],
      sg: ["Singapore", "Singapore · second Singapore zone", "under 50 ms in Southeast Asia"],
      au: ["Australia", "Sydney · Melbourne", "under 30 ms in Australia"],
    };
    const panel = $(".rg-panel", rg), bs = $$("[data-rg-k]", rg);
    bs.forEach(b => b.addEventListener("click", () => {
      bs.forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
      panel.classList.add("sw");
      setTimeout(() => {
        const [n, dc, ms] = R[b.dataset.rgK];
        $("[data-rg-name]", rg).textContent = n; $("[data-rg-dc]", rg).textContent = dc; $("[data-rg-ms]", rg).textContent = ms;
        panel.classList.remove("sw");
      }, 180);
    }));
  }

  /* security layers */
  const st = $("[data-stack]");
  if (st) $$(".lyr", st).forEach(l => l.addEventListener("click", () => $$(".lyr", st).forEach(x => x.classList.toggle("on", x === l))));

  /* uptime bars (example history) */
  $$("[data-ups] .up-r").forEach(r => {
    const bad = (r.dataset.bad || "").split(",").filter(Boolean).map(Number);
    let bars = "";
    for (let i = 0; i < 90; i++) bars += `<i class="${bad.includes(i) ? "w" : ""}" title="${90 - i} days ago${bad.includes(i) ? ": degraded for under an hour" : ": no issues"}"></i>`;
    r.innerHTML = `<b>${r.dataset.svc}</b><span class="bars">${bars}</span><em>${r.dataset.pct}%</em>`;
  });
})();
