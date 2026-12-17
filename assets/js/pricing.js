/* Pricing: currency and billing switches, and the cost estimate. Numbers follow MRD-COM-2026-V1. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RATE = { growth: { um: 10, ua: 8, im: 449, ia: 349 }, business: { um: 19, ua: 15, im: 899, ia: 699 } };
  let cur = 'usd', cycle = 'a', tier = 'business';
  const calc = $('[data-calc]');

  const fmt = n => cur === 'usd'
    ? '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: n % 1 ? 2 : 0 })
    : '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: n % 1 ? 2 : 0 });

  const paintPrices = () => {
    const inr = cur === 'inr';
    $$('[data-usd]').forEach(e => (e.textContent = inr ? e.dataset.inr : e.dataset.usd));
    $$('.amt').forEach(e => (e.textContent = e.getAttribute(`data-${inr ? 'i' : 'u'}${cycle}`)));
    $$('[data-y]').forEach(e => {
      const d = e.dataset;
      e.textContent = cycle === 'a' ? (inr ? d.yi : d.y) : (inr && d.mi ? d.mi : d.m);
    });
  };

  const paintCalc = () => {
    const seats = +$('[data-seats]', calc).value;
    const starterOk = seats <= 10;
    $('[data-tier="starter"]', calc).disabled = !starterOk;
    if (!starterOk && tier === 'starter') tier = 'growth';
    $$('[data-tier]', calc).forEach(b => b.setAttribute('aria-pressed', b.dataset.tier === tier));

    const free = tier === 'starter';
    const per = free ? 0 : RATE[tier][(cur === 'usd' ? 'u' : 'i') + cycle];
    const founderBox = $('[data-founder]', calc);
    founderBox.disabled = free || cycle !== 'a';
    const founder = founderBox.checked && !founderBox.disabled;
    const base = Math.round(per * seats * (founder ? 0.7 : 1) * 100) / 100;
    let extra = 0;
    $$('[data-add]', calc).forEach(a => {
      a.disabled = free;
      if (a.checked && !free) extra += +a.dataset[cur === 'usd' ? 'u' : 'i'];
    });
    const month = base + extra;

    $('[data-n]', calc).textContent = seats;
    $('[data-plan]', calc).textContent = free ? 'Starter, free forever' : `${tier[0].toUpperCase() + tier.slice(1)}, billed ${cycle === 'a' ? 'yearly' : 'monthly'}`;
    $('[data-total]', calc).textContent = fmt(month);
    $('[data-year]', calc).textContent = free ? 'No card needed' : `${fmt(Math.round(month * 12 * 100) / 100)} a year, before tax`;
    $('[data-base]', calc).textContent = fmt(base);
    $('[data-extra]', calc).textContent = fmt(extra);
    $('[data-note]', calc).textContent = seats >= 50
      ? 'With 50 or more seats, Enterprise adds SSO, data residency and an uptime SLA.'
      : free ? 'Add-on packs are for Growth and Business.' : '';
  };

  const paint = () => { paintPrices(); paintCalc(); };
  const choose = (attr, set) => $$(`[data-${attr}]`).forEach(b => b.addEventListener('click', () => {
    set(b.getAttribute(`data-${attr}`));
    $$(`[data-${attr}]`).forEach(x => x.setAttribute('aria-pressed', x === b));
    paint();
  }));
  choose('cur', v => (cur = v));
  choose('cycle', v => (cycle = v));
  $$('[data-tier]', calc).forEach(b => b.addEventListener('click', () => { tier = b.dataset.tier; paintCalc(); }));
  calc.addEventListener('input', paintCalc);
  paint();
})();
