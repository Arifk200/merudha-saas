/* Merudha homepage
   1 Header & menu · 2 Reveal · 3 Hero task list · 4 Trail feature focus · 5 Access dialog */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* 1 Header & menu ------------------------------------------------------- */
  const header = $('[data-header]');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burger = $('[data-burger]');
  const mmenu = $('[data-mmenu]');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mmenu.hidden = !open;
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', mmenu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  matchMedia('(min-width: 1081px)').addEventListener('change', (m) => m.matches && setMenu(false));

  // Products dropdown: hover/focus handled in CSS; click toggles for touch and keyboard.
  const drop = $('.nav__drop');
  const dropToggle = $('[data-drop-toggle]');
  dropToggle.addEventListener('click', (e) => {
    if (matchMedia('(hover: none)').matches) {
      e.preventDefault();
      const open = drop.classList.toggle('is-open');
      dropToggle.setAttribute('aria-expanded', open);
    }
  });
  addEventListener('click', (e) => { if (!drop.contains(e.target)) drop.classList.remove('is-open'); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { drop.classList.remove('is-open'); setMenu(false); } });
  $$('.drop a', drop).forEach((a) => a.addEventListener('click', () => drop.classList.remove('is-open')));

  // Highlight the nav link for the section in view
  const map = { top: 'Home', ecosystem: 'Products', trail: 'Products', why: 'About', contact: 'Contact' };
  const navLinks = $$('.nav__link');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const label = map[e.target.id];
      navLinks.forEach((l) => l.classList.toggle('is-active', l.textContent.trim() === label));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(map).forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });

  /* 2 Reveal on scroll ---------------------------------------------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  /* 3 Hero task list: ticking a task updates its row ---------------------- */
  $$('[data-tasklist] .row input').forEach((box) => {
    box.addEventListener('change', () => {
      const row = box.closest('.row');
      const pill = $('.pill', row);
      const was = row.dataset.was || (pill.classList.contains('pill--prog') ? 'In progress' : 'To do');
      row.dataset.was = was;
      row.classList.toggle('is-done', box.checked);
      pill.className = 'pill' + (box.checked ? ' pill--done' : was === 'In progress' ? ' pill--prog' : '');
      pill.textContent = box.checked ? 'Done' : was;
    });
  });

  /* 4 Trail: feature list drives the highlighted region of the UI --------- */
  const trail = $('[data-trail]');
  if (trail) {
    const feats = $$('.feat', trail);
    const focus = (name) => {
      trail.dataset.focus = name;
      feats.forEach((f) => {
        const on = f.dataset.f === name;
        f.classList.toggle('is-on', on);
        f.setAttribute('aria-pressed', on);
      });
    };
    feats.forEach((f) => {
      f.setAttribute('aria-pressed', f.classList.contains('is-on'));
      f.addEventListener('click', () => focus(f.dataset.f));
      f.addEventListener('mouseenter', () => matchMedia('(hover: hover)').matches && focus(f.dataset.f));
    });
  }

  /* 5 Access dialog (front-end only: wire `submit` to your backend) -------- */
  const dlg = $('#access');
  const form = $('[data-access-form]', dlg);
  const done = $('[data-dlg-done]', dlg);
  const copy = {
    signup: { title: 'Get started with Trail', sub: 'Create your workspace. No credit card needed.', btn: 'Create workspace',
      swap: 'Already have an account? <button type="button" data-mode-to="signin">Sign in</button>' },
    signin: { title: 'Welcome back', sub: 'Sign in to your Merudha workspace.', btn: 'Sign in',
      swap: 'New to Merudha? <button type="button" data-mode-to="signup">Get started</button>' },
  };
  const setMode = (mode) => {
    const c = copy[mode];
    dlg.dataset.mode = mode;
    $('[data-dlg-title]', dlg).textContent = c.title;
    $('[data-dlg-sub]', dlg).textContent = c.sub;
    $('[data-dlg-btn]', dlg).textContent = c.btn;
    $('[data-dlg-switch]', dlg).innerHTML = c.swap;
    $('[data-dlg-err]', dlg).hidden = true;
    form.hidden = false; done.hidden = true;
  };
  const openDlg = (mode) => {
    setMode(mode);
    form.reset();
    setMenu(false);
    dlg.showModal();
    $('input[name=email]', dlg).focus();
  };
  $$('[data-open]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); openDlg(a.dataset.open); }));
  dlg.addEventListener('click', (e) => {
    const sw = e.target.closest('[data-mode-to]');
    if (sw) { setMode(sw.dataset.modeTo); form.reset(); return; }
    if (e.target.closest('[data-dlg-close]') || e.target === dlg) dlg.close();   // click on backdrop
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = $('[data-dlg-err]', dlg);
    const email = form.email.value.trim();
    const signin = dlg.dataset.mode === 'signin';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'Please enter a valid work email.'; err.hidden = false; form.email.focus(); return; }
    if (signin && !form.password.value) { err.textContent = 'Please enter your password.'; err.hidden = false; form.password.focus(); return; }
    err.hidden = true;
    form.hidden = true; done.hidden = false;
    $('[data-done-title]', dlg).textContent = signin ? 'Sign-in isn’t live yet' : 'You’re on the list';
    $('[data-done-text]', dlg).textContent = signin
      ? 'Accounts are opening soon. We’ll let you know at ' + email + ' when you can sign in.'
      : 'Thanks. We’ll send next steps for your Trail workspace to ' + email + '.';
  });

  const year = $('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
