/* Merudha — Migoi demo
   Answers are generated from the same Trail data as the product previews, so
   ticking a task or dragging a card changes what Migoi says.                 */
(() => {
  'use strict';
  const { $, $$, trail, reduceMotion } = window.Merudha;
  const root = $('[data-migoi]');
  if (!root || !trail) return;

  const log = $('[data-log]', root);
  const form = $('[data-ask]', root);
  const btns = $$('.q', root);
  const { PEOPLE } = trail;
  const sleep = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? 0 : ms));
  const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const av = (k) => `<img src="${PEOPLE[k].img}" alt="" width="22" height="22">`;
  const scroll = () => { log.scrollTop = log.scrollHeight; };
  let busy = false;

  const sources = (n) => `<div class="src">Sources <span class="tag tag--live">Trail · ${n} tasks</span><span class="tag tag--off" title="Coming soon">Echo</span><span class="tag tag--off" title="Coming soon">Slate</span></div>`;

  const answers = {
    risk() {
      const r = trail.insights.risk();
      const c = trail.counts();
      if (!r.length) return { steps: ['Reading Spring launch', `Checking ${c.total} tasks against their due dates`], html: `<p>Nothing looks at risk right now. Every open task has time before its due date.</p>${sources(c.total)}` };
      return {
        steps: ['Reading Spring launch', `Checking ${c.total} tasks against their due dates`, 'Comparing progress with deadlines'],
        html: `<p><b>${r.length} task${r.length > 1 ? 's' : ''}</b> could slip before Apr 30:</p>
          <ul class="ans__list">${r.map((x, i) => `<li style="--i:${i}"><b>${x.x.t}</b><small>${x.why}</small><span class="who">${av(x.x.who)}${PEOPLE[x.x.who].name}</span></li>`).join('')}</ul>
          <div class="ans__act"><button data-act="Reminder drafted">Nudge owners</button><button data-act="Added to your list">Add to my tasks</button></div>${sources(c.total)}`,
      };
    },
    summary() {
      const c = trail.counts(), n = trail.insights.next();
      return {
        steps: ['Reading Spring launch', 'Counting tasks by status', 'Finding the next deadline'],
        html: `<p>Spring launch is <b>${c.pct}% complete</b>: ${c.done} of ${c.total} tasks are done, ${c.doing} are in progress and ${c.todo} haven’t started.</p>
          <div class="meter ans__meter"><i style="--p:${c.pct}%"></i></div>
          <div class="ans__nums"><div><b>${c.todo}</b>To do</div><div><b>${c.doing}</b>In progress</div><div><b>${c.done}</b>Done</div></div>
          ${n ? `<p>Next up is <b>${n.t}</b>, due Apr ${n.due} and owned by ${PEOPLE[n.who].name}.</p>` : ''}${sources(c.total)}`,
      };
    },
    capacity() {
      const cap = trail.insights.capacity();
      const top = cap[0], low = cap[cap.length - 1];
      return {
        steps: ['Reading Spring launch', 'Counting open work per person', 'Comparing against capacity'],
        html: `<p><b>${PEOPLE[low.k].name}</b> has the most room (${low.open} open). <b>${PEOPLE[top.k].name}</b> is carrying the most (${top.open} open).</p>
          <div class="ans__wl">${cap.map((x) => `<div>${av(x.k)}<span>${PEOPLE[x.k].name}</span><span class="wl__blocks">${Array.from({ length: Math.max(x.open, 1) }, (_, i) => `<i class="${x.open ? '' : 'is-empty'}"></i>`).join('')}</span><em>${x.open} open</em></div>`).join('')}</div>
          <div class="ans__act"><button data-act="Suggestion drafted">Suggest a rebalance</button></div>${sources(trail.counts().total)}`,
      };
    },
    draft() {
      const c = trail.counts(), r = trail.insights.risk(), n = trail.insights.next();
      const text = `Spring launch: weekly update\n\nProgress: ${c.pct}% complete (${c.done} of ${c.total} tasks done).\n${r.length ? 'Watch: ' + r.map((x) => `${x.x.t} (${PEOPLE[x.x.who].name}, ${x.why})`).join('; ') + '.' : 'No tasks at risk.'}\n${n ? `Next: ${n.t}, due Apr ${n.due}.` : ''}`;
      return {
        steps: ['Reading Spring launch', 'Collecting progress and risks', 'Writing the update'],
        html: `<p>Here’s a draft you can send. Edit it however you like:</p><div class="draft">${esc(text)}</div>
          <div class="ans__act"><button data-copy="${encodeURIComponent(text)}">Copy to clipboard</button><button data-act="Saved as a Slate doc (coming soon)">Save to Slate</button></div>${sources(c.total)}`,
      };
    },
  };

  const match = (q) => {
    q = q.toLowerCase();
    if (/risk|slip|late|behind|block|wrong/.test(q)) return 'risk';
    if (/summar|status|progress|where|overview|how.*(going|doing)/.test(q)) return 'summary';
    if (/capacity|workload|busy|who|free|available|assign/.test(q)) return 'capacity';
    if (/draft|update|email|write|report|send/.test(q)) return 'draft';
    return null;
  };

  const addMsg = (cls, html) => { const d = document.createElement('div'); d.className = 'm ' + cls; d.innerHTML = html; log.append(d); scroll(); return d; };

  async function ask(key, label) {
    if (busy) return;
    busy = true; btns.forEach((b) => { b.disabled = true; });
    addMsg('m--me', `<p>${esc(label)}</p>`);

    if (!key) {
      await sleep(400);
      addMsg('m--ai', '<p>I can’t answer that in this preview yet. Try asking what’s at risk, for a summary, who has capacity, or for a draft status update.</p>');
    } else {
      const a = answers[key]();
      const bubble = addMsg('m--ai', '<div class="think"></div>');
      const think = $('.think', bubble);
      for (const s of a.steps) {
        think.insertAdjacentHTML('beforeend', `<span><i class="dot"></i>${s}…</span>`);
        scroll();
        await sleep(520);
        const last = think.lastElementChild;
        last.innerHTML = `<svg class="ico"><use href="#i-check"/></svg>${s}`;
      }
      await sleep(250);
      bubble.innerHTML = a.html;
      scroll();
    }
    busy = false; btns.forEach((b) => { b.disabled = false; });
  }

  btns.forEach((b) => b.addEventListener('click', () => { played = true; ask(b.dataset.q, b.textContent.trim()); }));
  // Show a first answer when the demo scrolls into view, so it never looks empty.
  let played = false;
  new IntersectionObserver((es, o) => {
    if (!es[0].isIntersecting) return;
    o.disconnect();
    setTimeout(() => { if (!played && btns[0]) { played = true; ask(btns[0].dataset.q, btns[0].textContent.trim()); } }, 700);
  }, { threshold: 0.5 }).observe(log);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = form.q.value.trim();
    if (!v || busy) return;
    form.reset();
    ask(match(v), v);
  });

  // Result actions
  log.addEventListener('click', async (e) => {
    const act = e.target.closest('[data-act]');
    if (act) { act.textContent = '✓ ' + act.dataset.act; act.classList.add('is-done'); act.disabled = true; return; }
    const cp = e.target.closest('[data-copy]');
    if (cp) {
      try { await navigator.clipboard.writeText(decodeURIComponent(cp.dataset.copy)); cp.textContent = '✓ Copied'; }
      catch { cp.textContent = 'Select the text to copy'; }
      cp.classList.add('is-done');
    }
  });
})();
