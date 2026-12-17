/* roadmap.html: timeline reveal, tool detail tabs, votes, early access */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const qt = $("[data-qt]");
  if (qt && !reduce) {
    qt.classList.add("pre");
    $$(".q-bar", qt).forEach((b, i) => (b.style.transitionDelay = i * 90 + "ms"));
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { qt.classList.remove("pre"); o.disconnect(); } }, { threshold: 0.3 }).observe(qt);
  }

  const td = $("[data-td]");
  if (td) {
    const bs = $$("[data-t]", td), ps = $$("[data-p]", td);
    bs.forEach(b => b.addEventListener("click", () => {
      bs.forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
      ps.forEach(p => p.classList.toggle("on", p.dataset.p === b.dataset.t));
    }));
  }

  const vl = $("[data-votes]");
  if (vl) {
    const KEY = "merudha-roadmap-votes", MAX = 3;
    let mine = [];
    try { mine = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { mine = []; }
    const items = $$("li", vl), left = $("[data-vleft]");
    const paint = () => {
      const counts = items.map(li => +li.dataset.n + (mine.includes(li.dataset.v) ? 1 : 0));
      const top = Math.max(...counts);
      items.forEach((li, i) => {
        const on = mine.includes(li.dataset.v);
        li.classList.toggle("on", on); $("button", li).setAttribute("aria-pressed", on);
        $(".vn", li).textContent = counts[i];
        $(".vb i", li).style.setProperty("--w", (counts[i] / top * 100).toFixed(1) + "%");
      });
      vl.classList.toggle("full", mine.length >= MAX);
      const n = MAX - mine.length;
      left.textContent = n ? `${n} ${n === 1 ? "vote" : "votes"} left` : "Thanks, your 3 votes are in";
    };
    items.forEach(li => $("button", li).addEventListener("click", () => {
      const v = li.dataset.v;
      if (mine.includes(v)) mine = mine.filter(x => x !== v);
      else if (mine.length < MAX) mine.push(v);
      try { localStorage.setItem(KEY, JSON.stringify(mine)); } catch (e) {}
      paint();
    }));
    paint();
  }

  const ef = $("[data-early]");
  if (ef) ef.addEventListener("submit", e => {
    e.preventDefault();
    const em = $("input[type=email]", ef), note = $("[data-enote]", ef);
    if (!/^\S+@\S+\.\S+$/.test(em.value)) { em.classList.add("bad"); em.focus(); note.textContent = "Enter a work email to join."; note.classList.remove("ok"); return; }
    em.classList.remove("bad"); $("button", ef).textContent = "You're on the list"; $("button", ef).disabled = true;
    note.textContent = "Thanks. We'll email you when your first tool opens."; note.classList.add("ok");
  });
})();
