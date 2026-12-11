/* Merudha — Home interactions
   problem scene · ecosystem picker · how-it-works stepper · Trail feature focus */
(() => {
  'use strict';
  const { $, $$ } = window.Merudha;

  /* Tabs helper: click + arrow-key navigation ------------------------------ */
  function tabs(root, tabSel, onShow) {
    const list = $$(tabSel, root);
    const show = (i, focus) => {
      list.forEach((t, j) => { t.classList.toggle('is-on', i === j); t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; });
      onShow(list[i], i);
      if (focus) list[i].focus();
    };
    list.forEach((t, i) => {
      t.addEventListener('click', () => show(i));
      t.addEventListener('keydown', (e) => {
        const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (k) { e.preventDefault(); show((i + k + list.length) % list.length, true); }
      });
    });
    show(0);
    return show;
  }

  /* Problem: scattered tools → one workspace -------------------------------- */
  const chaos = $('[data-chaos]');
  if (chaos) {
    const btns = $$('[data-s]', chaos), cap = $('[data-cap]', chaos);
    const text = { before: 'Six tools, six logins, and no single picture of the work.', after: 'One workspace. Tasks, people and conversations linked to the same project.' };
    let touched = false;
    const set = (s) => {
      chaos.dataset.state = s; cap.textContent = text[s];
      btns.forEach((b) => { const on = b.dataset.s === s; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
    };
    btns.forEach((b) => b.addEventListener('click', () => { touched = true; set(b.dataset.s); }));
    // Play the transition once when the scene scrolls into view (unless the visitor already chose).
    new IntersectionObserver((es, o) => {
      if (!es[0].isIntersecting) return;
      o.disconnect();
      setTimeout(() => { if (!touched) set('after'); }, 1400);
    }, { threshold: 0.6 }).observe(chaos);
  }

  /* Ecosystem picker ------------------------------------------------------- */
  const picker = $('[data-picker]');
  if (picker) {
    const panels = $$('[data-panel]', picker);
    tabs(picker, '[role=tab]', (t) => panels.forEach((p) => { p.hidden = p.dataset.panel !== t.dataset.p; }));
  }

  /* How it works ----------------------------------------------------------- */
  const how = $('[data-steps]');
  if (how) {
    const scenes = $$('[data-scene]', how);
    const cap = document.createElement('p');
    cap.className = 'how__cap';
    $('.scenes', how).prepend(cap);
    tabs(how, '[data-step]', (t) => {
      scenes.forEach((s) => { s.hidden = s.dataset.scene !== t.dataset.step; });
      cap.textContent = $('small', t).textContent;
    });

    // Scene 1: add tasks
    const list = $('[data-tasklist]', how);
    $('[data-addtask]', how).addEventListener('submit', (e) => {
      e.preventDefault();
      const v = e.target.t.value.trim();
      if (!v) return;
      const li = document.createElement('li');
      li.innerHTML = '<svg class="ico"><use href="#i-grip"/></svg>';
      li.append(v);
      list.append(li);
      e.target.reset();
      if (list.children.length > 5) list.firstElementChild.remove();
    });

    // Scene 2: reassign
    const team = [['Maya', 'p-maya'], ['Lena', 'p-lena'], ['Dan', 'p-dan'], ['Inés', 'p-inez']];
    const root = window.Merudha.root;
    $$('.as__who', how).forEach((b) => b.addEventListener('click', () => {
      const cur = team.findIndex((t) => t[0] === $('i', b).textContent);
      const next = team[(cur + 1) % team.length];
      $('i', b).textContent = next[0];
      $('img', b).src = `${root}assets/img/${next[1]}.jpg`;
    }));
  }

  /* Trail: feature list drives the highlighted region ---------------------- */
  const focuser = $('[data-focuser]');
  if (focuser) {
    const feats = $$('.feat', focuser);
    const focus = (name) => {
      focuser.dataset.focus = name;
      feats.forEach((f) => { const on = f.dataset.f === name; f.classList.toggle('is-on', on); f.setAttribute('aria-pressed', on); });
    };
    feats.forEach((f) => {
      f.setAttribute('aria-pressed', f.classList.contains('is-on'));
      f.addEventListener('click', () => focus(f.dataset.f));
      f.addEventListener('mouseenter', () => matchMedia('(hover: hover)').matches && focus(f.dataset.f));
    });
    // Using a region also lights it up
    $('[data-task-panel]', focuser)?.addEventListener('focusin', () => focus('collab'));
  }
})();

/* Migoi agents + permission toggles */
(() => {
  const { $, $$ } = window.Merudha;
  const root = $('[data-agents]');
  if (root) {
    const tabs = $$('.ag__t', root), panes = $$('[data-agp]', root);
    tabs.forEach((t) => t.addEventListener('click', () => {
      tabs.forEach((x) => { const on = x === t; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on); });
      panes.forEach((p) => { p.hidden = p.dataset.agp !== t.dataset.ag; });
    }));
    $$('.ag__ok button', root).forEach((b) => b.addEventListener('click', () => {
      const box = b.parentElement; box.innerHTML = b === box.firstElementChild ? '<span class="ag__done">Done. Nothing else changed.</span>' : '<span class="ag__done">Okay, no changes made.</span>';
    }));
  }
  $$('[data-perm] .perm__r button').forEach((b) => b.addEventListener('click', () => b.classList.toggle('on')));
})();

/* Role tabs */
(() => {
  const { $, $$ } = window.Merudha;
  const root = $('[data-roles]'); if (!root) return;
  const tabs = $$('.rl__t', root), panes = $$('[data-rlp]', root);
  tabs.forEach((t) => t.addEventListener('click', () => {
    tabs.forEach((x) => { const on = x === t; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on); });
    panes.forEach((p) => { p.hidden = p.dataset.rlp !== t.dataset.rl; });
  }));
})();

/* Why: expanding principle cards */
(() => {
  const { $, $$ } = window.Merudha;
  const root = $('[data-why]'); if (!root) return;
  const cards = $$('.wx', root);
  const on = (c) => cards.forEach((x) => x.classList.toggle('is-on', x === c));
  cards.forEach((c) => { c.addEventListener('mouseenter', () => on(c)); c.addEventListener('focus', () => on(c)); c.addEventListener('click', () => on(c)); });
})();
/* Migoi: typing effect when switching agent */
(() => {
  const { $, $$ } = window.Merudha;
  const root = $('[data-agents]'); if (!root) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let timer;
  $$('.ag__t', root).forEach((t) => t.addEventListener('click', () => {
    const pane = $('[data-agp="' + t.dataset.ag + '"]', root); if (!pane) return;
    const p = $('.ag__a p', pane), rest = $$('.ag__a small, .ag__ok', pane);
    if (!p) return;
    const full = p.dataset.full || (p.dataset.full = p.textContent);
    clearInterval(timer); p.textContent = ''; rest.forEach((r) => { r.style.visibility = 'hidden'; });
    let i = 0;
    timer = setInterval(() => {
      i += 2; p.textContent = full.slice(0, i);
      if (i >= full.length) { clearInterval(timer); p.textContent = full; rest.forEach((r) => { r.style.visibility = ''; }); }
    }, 16);
  }));
})();
