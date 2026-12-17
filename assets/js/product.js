/* Product pages: tabs, switches, copy, brand colour, sample questions, reveal */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
  }), { threshold: 0.06 });
  $$('.rv').forEach(el => seen.observe(el));

  $$('[data-tabs]').forEach(root => {
    const tabs = $$('[role="tab"]', root);
    const show = i => tabs.forEach((t, n) => {
      const on = n === i;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    tabs.forEach((t, i) => {
      t.tabIndex = i ? -1 : 0;
      t.addEventListener('click', () => show(i));
      t.addEventListener('keydown', e => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const next = (i + step + tabs.length) % tabs.length;
        show(next);
        tabs[next].focus();
      });
    });
  });

  $$('[data-sw]').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true')));

  $$('[data-copy]').forEach(b => b.addEventListener('click', () => {
    navigator.clipboard?.writeText(b.dataset.copy).catch(() => {});
    const label = b.textContent;
    b.textContent = 'Copied';
    setTimeout(() => (b.textContent = label), 1600);
  }));

  $$('[data-color]').forEach(b => b.addEventListener('click', () => {
    b.closest('.brandbox').style.setProperty('--brand', b.dataset.color);
    $$('[data-color]').forEach(x => x.setAttribute('aria-pressed', x === b));
  }));

  const ask = $('[data-ask]');
  if (ask) $$('button', ask).forEach(b => b.addEventListener('click', () => {
    $$('button', ask).forEach(x => x.setAttribute('aria-pressed', x === b));
    $('[data-you]', ask).textContent = b.textContent;
    $('[data-text]', ask).textContent = b.dataset.a;
    $('[data-src]', ask).textContent = b.dataset.s;
  }));
})();
