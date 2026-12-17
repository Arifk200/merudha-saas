/* Slate page interactions */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* slash menu: choose a block, preview it */
  $$(".menu .mi").forEach(b => b.addEventListener("click", () => {
    $$(".menu .mi").forEach(x => x.classList.toggle("on", x === b));
    $$("[data-bp]").forEach(p => p.classList.toggle("on", p.dataset.bp === b.dataset.b));
  }));

  /* approval stages */
  const flow = $("[data-flow]");
  if (flow) {
    const bs = $$("[data-s]", flow), doc = $(".flow-doc", flow);
    bs.forEach(b => b.addEventListener("click", () => {
      const s = +b.dataset.s;
      bs.forEach((x, i) => { x.classList.toggle("on", i === s); x.classList.toggle("past", i < s); x.setAttribute("aria-selected", i === s); });
      doc.dataset.state = s;
    }));
  }

  /* wiki search filters the example results */
  const q = $("[data-wsearch]"), res = $("[data-wres]");
  if (q && res) {
    const none = $(".res-none");
    q.addEventListener("input", () => {
      const v = q.value.trim().toLowerCase(); let n = 0;
      $$("li", res).forEach(li => { const hit = !v || li.dataset.t.includes(v) || li.textContent.toLowerCase().includes(v); li.hidden = !hit; if (hit) n++; });
      none.hidden = n > 0;
    });
  }

  /* templates: show the outline of the chosen template */
  const T = [
    ["Proposal", ["Summary", "Our approach", "Timeline", "Investment", "Terms and next steps"]],
    ["Creative brief", ["Background", "Goal", "Audience", "Key message", "Deliverables and dates"]],
    ["Statement of work", ["Scope", "Out of scope", "Revision rounds", "Milestones", "Acceptance and sign-off"]],
    ["Meeting notes", ["Attendees", "Agenda", "Decisions", "Action items", "Next meeting"]],
    ["Standard procedure", ["Purpose", "Steps", "Owners", "Exceptions", "Review date"]],
  ];
  const tpl = $("[data-tpl]");
  if (tpl) {
    const page = $(".tpl-page", tpl), title = $("[data-tp-title]", tpl), list = $("[data-tp-list]", tpl);
    $$("[data-t]", tpl).forEach(b => b.addEventListener("click", () => {
      $$("[data-t]", tpl).forEach(x => x.classList.toggle("on", x === b));
      const [t, items] = T[+b.dataset.t];
      title.textContent = t; list.innerHTML = items.map(i => `<li>${i}</li>`).join("");
      page.classList.remove("swap"); void page.offsetWidth; page.classList.add("swap");
    }));
  }

  /* share switch */
  $$(".sw2").forEach(sw => sw.addEventListener("click", () => { sw.classList.toggle("on"); sw.setAttribute("aria-checked", sw.classList.contains("on")); }));
  const copy = $(".sc-link button");
  if (copy) copy.addEventListener("click", () => { copy.textContent = "Copied"; setTimeout(() => (copy.textContent = "Copy link"), 1600); });
})();
