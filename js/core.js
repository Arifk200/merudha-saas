/* Merudha — shared behaviour (every page)
   header · mega menu · mobile drawer · reveal · access dialog · demo forms */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const M = (window.Merudha = window.Merudha || {});
  M.$ = $; M.$$ = $$;
  M.root = document.documentElement.dataset.root || '';
  M.reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header ---------------------------------------------------------------- */
  const header = $('[data-header]');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mega menu: hover/focus on pointer devices, tap-to-open on touch ------- */
  const item = $('[data-mega]');
  const toggle = $('[data-mega-toggle]');
  let closeTimer;
  const setMega = (open) => {
    item.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
    header.classList.toggle('is-mega', open);
  };
  const canHover = () => matchMedia('(hover: hover)').matches;
  item.addEventListener('mouseenter', () => { if (canHover()) { clearTimeout(closeTimer); setMega(true); } });
  item.addEventListener('mouseleave', () => { if (canHover()) closeTimer = setTimeout(() => setMega(false), 140); });
  item.addEventListener('focusin', () => setMega(true));
  item.addEventListener('focusout', (e) => { if (!item.contains(e.relatedTarget)) setMega(false); });
  toggle.addEventListener('click', (e) => {
    if (!canHover() && !item.classList.contains('is-open')) { e.preventDefault(); setMega(true); }
  });
  addEventListener('click', (e) => { if (!item.contains(e.target)) setMega(false); });

  /* Mobile drawer --------------------------------------------------------- */
  const burger = $('[data-burger]');
  const drawer = $('[data-drawer]');
  const setDrawer = (open) => {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    drawer.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setDrawer(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', drawer).forEach((a) => a.addEventListener('click', () => setDrawer(false)));
  const acc = $('[data-acc]', drawer);
  acc.addEventListener('click', () => {
    const open = acc.getAttribute('aria-expanded') !== 'true';
    acc.setAttribute('aria-expanded', open);
    acc.nextElementSibling.hidden = !open;
  });
  matchMedia('(min-width: 1081px)').addEventListener('change', (m) => m.matches && setDrawer(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { setDrawer(false); setMega(false); } });

  /* Reveal on scroll (staggered children via [data-stagger]) --------------- */
  $$('[data-stagger]').forEach((c) => [...c.children].forEach((el, i) => { el.classList.add('reveal'); el.style.setProperty('--i', i); }));
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  /* Access dialog (front-end only — wire submit to your backend) ----------- */
  const dlg = $('#access');
  const form = $('[data-access-form]', dlg);
  const done = $('[data-dlg-done]', dlg);
  let product = '';
  const copy = {
    signup: () => ({ title: 'Get started with Trail', sub: 'Create your workspace. No credit card needed.', btn: 'Create workspace',
      swap: 'Already have an account? <button type="button" data-mode-to="signin">Sign in</button>' }),
    signin: () => ({ title: 'Welcome back', sub: 'Sign in to your Merudha workspace.', btn: 'Sign in',
      swap: 'New to Merudha? <button type="button" data-mode-to="signup">Get started</button>' }),
    notify: () => ({ title: `Get notified about ${product}`, sub: `Leave your email and we’ll tell you when ${product} is ready.`, btn: 'Notify me',
      swap: 'Want Trail today? <button type="button" data-mode-to="signup">Get started</button>' }),
  };
  const setMode = (mode) => {
    const c = copy[mode]();
    dlg.dataset.mode = mode;
    $('[data-dlg-title]', dlg).textContent = c.title;
    $('[data-dlg-sub]', dlg).textContent = c.sub;
    $('[data-dlg-btn]', dlg).textContent = c.btn;
    $('[data-dlg-switch]', dlg).innerHTML = c.swap;
    $('[data-dlg-err]', dlg).hidden = true;
    form.hidden = false; done.hidden = true;
  };
  M.openAccess = (mode, prod) => {
    product = prod || product;
    setMode(mode); form.reset();
    setDrawer(false);
    dlg.showModal();
    $('input[name=email]', dlg).focus();
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-open]');
    if (!a) return;
    e.preventDefault();
    M.openAccess(a.dataset.open, a.dataset.product);
  });
  dlg.addEventListener('click', (e) => {
    const sw = e.target.closest('[data-mode-to]');
    if (sw) { setMode(sw.dataset.modeTo); form.reset(); return; }
    if (e.target.closest('[data-dlg-close]') || e.target === dlg) dlg.close();
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = $('[data-dlg-err]', dlg);
    const mode = dlg.dataset.mode;
    const email = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'Please enter a valid work email.'; err.hidden = false; form.email.focus(); return; }
    if (mode === 'signin' && !form.password.value) { err.textContent = 'Please enter your password.'; err.hidden = false; form.password.focus(); return; }
    err.hidden = true; form.hidden = true; done.hidden = false;
    $('[data-done-title]', dlg).textContent = mode === 'signin' ? 'Sign-in isn’t live yet' : mode === 'notify' ? 'We’ll be in touch' : 'You’re on the list';
    $('[data-done-text]', dlg).textContent = mode === 'signin'
      ? `Accounts are opening soon. We’ll email ${email} when you can sign in.`
      : mode === 'notify' ? `Thanks. We’ll email ${email} when ${product} is ready.`
      : `Thanks. We’ll send next steps for your Trail workspace to ${email}.`;
  });

  /* Inline demo forms (newsletter, contact) -------------------------------- */
  $$('[data-demo-form]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = $('[data-msg]', f);
    const bad = [...f.elements].find((el) => el.required && !el.value.trim());
    const email = f.elements.email;
    if (bad || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()))) {
      msg.textContent = bad && bad !== email ? 'Please fill in the required fields.' : 'Please enter a valid email address.';
      msg.classList.remove('is-ok');
      (bad || email).focus();
      return;
    }
    msg.textContent = f.dataset.ok || 'Thanks, you’re on the list.';
    msg.classList.add('is-ok');
    f.classList.add('is-sent');
    if (f.dataset.reset !== 'false') f.reset();
  }));

  const y = $('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
