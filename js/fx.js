/* Merudha — motion & interaction layer */
(() => {
  'use strict';
  const { $, $$ } = window.Merudha;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Scroll progress + header hide-on-scroll-down */
  const bar = document.createElement('div'); bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
  const header = $('.header'); let lastY = scrollY, tick = false;
  const onScroll = () => {
    tick = false;
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? Math.min(scrollY / h, 1) : 0})`;
    if (header && !reduce) {
      const open = document.body.classList.contains('nav-open') || $('.mega.is-open');
      header.classList.toggle('is-hidden', !open && scrollY > lastY + 4 && scrollY > 400);
      if (scrollY < lastY - 4 || scrollY < 400) header.classList.remove('is-hidden');
    }
    lastY = scrollY;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* Headline word reveal */
  const heads = $$('.hero__title, .h1, .h2, .cta h2, .statement');
  heads.forEach((h) => {
    if (reduce || h.querySelector('*')) return;           // leave headings with inline markup alone
    let i = 0;
    h.innerHTML = h.textContent.split(/\s+/).map((w) => `<span class="w"><i style="--i:${i++}">${w}</i></span>`).join(' ');
  });
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-split'); io.unobserve(e.target); } }), { threshold: .3 });
  heads.forEach((h) => io.observe(h));

  /* Count-up */
  const cio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const to = +e.target.dataset.count, t0 = performance.now();
    if (reduce) { e.target.textContent = to; return; }
    (function step(t) { const p = Math.min((t - t0) / 1400, 1); e.target.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(t0);
  }), { threshold: .6 });
  $$('[data-count]').forEach((n) => cio.observe(n));

  /* Ripple on buttons (any pointer) */
  document.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.btn'); if (!b || reduce) return;
    const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2.2, d = document.createElement('span');
    d.className = 'rip'; d.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    b.appendChild(d); setTimeout(() => d.remove(), 650);
  });

  if (!fine || reduce) return;

  /* Spotlight */
  $$('.rm, .person, .use, .issues li, .ways li, .principles > *, .hub__n, .vnote, .pairs li, .road > div, .eco__panel').forEach((el) => {
    el.classList.add('spot');
    el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', e.clientX - r.left + 'px'); el.style.setProperty('--my', e.clientY - r.top + 'px'); });
  });

  /* Tilt (auto-applied to hero + featured product UIs and photos) */
  $$('.hero__ui, .thero__ui > *, .about-photo img, .stage__panel').forEach((el) => el.setAttribute('data-tilt', ''));
  $$('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.classList.add('is-tilting'); el.style.setProperty('--ry', (x * 3).toFixed(2) + 'deg'); el.style.setProperty('--rx', (-y * 3).toFixed(2) + 'deg');
    });
    el.addEventListener('pointerleave', () => { el.classList.remove('is-tilting'); el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg'); });
  });

  /* Hero parallax for chips */
  const stage = $('.hero__stage');
  if (stage) {
    const chips = $$('.chip', stage); chips.forEach((c, i) => { c.classList.add('float'); if (i) c.classList.add('float--b'); });
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      chips.forEach((c, i) => { const k = i ? -1 : 1; c.style.transform = `translate(${x * 36 * k}px, ${y * 24 * k}px)`; });
    });
    stage.addEventListener('pointerleave', () => chips.forEach((c) => (c.style.transform = '')));
  }

  /* Magnetic large buttons */
  $$('.btn--lg').forEach((b) => {
    b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${((e.clientX - r.left) / r.width - .5) * 8}px, ${((e.clientY - r.top) / r.height - .5) * 6}px)`; });
    b.addEventListener('pointerleave', () => (b.style.transform = ''));
  });
})();
