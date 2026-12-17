/* Vista page */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* brand preview: colour and name recolour the sample portal */
  const br = $("[data-brand]");
  if (br) {
    const sw = $$("[data-c]", br), name = $("[data-name]", br);
    sw.forEach(b => b.addEventListener("click", () => {
      sw.forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); });
      br.style.setProperty("--b", b.dataset.c); br.style.setProperty("--bt", b.dataset.t);
    }));
    const slug = v => (v.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(" ")[0] || "studio");
    const upd = () => {
      const v = name.value.trim() || "Your studio";
      $("[data-name-out]", br).textContent = v;
      $("[data-ini]", br).textContent = v[0].toUpperCase();
      ["[data-dom]", "[data-dom2]", "[data-dom3]"].forEach(s => ($(s, br).textContent = slug(v)));
    };
    name.addEventListener("input", upd);
  }

  /* approvals: approving updates the log */
  const ap = $("[data-approve]");
  if (ap) ap.addEventListener("click", () => {
    ap.textContent = "Approved"; ap.classList.add("done");
    const l = $("[data-last]");
    l.classList.add("ok"); l.innerHTML = "<b>Approved by Sana</b><span>Just now · task moved to Done in Trail</span>";
  });

  /* onboarding checklist: tick items, ring follows */
  const ck = $("[data-check]");
  if (ck) {
    const lis = $$("li", ck), ring = $(".v-ring", ck), pct = $("[data-pct]", ck);
    const upd = () => { const p = Math.round(lis.filter(l => l.classList.contains("d")).length / lis.length * 100); ring.style.setProperty("--p", p); pct.textContent = p + "%"; };
    lis.forEach(li => { const b = $("button", li); b.setAttribute("aria-label", "Mark done: " + $("b", li).textContent); b.addEventListener("click", () => { const d = li.classList.toggle("d"); b.setAttribute("aria-pressed", d); upd(); }); });
  }
})();
