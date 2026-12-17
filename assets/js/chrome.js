/* Shared header and footer behaviour */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const head = $('[data-mhead]');
  const dd = $('[data-mdd]'), ddBtn = $('[data-mdd-btn]');
  const burger = $('[data-mburger]'), drawer = $('#m-drawer');
  const canHover = matchMedia('(hover: hover)').matches;
  const hero = $('[data-hf],[data-hero]');

  /* transparent over the home hero (text follows the slide), solid elsewhere */
  const paint = () => {
    const over = !!hero && hero.getBoundingClientRect().bottom > 72;
    head.classList.toggle('is-solid', !over || scrollY > 24);
    head.classList.toggle('is-light', over && scrollY <= 24 && hero.dataset.theme === 'light');
  };
  addEventListener('scroll', paint, { passive: true });
  addEventListener('hero:theme', paint);
  paint();

  let timer, openedAt = 0;
  const setMenu = open => {
    clearTimeout(timer);
    if (open && !dd.classList.contains('is-open')) openedAt = Date.now();
    dd.classList.toggle('is-open', open);
    ddBtn.setAttribute('aria-expanded', open);
  };
  if (canHover) {
    dd.addEventListener('mouseenter', () => setMenu(true));
    dd.addEventListener('mouseleave', () => { timer = setTimeout(() => setMenu(false), 160); });
  }
  /* a click right after hover-open should not shut the menu again */
  ddBtn.addEventListener('click', () => setMenu(!dd.classList.contains('is-open') || Date.now() - openedAt < 400));
  dd.addEventListener('focusout', e => { if (!dd.contains(e.relatedTarget)) setMenu(false); });
  document.addEventListener('click', e => { if (!dd.contains(e.target)) setMenu(false); });

  const setDrawer = open => {
    drawer.hidden = !open;
    head.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setDrawer(drawer.hidden));
  drawer.addEventListener('click', e => { if (e.target.closest('a')) setDrawer(false); });
  matchMedia('(min-width: 981px)').addEventListener('change', e => { if (e.matches) setDrawer(false); });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (dd.classList.contains('is-open')) { setMenu(false); ddBtn.focus(); }
    if (!drawer.hidden) { setDrawer(false); burger.focus(); }
  });

  /* links with no destination yet must not jump to the top */
  document.querySelectorAll('.m-head a[href="#"],.m-foot a[href="#"]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
  $('[data-mnews]').addEventListener('submit', e => {
    e.preventDefault();
    $('.m-msg').textContent = 'Preview only: this form is not connected yet, so nothing was sent.';
  });
})();
