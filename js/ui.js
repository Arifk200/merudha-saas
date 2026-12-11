/* Merudha — Trail product UI
   One shared data model drives every preview on a page: change a task in one
   place (tick it, drag it, comment on it) and every other view updates.

   Mount points
     [data-trail-ui]    data-views="list,board,timeline,workload" data-default="list"
                        data-chrome="app|none"   data-side="true|false"
     [data-task-panel]  task detail + comments for the selected task
     [data-stats]       data-variant="strip|panel"                                   */
(() => {
  'use strict';
  const M = window.Merudha;
  const { $, $$ } = M;
  const IMG = M.root + 'assets/img/';

  /* Data ------------------------------------------------------------------ */
  const PEOPLE = {
    maya: { name: 'Maya', role: 'Product lead', img: IMG + 'p-maya.jpg' },
    dan:  { name: 'Dan',  role: 'Engineering',  img: IMG + 'p-dan.jpg' },
    ines: { name: 'Inés', role: 'Research',     img: IMG + 'p-inez.jpg' },
    lena: { name: 'Lena', role: 'Design',       img: IMG + 'p-lena.jpg' },
  };
  const TODAY = 9; // "today" is Apr 9 in the demo project
  const ORDER = ['todo', 'doing', 'done'];
  const LABEL = { todo: 'To do', doing: 'In progress', done: 'Done' };
  const PILL = { todo: '', doing: ' pill--prog', done: ' pill--done' };
  const CAPACITY = 3;

  const tasks = [
    { id: 1, t: 'Write launch brief',     tag: 'Content',     who: 'maya', s: 'done',  start: 1,  due: 3,  pri: 2 },
    { id: 8, t: 'Brand assets handoff',   tag: 'Design',      who: 'lena', s: 'done',  start: 1,  due: 5,  pri: 1 },
    { id: 4, t: 'Customer interviews',    tag: 'Research',    who: 'ines', s: 'doing', start: 2,  due: 14, pri: 2 },
    { id: 2, t: 'Design onboarding flow', tag: 'Design',      who: 'lena', s: 'doing', start: 4,  due: 12, pri: 3 },
    { id: 6, t: 'QA the mobile build',    tag: 'Engineering', who: 'dan',  s: 'doing', start: 12, due: 18, pri: 3 },
    { id: 3, t: 'Set up billing',         tag: 'Engineering', who: 'dan',  s: 'todo',  start: 15, due: 22, pri: 2 },
    { id: 5, t: 'Pricing page copy',      tag: 'Content',     who: 'maya', s: 'todo',  start: 17, due: 24, pri: 1 },
    { id: 7, t: 'Launch day checklist',   tag: 'Operations',  who: 'lena', s: 'todo',  start: 24, due: 29, pri: 3 },
  ];
  const subtasks = {
    2: [['Map the first-run steps', true], ['Wireframes reviewed', true], ['Prototype for testing', false]],
    3: [['Choose payment provider', false], ['Add plans and prices', false], ['Test checkout', false]],
    6: [['Smoke-test iOS', true], ['Smoke-test Android', false], ['Fix blocking bugs', false]],
  };
  const comments = {
    2: [{ who: 'dan', t: 'Can we keep it to three steps? The billing screen needs room.' },
        { who: 'lena', t: 'Yes, merging steps two and three. Prototype tomorrow.' }],
    6: [{ who: 'dan', t: 'Two blocking bugs left on Android. Fix landing today.' }],
  };
  const state = { tasks, sel: 2, subtasks, comments };

  /* Store ----------------------------------------------------------------- */
  const subs = new Set();
  const emit = (change) => subs.forEach((fn) => fn(change));
  const byId = (id) => tasks.find((x) => x.id === +id);
  const prev = {};
  const api = {
    state, PEOPLE, TODAY, ORDER, LABEL,
    subscribe: (fn) => subs.add(fn),
    setStatus(id, s) { const t = byId(id); if (!t || t.s === s) return; prev[id] = t.s; t.s = s; emit({ type: 'status', id: +id }); },
    toggleDone(id) { const t = byId(id); this.setStatus(id, t.s === 'done' ? (prev[id] && prev[id] !== 'done' ? prev[id] : 'doing') : 'done'); },
    advance(id) { const t = byId(id); this.setStatus(id, ORDER[(ORDER.indexOf(t.s) + 1) % ORDER.length]); },
    select(id) { state.sel = +id; emit({ type: 'select', id: +id }); },
    comment(id, text) { (comments[id] = comments[id] || []).push({ who: 'you', t: text }); emit({ type: 'comment', id: +id }); },
    toggleSub(id, i) { const s = subs_(id); s[i][1] = !s[i][1]; emit({ type: 'sub', id: +id }); },
    byId,
    counts() {
      const c = { todo: 0, doing: 0, done: 0 };
      tasks.forEach((x) => c[x.s]++);
      return { ...c, total: tasks.length, pct: Math.round((c.done / tasks.length) * 100) };
    },
    openByPerson(k) { return tasks.filter((x) => x.who === k && x.s !== 'done'); },
  };
  const subs_ = (id) => subtasks[id] || (subtasks[id] = [['Draft', false], ['Review', false], ['Finalise', false]]);
  M.trail = api;

  /* Helpers --------------------------------------------------------------- */
  const date = (d) => 'Apr ' + d;
  const av = (k, w = 22) => `<img src="${PEOPLE[k].img}" alt="${PEOPLE[k].name}" width="${w}" height="${w}" loading="lazy">`;
  const stack = () => `<div class="stack" aria-hidden="true">${Object.keys(PEOPLE).map((k) => `<img src="${PEOPLE[k].img}" alt="" width="28" height="28" loading="lazy">`).join('')}</div>`;
  const prio = (p) => `<span class="c-pri prio" data-p="${p}" aria-label="${['', 'Low', 'Medium', 'High'][p]} priority"><i></i><i></i><i></i></span>`;
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* Views ----------------------------------------------------------------- */
  const viewList = () => {
    const groups = ['doing', 'todo', 'done'].map((s) => {
      const rows = tasks.filter((x) => x.s === s).map((x) => `
        <label class="row${x.s === 'done' ? ' is-done' : ''}${state.sel === x.id ? ' is-sel' : ''}" data-id="${x.id}">
          <input type="checkbox"${x.s === 'done' ? ' checked' : ''} aria-label="Mark ${esc(x.t)} done">
          <span class="row__t">${x.t}</span>
          <span class="c-who who">${av(x.who)}${PEOPLE[x.who].name}</span>
          <span class="c-due">${date(x.due)}</span>${prio(x.pri)}
          <span class="pill${PILL[x.s]}">${LABEL[x.s]}</span>
        </label>`).join('');
      return `<p class="tbl__group">${LABEL[s]} <i>${tasks.filter((x) => x.s === s).length}</i></p>${rows}`;
    }).join('');
    return `<div class="tbl view"><div class="tbl__head"><span></span><span>Task</span><span class="c-who">Assignee</span><span class="c-due">Due</span><span class="c-pri">Priority</span><span>Status</span></div>${groups}</div>`;
  };

  const viewBoard = (moved) => {
    const cols = ORDER.map((s) => {
      const list = tasks.filter((x) => x.s === s);
      const cards = list.map((x) => `
        <div class="bcard${x.s === 'done' ? ' is-done' : ''}${state.sel === x.id ? ' is-sel' : ''}${moved === x.id ? ' is-moved' : ''}" draggable="true" data-id="${x.id}" tabindex="0">
          <small>${x.tag}</small><b>${x.t}</b>
          <p><span><svg class="ico"><use href="#i-cal"/></svg>${date(x.due)}${(comments[x.id] || []).length ? `<svg class="ico" style="margin-left:6px"><use href="#i-comment"/></svg>${comments[x.id].length}` : ''}</span>${av(x.who)}</p>
          <button class="bcard__mv" data-mv aria-label="Move ${esc(x.t)} to ${LABEL[ORDER[(ORDER.indexOf(s) + 1) % 3]]}" title="Move forward"><svg class="ico"><use href="#i-arrow"/></svg></button>
        </div>`).join('');
      return `<div class="bcol" data-s="${s}"><h4>${LABEL[s]} <i>${list.length}</i></h4><div class="bcol__list">${cards}</div></div>`;
    }).join('');
    return `<div class="board view">${cols}</div>`;
  };

  const viewTimeline = () => {
    const rows = [...tasks].sort((a, b) => a.start - b.start || a.due - b.due).map((x, i) => `
      <div class="tl__row" data-id="${x.id}">
        <span class="tl__name">${x.t}</span>
        <div class="tl__track"><div class="tl__bar" data-s="${x.s}" style="--l:${((x.start - 1) / 30) * 100}%;--w:${((x.due - x.start + 1) / 30) * 100}%;--i:${i}" title="${esc(x.t)} · ${date(x.start)} – ${date(x.due)}"><span>${PEOPLE[x.who].name}</span>${av(x.who, 18)}</div></div>
      </div>`).join('');
    return `<div class="tl view" style="--t:${(TODAY - 0.5) / 30}">
      <div class="tl__row tl__row--head"><span>April</span><div class="tl__weeks"><span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span></div></div>${rows}<span class="tl__today" aria-hidden="true"></span></div>`;
  };

  const viewWorkload = () => {
    const rows = Object.keys(PEOPLE).map((k) => {
      const mine = tasks.filter((x) => x.who === k);
      const open = mine.filter((x) => x.s !== 'done').length;
      const done = mine.length - open;
      const kinds = [...Array(open).fill(''), ...Array(done).fill('is-done'), ...Array(Math.max(0, CAPACITY - mine.length)).fill('is-empty')];
      return `<div class="wl__row"><div class="wl__who"><img src="${PEOPLE[k].img}" alt="" width="38" height="38" loading="lazy"><span>${PEOPLE[k].name}<small>${PEOPLE[k].role}</small></span></div>
        <div class="wl__blocks">${kinds.map((c, i) => `<i class="${c}" style="--i:${i}"></i>`).join('')}</div>
        <span class="wl__state${open > CAPACITY - 1 ? ' is-over' : ''}">${open} open · ${done} done${open > CAPACITY - 1 ? ' · at capacity' : ''}</span></div>`;
    }).join('');
    return `<div class="wl view">${rows}<p class="wl__note">One block per task: solid is open, light is done. Drag a card on the board and watch this update.</p></div>`;
  };

  const VIEWS = { list: ['List', viewList], board: ['Board', viewBoard], timeline: ['Timeline', viewTimeline], workload: ['Workload', viewWorkload] };

  /* UI mount -------------------------------------------------------------- */
  function mountUI(el) {
    const views = (el.dataset.views || 'list').split(',');
    const app = el.dataset.chrome !== 'none';
    const side = el.dataset.side !== 'false';
    const ui = { el, view: el.dataset.default || views[0], views };

    el.classList.add('ui');
    if (!app) el.classList.add('ui--bare');
    el.dataset.anim = 'on';
    const tabs = views.length > 1 ? `<div class="tabs" role="tablist" aria-label="Trail views">${views.map((v) => `<button role="tab" data-view="${v}">${VIEWS[v][0]}</button>`).join('')}<span class="tabs__r" aria-hidden="true"><svg class="ico"><use href="#i-filter"/></svg>Filter<svg class="ico"><use href="#i-search"/></svg></span></div>` : '';
    el.innerHTML = app ? `
      <div class="ui__shell${side ? '' : ' no-side'}">
        <aside class="ui__side">
          <div class="ws"><img src="${M.root}assets/mark.svg" alt="" width="22" height="18"><b>Studio North</b><svg class="ico"><use href="#i-down"/></svg></div>
          <nav class="ui__nav" aria-hidden="true"><a><svg class="ico"><use href="#i-home"/></svg>Home</a><a><svg class="ico"><use href="#i-task"/></svg>My tasks <i>6</i></a><a><svg class="ico"><use href="#i-inbox"/></svg>Inbox <i>3</i></a></nav>
          <p class="ui__label">Projects</p>
          <nav class="ui__nav" aria-hidden="true"><a class="is-on"><svg class="ico"><use href="#i-folder"/></svg>Spring launch</a><a><svg class="ico"><use href="#i-folder"/></svg>Website refresh</a><a><svg class="ico"><use href="#i-folder"/></svg>Client onboarding</a><a><svg class="ico"><use href="#i-folder"/></svg>Q2 planning</a></nav>
        </aside>
        <div class="ui__main">
          <div class="ui__top"><div><h3>Spring launch</h3><p data-sub></p></div>${stack()}</div>
          ${tabs}<div class="ui__body" data-body></div>
        </div>
      </div>` : `${tabs}<div class="ui__body" data-body></div>`;

    const body = $('[data-body]', el);
    let moved = null;
    const draw = () => {
      const keep = $('.board', body)?.scrollLeft || 0;
      body.innerHTML = ui.view === 'board' ? viewBoard(moved) : VIEWS[ui.view][1]();
      const b = $('.board', body); if (b) b.scrollLeft = keep;
      $$('.tabs button', el).forEach((t) => { const on = t.dataset.view === ui.view; t.classList.toggle('is-on', on); t.setAttribute('aria-selected', on); });
      const sub = $('[data-sub]', el);
      if (sub) sub.textContent = `Ships Apr 30 · ${tasks.length} tasks`;
    };
    draw();

    api.subscribe((c) => { el.dataset.anim = 'off'; moved = c.type === 'status' ? c.id : null; draw(); });

    el.addEventListener('click', (e) => {
      const tab = e.target.closest('.tabs button');
      if (tab) { ui.view = tab.dataset.view; el.dataset.anim = 'on'; moved = null; draw(); return; }
      const mv = e.target.closest('[data-mv]');
      if (mv) { api.advance(mv.closest('.bcard').dataset.id); return; }
      if (e.target.matches('.row input')) return;
      const hit = e.target.closest('[data-id]');
      if (hit) api.select(hit.dataset.id);
    });
    el.addEventListener('change', (e) => { if (e.target.matches('.row input')) api.toggleDone(e.target.closest('.row').dataset.id); });
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('.bcard')) api.select(e.target.dataset.id); });

    // Drag & drop on the board
    el.addEventListener('dragstart', (e) => {
      const card = e.target.closest?.('.bcard'); if (!card) return;
      e.dataTransfer.setData('text/plain', card.dataset.id); e.dataTransfer.effectAllowed = 'move';
      card.classList.add('is-drag');
    });
    el.addEventListener('dragend', (e) => { e.target.classList?.remove('is-drag'); $$('.bcol.is-over', el).forEach((c) => c.classList.remove('is-over')); });
    el.addEventListener('dragover', (e) => { const col = e.target.closest?.('.bcol'); if (!col) return; e.preventDefault(); $$('.bcol.is-over', el).forEach((c) => c !== col && c.classList.remove('is-over')); col.classList.add('is-over'); });
    el.addEventListener('drop', (e) => {
      const col = e.target.closest?.('.bcol'); if (!col) return;
      e.preventDefault(); col.classList.remove('is-over');
      api.setStatus(e.dataTransfer.getData('text/plain'), col.dataset.s);
    });
  }

  /* Task panel ------------------------------------------------------------ */
  function mountPanel(el) {
    el.classList.add('panel');
    const draw = (focusInput) => {
      const t = byId(state.sel); if (!t) return;
      const cm = comments[t.id] || [];
      el.innerHTML = `
        <div class="panel__h"><small>Spring launch · ${t.tag}</small><svg class="ico" aria-hidden="true"><use href="#i-x"/></svg></div>
        <h4>${t.t}</h4>
        <dl class="panel__meta">
          <div><dt>Status</dt><dd><span class="pill${PILL[t.s]}">${LABEL[t.s]}</span></dd></div>
          <div><dt>Assignee</dt><dd class="who">${av(t.who)}${PEOPLE[t.who].name}</dd></div>
          <div><dt>Due</dt><dd>${date(t.due)}</dd></div>
        </dl>
        <div class="subs">${subs_(t.id).map((s, i) => `<label><input type="checkbox" data-sub="${i}"${s[1] ? ' checked' : ''}><span>${s[0]}</span></label>`).join('')}</div>
        <div class="cmts" aria-live="polite">${cm.length ? cm.map((c) => `<div class="cmt">${c.who === 'you' ? '<span class="me">Y</span>' : av(c.who, 24)}<p><b>${c.who === 'you' ? 'You' : PEOPLE[c.who].name}</b>${esc(c.t)}</p></div>`).join('') : '<p class="cmts__none">No comments yet. Start the conversation.</p>'}</div>
        <form class="compose" data-compose autocomplete="off"><input name="c" placeholder="Write a comment…" aria-label="Write a comment" maxlength="240"><button aria-label="Send comment"><svg class="ico"><use href="#i-send"/></svg></button></form>`;
      if (focusInput) $('input[name=c]', el).focus();
    };
    draw();
    api.subscribe((c) => { if (c.type === 'sub') return; draw(c.type === 'comment'); });
    el.addEventListener('change', (e) => { if (e.target.dataset.sub !== undefined) api.toggleSub(state.sel, +e.target.dataset.sub); });
    el.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = e.target.c.value.trim();
      if (v) api.comment(state.sel, v);
    });
  }

  /* Stats ----------------------------------------------------------------- */
  function mountStats(el) {
    const panel = el.dataset.variant === 'panel';
    const draw = () => {
      const c = api.counts();
      if (!panel) {
        el.innerHTML = `<div class="sum__title"><b>Spring launch</b><span>Ships Apr 30</span></div>
          <div class="sum__prog"><div class="meter"><i style="--p:${c.pct}%"></i></div><span><b>${c.pct}%</b> · ${c.done} of ${c.total} tasks</span></div>${stack()}`;
        return;
      }
      const ppl = Object.keys(PEOPLE).map((k) => {
        const mine = tasks.filter((x) => x.who === k), d = mine.filter((x) => x.s === 'done').length;
        return `<div class="stats__p">${av(k, 26)}<span>${PEOPLE[k].name}</span><div class="meter"><i style="--p:${mine.length ? (d / mine.length) * 100 : 0}%"></i></div><em>${d}/${mine.length}</em></div>`;
      }).join('');
      el.innerHTML = `<div class="stats__big"><div class="stats__pct">${c.pct}<small>%</small></div><div class="stats__lbl"><b>Spring launch</b>${c.done} of ${c.total} tasks complete · ships Apr 30</div></div>
        <div class="meter" style="height:8px"><i style="--p:${c.pct}%"></i></div>
        <div class="stats__cnt"><div><b>${c.todo}</b><span>To do</span></div><div><b>${c.doing}</b><span>In progress</span></div><div><b>${c.done}</b><span>Done</span></div></div>
        <div class="stats__ppl">${ppl}</div>`;
    };
    el.classList.add(panel ? 'stats' : 'sum');
    draw();
    api.subscribe(draw);
  }

  /* Insights used by the Migoi demo --------------------------------------- */
  api.insights = {
    risk() {
      return tasks.filter((x) => x.s !== 'done')
        .map((x) => {
          const left = x.due - TODAY;
          let why = '', score = 0;
          if (x.s === 'doing' && left <= 4) { why = `due in ${left} days, still in progress`; score = 3; }
          else if (x.s === 'doing' && x.pri === 3 && left <= 10) { why = `high priority, due in ${left} days`; score = 2; }
          else if (x.s === 'todo' && left <= 14) { why = `not started, due in ${left} days`; score = 1; }
          return { x, why, score, left };
        }).filter((r) => r.score).sort((a, b) => b.score - a.score || a.left - b.left).slice(0, 3);
    },
    capacity() {
      return Object.keys(PEOPLE).map((k) => ({ k, open: api.openByPerson(k).length, done: tasks.filter((x) => x.who === k && x.s === 'done').length }))
        .sort((a, b) => b.open - a.open);
    },
    next() { return tasks.filter((x) => x.s !== 'done').sort((a, b) => a.due - b.due)[0]; },
  };

  $$('[data-trail-ui]').forEach(mountUI);
  $$('[data-task-panel]').forEach(mountPanel);
  $$('[data-stats]').forEach(mountStats);
})();
