/* Merudha — interactive product demos (all front-end, illustrative data) */
(() => {
  'use strict';
  const { $, $$ } = window.Merudha;
  const el = (h) => { const t = document.createElement('div'); t.innerHTML = h.trim(); return t.firstElementChild; };
  const root = window.Merudha.root || '';
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ico = (n) => `<svg class="ico"><use href="#i-${n}"/></svg>`;

  /* Echo */
  const echo = $('[data-demo=echo]');
  if (echo) {
    const log = $('[data-log]', echo);
    echo.addEventListener('click', (e) => {
      const b = e.target.closest('.msg__act'); if (!b) return;
      b.replaceWith(el(`<span class="msg__task">${ico('task')}Task created in Trail: ${esc(b.dataset.task)}</span>`));
    });
    $$('.app__side button', echo).forEach((b) => b.addEventListener('click', () => {
      $$('.app__side button', echo).forEach((x) => x.classList.toggle('is-on', x === b));
      $('.app__top b', echo).textContent = b.textContent.trim().startsWith('#') ? b.textContent.trim() : 'Direct message · ' + b.textContent.trim();
    }));
    $('[data-send]', echo).addEventListener('submit', (e) => {
      e.preventDefault(); const f = e.target, v = f.m.value.trim(); if (!v) return; f.reset();
      log.appendChild(el(`<div class="msg"><span class="aiav" style="background:var(--blue)">Y</span><div><p><b>You</b><time>now</time></p><p>${esc(v)}</p></div></div>`));
      log.scrollTop = log.scrollHeight;
      setTimeout(() => { log.appendChild(el(`<div class="msg"><img class="av" src="${root}assets/img/p-dan.jpg" alt=""><div><p><b>Dan</b><time>now</time></p><p>Got it. I’ll pick that up.</p></div></div>`)); log.scrollTop = log.scrollHeight; }, 900);
    });
  }

  /* Slate */
  const slate = $('[data-demo=slate]');
  if (slate) {
    $$('[data-fmt]', slate).forEach((b) => b.addEventListener('mousedown', (e) => { e.preventDefault(); document.execCommand(b.dataset.fmt); }));
    $$('.app__side button', slate).forEach((b) => b.addEventListener('click', () => {
      $$('.app__side button', slate).forEach((x) => x.classList.toggle('is-on', x === b));
      $('.docbody h3', slate).textContent = b.textContent.trim();
    }));
    const at = $('[data-attach]', slate);
    at.addEventListener('click', () => { const on = at.classList.toggle('is-done'); $('span', at).textContent = on ? 'Attached to “Write launch brief”' : 'Attach to a Trail task'; });
  }

  /* Summit */
  const summit = $('[data-demo=summit]');
  if (summit) {
    const clock = $('[data-clock]', summit); let s = 0;
    const t = setInterval(() => { if (!document.body.contains(summit)) return clearInterval(t); s++; clock.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }, 1000);
    const me = $('[data-me]', summit);
    $$('[data-tgl]', summit).forEach((b) => b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on);
      if (b.dataset.tgl === 'cam') me.classList.toggle('is-off', !on); else me.classList.toggle('is-muted', !on);
    }));
    $$('[data-add]', summit).forEach((b) => b.addEventListener('click', () => { b.classList.add('is-done'); b.textContent = 'Added to Trail ✓'; b.disabled = true; }));
    $('[data-leave]', summit).addEventListener('click', (e) => { e.target.textContent = 'Left the call'; e.target.disabled = true; });
  }

  /* Vista */
  const vista = $('[data-demo=vista]');
  if (vista) {
    const ap = $('[data-approve]', vista);
    ap.addEventListener('click', () => {
      const li = ap.closest('li'); li.classList.add('d'); $('em', li).textContent = 'Approved'; ap.remove();
      $('[data-bar]', vista).style.width = '84%'; $('[data-pct]', vista).textContent = '84%';
    });
    $('[data-fb]', vista).addEventListener('submit', (e) => {
      e.preventDefault(); const f = e.target, v = f.m.value.trim(); if (!v) return; f.reset();
      $('[data-log]', vista).appendChild(el(`<p><span class="aiav" style="width:32px;height:32px;background:var(--blue)">Y</span><span><b>You · Client</b>${esc(v)}</span></p>`));
    });
  }

  /* Relay */
  const relay = $('[data-demo=relay]');
  if (relay) {
    const M = [
      ['Re: Launch plan', 'Inés Romero', 'inez', 'Hi, I’ve added the research notes to the launch plan. Two interviews are still open, so the Apr 14 date is tight.', 'Could you confirm who owns the follow-ups?'],
      ['Billing question', 'Dan Okafor', 'dan', 'Can you confirm the invoice amount for the design sprint before I send it on?', 'The client asked for a breakdown by milestone.'],
      ['Design review', 'Lena Park', 'lena', 'Files are attached for Friday’s review. The onboarding flow now has three steps.', 'Let me know if the billing screen needs more room.'],
    ];
    const view = $('[data-mail-view]', relay), link = $('[data-link]', relay);
    $$('[data-mail]', relay).forEach((b) => b.addEventListener('click', () => {
      const m = M[+b.dataset.mail];
      $$('[data-mail]', relay).forEach((x) => x.classList.toggle('is-on', x === b));
      view.innerHTML = `<h3>${m[0]}</h3><p class="from"><img src="${root}assets/img/p-${m[2]}.jpg" alt=""><span><b>${m[1]}</b> to you</span></p><p>${m[3]}</p><p>${m[4]}</p>`;
      link.classList.remove('is-done'); $('span', link).textContent = 'Link to a Trail task';
    }));
    link.addEventListener('click', () => { const on = link.classList.toggle('is-done'); $('span', link).textContent = on ? 'Linked to “Spring launch”' : 'Link to a Trail task'; });
    $('[data-reply]', relay).addEventListener('click', (e) => { e.target.textContent = 'Reply drafted ✓'; });
  }

  /* Ledge */
  const ledge = $('[data-demo=ledge]');
  if (ledge) {
    const st = $('[data-status]', ledge), send = $('[data-send]', ledge), paid = $('[data-paid]', ledge);
    send.addEventListener('click', () => { st.textContent = 'Sent'; st.classList.add('is-sent'); send.disabled = true; send.textContent = 'Invoice sent'; paid.disabled = false; });
    paid.addEventListener('click', () => { st.textContent = 'Paid'; st.classList.remove('is-sent'); st.classList.add('is-paid'); paid.disabled = true; paid.textContent = 'Paid ✓'; });
  }
})();

/* Migoi capability tabs */
(() => {
  const { $, $$ } = window.Merudha;
  $$('[data-tabs]').forEach((root) => {
    const tabs = $$('[role=tab]', root), panes = $$('[data-pane]', root);
    tabs.forEach((t) => t.addEventListener('click', () => {
      tabs.forEach((x) => x.setAttribute('aria-selected', x === t));
      panes.forEach((p) => { p.hidden = p.dataset.pane !== t.dataset.c; });
    }));
  });
})();
