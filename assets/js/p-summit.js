/* Summit page interactions */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const once = (els, fn, t = 0.35) => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); } }), { threshold: t });
    els.forEach(el => io.observe(el));
  };

  /* before / during / after: the line fills once */
  once($$(".arc"), el => el.classList.add("in"));

  /* transcript lines arrive one by one, like a live call */
  const tx = document.querySelector("[data-tx]");
  if (tx && !reduce) {
    tx.classList.add("play");
    once([tx], el => $$("li", el).forEach((li, i) => setTimeout(() => li.classList.add("on"), 350 + i * 650)), 0.4);
  }
})();
