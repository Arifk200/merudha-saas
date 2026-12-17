/* Merudha v21 interactions */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasG = typeof gsap !== "undefined";
  if (hasG && typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);

  /* smooth scroll */
  let lenis = null;
  if (!reduce && typeof Lenis !== "undefined") {
    lenis = new Lenis({ lerp: 0.1 });
    if (hasG) { lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
      const id = a.getAttribute("href"); if (id.length < 2) return;
      const el = $(id); if (!el) return; e.preventDefault(); lenis.scrollTo(el, { offset: -70 });
    }));
  }

  const hero = $(".hero");
  /* hero intro: the one orchestrated moment */
  if (hero && hasG && !reduce) {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from("[data-hero-img]", { scale: 1.14, duration: 2.2, ease: "power2.out" }, 0)
      .from("[data-hero-h]", { y: 40, opacity: 0, duration: 1.1 }, 0.25)
      .from("[data-hero-f]", { y: 24, opacity: 0, duration: 0.9, stagger: 0.12 }, 0.55)
      .from("[data-chip]", { y: 18, opacity: 0, scale: 0.94, duration: 0.8, stagger: 0.18 }, 1.0);
    gsap.to("[data-hero-img]", { yPercent: 10, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
    gsap.to("[data-chip]", { y: i => (i ? -60 : -110), ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
  }

  /* headline tails fill word by word while scrolling */
  $$("[data-fill]").forEach(el => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(w => `<span class="w">${w}</span>`).join(" ");
    if (!hasG || reduce) { $$(".w", el).forEach(w => (w.style.color = "inherit")); el.style.color = "inherit"; return; }
    gsap.to($$(".w", el), { color: "#141414", stagger: 0.12, ease: "none", scrollTrigger: { trigger: el, start: "top 82%", end: "top 45%", scrub: true } });
  });

  /* how it works: line fills and dots light up as you scroll past */
  const steps = $("[data-steps]");
  if (steps) {
    const lis = $$("li", steps);
    const paint = p => { steps.style.setProperty("--fill", (p * 100).toFixed(1) + "%"); lis.forEach((li, i) => li.classList.toggle("on", p >= i / lis.length + 0.001 || p >= 0.999)); };
    if (hasG && !reduce) ScrollTrigger.create({ trigger: steps, start: "top 80%", end: "top 35%", scrub: true, onUpdate: s => paint(s.progress) });
    else paint(1);
  }

  /* customer story tabs with autoplay progress */
  const tabs = $("[data-tabs]");
  if (tabs) {
    const bs = $$("[data-tab]", tabs), ps = $$(".st-p"); let cur = 0, tw = null, inView = false, held = false;
    const go = (i) => {
      cur = (i + bs.length) % bs.length;
      bs.forEach((b, k) => { b.classList.toggle("on", k === cur); b.setAttribute("aria-selected", k === cur); b.style.removeProperty("--prog"); });
      ps.forEach((p, k) => p.classList.toggle("on", k === cur));
      play();
    };
    const play = () => {
      if (tw) tw.kill();
      if (!hasG || reduce || !inView || held) return;
      const b = bs[cur], o = { p: 0 };
      tw = gsap.to(o, { p: 1, duration: 7, ease: "none", onUpdate: () => b.style.setProperty("--prog", o.p), onComplete: () => go(cur + 1) });
    };
    bs.forEach((b, i) => b.addEventListener("click", () => { held = true; go(i); }));
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; play(); }, { threshold: 0.3 }).observe($(".st-panels"));
  }

  /* gentle parallax on the FAQ still */
  if (hasG && !reduce) $$("[data-par]").forEach(img => gsap.fromTo(img, { yPercent: -6 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));

  /* pricing calculator (pricing.html) */
  const calc = $("[data-calc]");
  if (calc) {
    const STOPS = [1, 5, 10, 25, 50, 100, 200];
    const PLAN = { team: { n: "Team", p: 9, tier: 1 }, business: { n: "Business", p: 16, tier: 2 }, enterprise: { n: "Enterprise", p: 28, tier: 3 } };
    const range = $("[data-seats]", calc);
    let bill = "m", plan = "business", shown = 0;
    const seatsFrom = v => { const seg = 100 / (STOPS.length - 1), i = Math.min(STOPS.length - 2, Math.floor(v / seg)), t = (v - i * seg) / seg; return Math.max(1, Math.round(STOPS[i] + (STOPS[i + 1] - STOPS[i]) * t)); };
    const fmt = n => "$" + Math.round(n).toLocaleString("en-US");
    const totalEl = $("[data-total]", calc);
    const update = () => {
      const seats = seatsFrom(+range.value);
      range.style.setProperty("--p", range.value + "%");
      const P = PLAN[plan], per = bill === "y" ? P.p * 0.85 : P.p;
      const monthly = per * seats, save = bill === "y" ? P.p * 0.15 * seats * 12 : P.p * 0.15 * seats * 12;
      const rec = seats <= 3 ? "Free" : seats <= 10 ? "Team" : seats <= 100 ? "Business" : "Enterprise";
      $("[data-seat-out]", calc).textContent = seats;
      $("[data-s-rec]", calc).textContent = rec;
      $("[data-s-per]", calc).textContent = (bill === "y" ? "$" + per.toFixed(2) : fmt(per)) + " per seat";
      $("[data-s-save]", calc).textContent = bill === "y" ? fmt(save) + " saved" : fmt(save) + " if billed yearly";
      $("[data-per-note]", calc).textContent = `${seats} ${seats === 1 ? "seat" : "seats"} on ${P.n}, billed ${bill === "y" ? "yearly" : "monthly"}`;
      $$("[data-tier]", calc).forEach(li => li.classList.toggle("off", +li.dataset.tier > P.tier));
      $("[data-cta]", calc).textContent = plan === "enterprise" ? "Talk to sales" : "Get started";
      if (hasG && !reduce) { const o = { v: shown }; gsap.to(o, { v: monthly, duration: 0.45, ease: "power2.out", overwrite: true, onUpdate: () => (totalEl.innerHTML = fmt(o.v) + "<small> /month</small>") }); }
      else totalEl.innerHTML = fmt(monthly) + "<small> /month</small>";
      shown = monthly;
    };
    range.addEventListener("input", update);
    $$("[data-bill]", calc).forEach(b => b.addEventListener("click", () => { bill = b.dataset.bill; $$("[data-bill]", calc).forEach(x => x.classList.toggle("on", x === b)); update(); }));
    $$("[data-plan]", calc).forEach(b => b.addEventListener("click", () => { plan = b.dataset.plan; $$("[data-plan]", calc).forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); }); update(); }));
    update();
  }

  /* faq: one open at a time, animated height */
  const faq = $("[data-faq]");
  if (faq) {
    const items = $$("details", faq);
    const closeD = d => { const a = $(".ans", d); if (!hasG || reduce) { d.open = false; return; } gsap.to(a, { height: 0, duration: 0.35, ease: "power2.inOut", onComplete: () => { d.open = false; a.style.height = ""; } }); };
    items.forEach(d => $("summary", d).addEventListener("click", e => {
      e.preventDefault();
      if (d.open) { closeD(d); return; }
      items.filter(x => x !== d && x.open).forEach(closeD);
      d.open = true;
      if (hasG && !reduce) gsap.from($(".ans", d), { height: 0, duration: 0.45, ease: "power2.out", clearProps: "height" });
    }));
  }

  /* products: tool switcher with autoplay progress */
  const suite = $("[data-suite]");
  if (suite) {
    const tabs = $$(".s-tab", suite), panels = $$(".sp", suite);
    let cur = 0, tw = null, inView = false, held = false;
    const show = i => {
      cur = (i + tabs.length) % tabs.length;
      tabs.forEach((t, k) => { t.classList.toggle("on", k === cur); t.setAttribute("aria-selected", k === cur); t.style.removeProperty("--prog"); });
      panels.forEach((p, k) => p.classList.toggle("on", k === cur));
      run();
    };
    const run = () => {
      if (tw) tw.kill();
      if (!hasG || reduce || !inView || held) return;
      const t = tabs[cur], o = { p: 0 };
      tw = gsap.to(o, { p: 1, duration: 6, ease: "none", onUpdate: () => t.style.setProperty("--prog", o.p), onComplete: () => show(cur + 1) });
    };
    tabs.forEach((t, i) => t.addEventListener("click", () => { held = true; show(i); }));
    suite.addEventListener("mouseenter", () => { if (tw) tw.pause(); });
    suite.addEventListener("mouseleave", () => { if (tw && !held) tw.resume(); });
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; run(); }, { threshold: 0.35 }).observe(suite);
  }

  /* migoi orbit: Migoi works through each tool in turn */
  const orbit = $("[data-orbit]");
  if (orbit) {
    const JOBS = [
      ["summit", "Summarising the Halden call", "Call notes saved to Slate"],
      ["trail", "Turning decisions into tasks", "6 tasks added to Trail"],
      ["echo", "Answering Sana in #halden-launch", "Reply drafted in Echo"],
      ["slate", "Writing the weekly client update", "Update drafted in Slate"],
      ["vista", "Preparing the update for the client", "Ready to share on Vista"],
    ];
    const arms = $$("[data-arm]", orbit), now = $("[data-now]"), icon = $("[data-now-icon]"), done = $("[data-done]");
    let j = 0;
    const step = () => {
      const [k, doing, result] = JOBS[j % JOBS.length];
      arms.forEach(a => a.classList.toggle("on", a.dataset.arm === k));
      if (now) now.textContent = doing;
      if (icon) { icon.className = "ai sm t-" + k; $("use", icon).setAttribute("href", "#i-" + k); }
      if (done) setTimeout(() => (done.textContent = result), 1400);
      j++;
    };
    step();
    if (!reduce) {
      let timer = null;
      new IntersectionObserver(([e]) => { clearInterval(timer); if (e.isIntersecting) timer = setInterval(step, 3200); }, { threshold: 0.2 }).observe(orbit);
    }
    if (hasG && !reduce) gsap.to("[data-mig]", { y: -10, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
  }

  const nf = $("[data-news]");
  if (nf) nf.addEventListener("submit", e => { e.preventDefault(); $("button", nf).textContent = "Subscribed"; });

  addEventListener("load", () => hasG && ScrollTrigger.refresh());
})();
