/* Merudha — HTML/CSS-rendered product mockups with light interactivity. */
(function () {
  const { ICONS, PRODUCTS } = window.MERUDHA;

  const AV = ['#6B7FA8', '#6E8F7F', '#B08468', '#7A9AA0', '#A6926A', '#9A7A8C'];
  const av = (ini, i) => `<span class="m-av" style="--c:${AV[i % AV.length]}" aria-hidden="true">${ini}</span>`;
  const tag = (t, p) => `<span class="m-tag" style="--c:${PRODUCTS[p] ? PRODUCTS[p].color : p}">${t}</span>`;
  const icon = (n, s) => `<svg viewBox="0 0 24 24" width="${s || 14}" height="${s || 14}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

  /* ---------- Trail ---------- */
  const TRAIL_COLS = [
    ['To do', [['TRL-244', 'Export invoices as CSV', 3, 'Billing', 'ledge', 'SA', 0], ['TRL-239', 'Empty states for new workspaces', 2, 'Design', 'echo', 'PN', 1]]],
    ['In progress', [['TRL-231', 'Checkout redesign', 5, 'Portal', 'victa', 'SA', 0], ['TRL-236', 'Rate-limit the public API', 3, 'Platform', 'trail', 'LF', 2]]],
    ['In review', [['TRL-219', 'Portal approval emails', 3, 'Portal', 'victa', 'TA', 3], ['TRL-225', 'Fix timezone in sprint dates', 1, 'Bug', 'relay', 'LF', 2]]],
    ['Done', [['TRL-201', 'SSO metadata fix', 8, 'Platform', 'trail', 'TA', 3], ['TRL-208', 'Pricing page copy', 2, 'Content', 'slate', 'PN', 1], ['TRL-211', 'Webhook retries', 5, 'Platform', 'trail', 'LF', 2], ['TRL-214', 'Audit log filters', 3, 'Platform', 'trail', 'SA', 0]]]
  ];
  function trail() {
    const cols = TRAIL_COLS.map(([name, cards], ci) => `
      <div class="m-col" data-col="${ci}">
        <div class="m-col-h"><span>${name}</span><span class="m-mut num" data-count>${cards.length}</span></div>
        <div class="m-col-b">${cards.map(c => `
          <button class="m-card" data-pts="${c[2]}" type="button" aria-label="${c[0]} ${c[1]}. Move to next column">
            <span class="m-card-t">${c[1]}</span>
            <span class="m-card-m"><span class="m-id num">${c[0]}</span>${tag(c[3], c[4])}<span class="m-grow"></span><span class="m-pts num">${c[2]}</span>${av(c[5], c[6])}</span>
          </button>`).join('')}</div>
      </div>`).join('');
    return `<div class="m m-trail">
      <div class="m-bar">
        <div><b>Sprint 14</b> <span class="m-mut">Mar 3 – Mar 14 · 8 days left</span></div>
        <div class="m-prog"><span class="num" data-prog-label>18 / 35 pts</span><i><b data-prog style="width:51%"></b></i></div>
      </div>
      <div class="m-cols">${cols}</div>
      <p class="m-hint">Try it: click a card to move it to the next column.</p>
    </div>`;
  }

  /* ---------- Slate ---------- */
  function slate() {
    return `<div class="m m-slate">
      <aside class="m-side">
        <div class="m-side-h">Operations</div>
        <a class="m-nav">Handbook</a>
        <a class="m-nav">Support</a>
        <a class="m-nav is-on">Client onboarding SOP</a>
        <a class="m-nav">Refund policy</a>
        <a class="m-nav">Escalation paths</a>
        <div class="m-side-h">Finance</div>
        <a class="m-nav">Month-end close</a>
        <a class="m-nav">Expense policy</a>
      </aside>
      <article class="m-doc">
        <div class="m-crumb">Operations / Support</div>
        <h4>Client onboarding SOP</h4>
        <div class="m-meta"><span>${av('PN', 1)} Owner: Priya N.</span><span>Reviewed 12 Feb</span><span class="m-ok">● Up to date</span><span>Next review 12 Aug</span></div>
        <p class="m-p">Use this procedure for every new client engagement. It takes about 45 minutes and should be finished before the kickoff call.</p>
        <ol class="m-steps">
          <li><label><input type="checkbox" checked> <span>Confirm the signed scope and billing contact</span></label></li>
          <li><label><input type="checkbox" checked> <span>Create the project in Trail from the onboarding template</span></label></li>
          <li><label><input type="checkbox"> <span>Invite the client to their Victa portal</span></label></li>
          <li><label><input type="checkbox"> <span>Schedule kickoff in Summit and attach the agenda</span></label></li>
        </ol>
        <div class="m-embed">
          ${icon('trail', 14)}
          <span class="m-id num">TRL-198</span><span>Kickoff checklist</span>
          <span class="m-grow"></span><span class="m-status" style="--c:#B0752A">In progress</span>
        </div>
        <div class="m-callout"><b>Note.</b> For clients on retainer, skip step 1 and use the renewal checklist instead.</div>
      </article>
    </div>`;
  }

  /* ---------- Victa ---------- */
  function victa() {
    const ms = [
      ['Discovery & brief', 'Done', 'done'], ['Homepage design', 'Done', 'done'],
      ['Product page templates', 'In progress · due 18 Mar', 'now'], ['Content migration', 'Starts 19 Mar', 'next'], ['Launch', '21 Apr', 'next']
    ];
    return `<div class="m m-victa">
      <div class="m-portal-top"><span class="m-brandmark">N</span><b>Northwind Studio</b><span class="m-grow"></span><span class="m-mut">Harbor &amp; Pine · Website relaunch</span>${av('MH', 4)}</div>
      <div class="m-portal-body">
        <div class="m-portal-main">
          <h4>Hi Marcus, here’s where the relaunch stands.</h4>
          <div class="m-bigprog"><div class="m-bigprog-n num"><span data-vprog>68</span>%</div><div class="m-bigprog-t"><i><b data-vbar style="width:68%"></b></i><span class="m-mut">3 of 5 milestones · on track for 21 April</span></div></div>
          <ul class="m-ms">${ms.map(m => `<li class="is-${m[2]}"><span class="m-dot"></span><span>${m[0]}</span><span class="m-grow"></span><span class="m-mut">${m[1]}</span></li>`).join('')}</ul>
        </div>
        <div class="m-portal-side">
          <div class="m-need" data-need>
            <div class="m-need-h"><b>Waiting on you</b><span class="m-badge num" data-need-n>1</span></div>
            <div class="m-need-b"><div class="m-file">${icon('slate', 14)}<div><b>Homepage design v3</b><span class="m-mut">Shared by Priya · 2 days ago</span></div></div>
              <div class="m-btnrow"><button class="m-btn is-primary" data-approve type="button">Approve</button><button class="m-btn" type="button">Comment</button></div>
            </div>
            <div class="m-need-ok" hidden>${icon('victa', 14)} Approved just now. Priya has been notified.</div>
          </div>
          <div class="m-feed"><div class="m-side-h">Recent</div>
            <div class="m-feed-i"><span class="m-dot done"></span>Navigation prototype shipped <span class="m-mut">Tue</span></div>
            <div class="m-feed-i"><span class="m-dot done"></span>Invoice INV-1048 paid <span class="m-mut">Mon</span></div>
          </div>
        </div>
      </div>
    </div>`;
  }

  /* ---------- Echo ---------- */
  function echo() {
    return `<div class="m m-echo">
      <aside class="m-side">
        <div class="m-side-h">Projects</div>
        <a class="m-nav is-on"># harbor-pine-relaunch <i class="m-unread num">2</i></a>
        <a class="m-nav"># fernhill-retainer</a>
        <a class="m-nav"># oakline-portal</a>
        <div class="m-side-h">Teams</div>
        <a class="m-nav"># design</a>
        <a class="m-nav"># engineering</a>
      </aside>
      <section class="m-chat">
        <div class="m-chat-h"><b># harbor-pine-relaunch</b><span class="m-linkchip">${icon('trail', 12)} Linked to Trail project HPR</span></div>
        <div class="m-msgs" data-msgs>
          <div class="m-msg">${av('MH', 4)}<div><b>Marcus (client)</b> <span class="m-mut num">9:41</span><p>Can we swap the hero photo on the pricing page? Legal flagged the current one.</p></div></div>
          <div class="m-msg">${av('SA', 0)}<div><b>Sam</b> <span class="m-mut num">9:48</span><p>Yes, easy. I’ll make it a task so it doesn’t get lost.</p>
            <div class="m-embed is-sm">${icon('trail', 13)}<span class="m-id num">TRL-247</span><span>Replace pricing hero photo</span><span class="m-grow"></span><span class="m-status" style="--c:#3F62AE">To do</span></div>
            <div class="m-react"><span>👍 <b class="num">2</b></span><span>Thread · <b class="num">3</b> replies</span></div></div></div>
          <div class="m-msg">${av('PN', 1)}<div><b>Priya</b> <span class="m-mut num">9:52</span><p>Pulling three options into the portal for Marcus to approve.</p></div></div>
        </div>
        <form class="m-composer" data-composer><input type="text" placeholder="Message #harbor-pine-relaunch" aria-label="Message" autocomplete="off"><button class="m-btn is-primary" type="submit">Send</button></form>
      </section>
    </div>`;
  }

  /* ---------- Summit ---------- */
  function summit() {
    const tile = (n, ini, i, on) => `<div class="m-tile${on ? ' is-talking' : ''}"><span class="m-av lg" style="--c:${AV[i]}">${ini}</span><span class="m-tile-n">${n}</span></div>`;
    return `<div class="m m-summit">
      <div class="m-stage">
        <div class="m-stage-top"><span class="m-live"><i></i> Recording</span><b>Roadmap sync</b><span class="m-mut num" data-timer="1448">24:08</span></div>
        <div class="m-tiles">${tile('Priya Nair', 'PN', 1, true)}${tile('Sam Alvarez', 'SA', 0)}${tile('Tom Adeyemi', 'TA', 3)}${tile('Lucía F.', 'LF', 2)}</div>
        <div class="m-ctrl">
          <button class="m-ctl is-on" data-toggle type="button" aria-pressed="true" aria-label="Microphone"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0013 0M12 18v3"/></svg><span>Mic</span></button>
          <button class="m-ctl is-on" data-toggle type="button" aria-pressed="true" aria-label="Camera"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="6.5" width="12" height="11" rx="2"/><path d="M15 10.5l6-3v9l-6-3z"/></svg><span>Camera</span></button>
          <button class="m-ctl" data-toggle type="button" aria-pressed="false" aria-label="Share screen"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8 20h8M12 16.5V20"/></svg><span>Share</span></button>
          <button class="m-ctl is-end" type="button">Leave</button>
        </div>
      </div>
      <aside class="m-agenda">
        <div class="m-side-h">Agenda · from Slate</div>
        <label class="m-ag"><input type="checkbox" checked> <span>Q1 priorities</span></label>
        <label class="m-ag"><input type="checkbox" checked> <span>Billing webhook migration</span></label>
        <label class="m-ag"><input type="checkbox"> <span>Hiring plan</span></label>
        <div class="m-side-h">Captured actions</div>
        <div class="m-action"><span class="m-id num">DRAFT</span> Sam to scope webhook migration</div>
        <div class="m-action"><span class="m-id num">DRAFT</span> Priya to share roadmap page</div>
        <div class="m-side-h">Transcript</div>
        <p class="m-tr"><b class="num">24:02</b> Priya: “…so if we move billing first, the portal work unblocks.”</p>
      </aside>
    </div>`;
  }

  /* ---------- Relay ---------- */
  const RELAY_THREADS = [
    { from: 'Marcus Hale', org: 'Harbor & Pine', subj: 'Pricing page: photo swap', pre: 'Legal flagged the hero photo…', t: '9:41', who: 'DK', unread: true,
      body: 'Hi team, legal flagged the hero photo on the pricing page. Could we swap it before Thursday’s review? Happy to send alternatives.', note: 'Dana: forwarded to #harbor-pine-relaunch, Sam is on it (TRL-247).' },
    { from: 'Joanna Whitfield', org: 'Oakline Dental', subj: 'Question about INV-1037', pre: 'Does this include the hosting…', t: '9:12', who: 'TA', unread: true,
      body: 'Does INV-1037 include the hosting renewal, or is that billed separately? Our accountant is asking.', note: 'Tom: hosting is billed on INV-1040 in April. Replying now.' },
    { from: 'Gareth Bell', org: 'Brightwater Co.', subj: 'Can we move Thursday’s call?', pre: 'Something has come up on our…', t: 'Yesterday', who: '', unread: false,
      body: 'Something’s come up on our side. Could we move Thursday’s call to Friday morning?', note: 'Unassigned. First-response goal: 2 hours left.' }
  ];
  function relay() {
    const list = RELAY_THREADS.map((t, i) => `
      <button class="m-mail${i === 0 ? ' is-on' : ''}${t.unread ? ' is-unread' : ''}" data-thread="${i}" type="button">
        <span class="m-mail-top"><b>${t.from}</b><span class="m-mut num">${t.t}</span></span>
        <span class="m-mail-s">${t.subj}</span>
        <span class="m-mail-p">${t.pre}</span>
      </button>`).join('');
    const panes = RELAY_THREADS.map((t, i) => `
      <div class="m-thread" data-pane="${i}"${i ? ' hidden' : ''}>
        <div class="m-thread-h"><div><b>${t.subj}</b><div class="m-mut">${t.from} · ${t.org}</div></div>
          <button class="m-btn" data-assign type="button">${t.who ? 'Assigned: ' + t.who : 'Assign to me'}</button></div>
        <div class="m-mailbody">${t.body}</div>
        <div class="m-notei"><b>Internal note</b> ${t.note}</div>
        <div class="m-reply"><span>Reply from <b>support@northwind.studio</b></span><span class="m-mut">Template: Acknowledge</span></div>
      </div>`).join('');
    return `<div class="m m-relay">
      <aside class="m-side"><div class="m-side-h">Shared inboxes</div>
        <a class="m-nav is-on">support@ <i class="m-unread num">2</i></a><a class="m-nav">billing@</a><a class="m-nav">hello@</a>
        <div class="m-side-h">Mine</div><a class="m-nav">Inbox</a><a class="m-nav">Drafts</a></aside>
      <div class="m-maillist">${list}</div>
      <div class="m-panes">${panes}</div>
    </div>`;
  }

  /* ---------- Ledge ---------- */
  const INV = [
    ['INV-1051', 'Brightwater Co.', '3 Mar', '17 Mar', 1980, 'overdue'], ['INV-1049', 'Fernhill Studio', '1 Mar', '15 Mar', 6200, 'sent'],
    ['INV-1048', 'Harbor & Pine', '27 Feb', '13 Mar', 4750, 'paid'], ['INV-1042', 'Fernhill Studio', '10 Feb', '24 Feb', 8400, 'overdue'],
    ['INV-1040', 'Oakline Dental', '8 Feb', '22 Feb', 2300, 'paid'], ['INV-1052', 'Northgate Legal', 'Draft', '—', 3600, 'draft']
  ];
  const money = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2 });
  function ledge() {
    const sum = s => INV.filter(i => s.includes(i[5])).reduce((a, i) => a + i[4], 0);
    const bars = [38, 52, 44, 61, 58, 72, 66];
    return `<div class="m m-ledge">
      <div class="m-kpis">
        <div class="m-kpi"><span class="m-mut">Outstanding</span><b class="num">${money(sum(['sent', 'overdue']))}</b></div>
        <div class="m-kpi"><span class="m-mut">Overdue</span><b class="num is-warn">${money(sum(['overdue']))}</b></div>
        <div class="m-kpi"><span class="m-mut">Paid this month</span><b class="num">${money(sum(['paid']))}</b></div>
        <div class="m-kpi m-spark" aria-hidden="true">${bars.map((h, i) => `<i style="height:${h}%"${i === 6 ? ' class="is-last"' : ''}></i>`).join('')}</div>
      </div>
      <div class="m-filters" role="group" aria-label="Filter invoices">
        ${['all', 'sent', 'overdue', 'paid', 'draft'].map((f, i) => `<button class="m-f${i ? '' : ' is-on'}" data-filter="${f}" type="button">${f[0].toUpperCase() + f.slice(1)}</button>`).join('')}
      </div>
      <div class="m-tablewrap"><table class="m-table">
        <thead><tr><th>Invoice</th><th>Client</th><th>Issued</th><th>Due</th><th class="r">Amount</th><th>Status</th></tr></thead>
        <tbody>${INV.map(r => `<tr data-s="${r[5]}"><td class="num m-id">${r[0]}</td><td>${r[1]}</td><td class="num">${r[2]}</td><td class="num">${r[3]}</td><td class="r num">${money(r[4])}</td><td><span class="m-st is-${r[5]}">${r[5]}</span></td></tr>`).join('')}</tbody>
      </table></div>
    </div>`;
  }

  const FACTORY = { trail, slate, victa, echo, summit, relay, ledge };
  const FRAME_TITLE = {
    trail: 'Trail · Delivery / Sprint 14', slate: 'Slate · Operations / Support', victa: 'Client portal · harbor-pine.northwind.studio',
    echo: 'Echo · #harbor-pine-relaunch', summit: 'Summit · Roadmap sync', relay: 'Relay · support@northwind.studio', ledge: 'Ledge · Invoices'
  };

  function mock(id) { return FACTORY[id](); }
  function frame(id) {
    const p = PRODUCTS[id];
    return `<div class="win" style="--c:${p.color}">
      <div class="win-bar"><span class="win-badge">${icon(id, 13)}</span><span class="win-title">${FRAME_TITLE[id]}</span><span class="win-sp"></span><span class="win-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>
      <div class="win-body">${mock(id)}</div>
    </div>`;
  }

  /* ---------- Interactions (delegated, bound once) ---------- */
  function trailRecalc(root) {
    let total = 0, done = 0;
    root.querySelectorAll('.m-col').forEach((col, i, all) => {
      const cards = col.querySelectorAll('.m-card');
      col.querySelector('[data-count]').textContent = cards.length;
      cards.forEach(c => { const n = +c.dataset.pts; total += n; if (i === all.length - 1) done += n; });
    });
    root.querySelector('[data-prog-label]').textContent = `${done} / ${total} pts`;
    root.querySelector('[data-prog]').style.width = Math.round((done / total) * 100) + '%';
  }

  let bound = false;
  function bind() {
    if (bound) return; bound = true;
    document.addEventListener('click', e => {
      const card = e.target.closest('.m-trail .m-card');
      if (card) {
        const root = card.closest('.m-trail'), col = card.closest('.m-col'), next = col.nextElementSibling;
        if (next && next.classList.contains('m-col')) { next.querySelector('.m-col-b').appendChild(card); trailRecalc(root); card.classList.add('is-moved'); setTimeout(() => card.classList.remove('is-moved'), 500); }
        else { card.classList.add('is-shake'); setTimeout(() => card.classList.remove('is-shake'), 400); }
        return;
      }
      const ap = e.target.closest('[data-approve]');
      if (ap) {
        const r = ap.closest('.m-victa');
        r.querySelector('.m-need-b').hidden = true; r.querySelector('.m-need-ok').hidden = false;
        r.querySelector('[data-need-n]').textContent = '0';
        r.querySelector('[data-vprog]').textContent = '74'; r.querySelector('[data-vbar]').style.width = '74%';
        return;
      }
      const th = e.target.closest('[data-thread]');
      if (th) {
        const r = th.closest('.m-relay');
        r.querySelectorAll('.m-mail').forEach(b => b.classList.toggle('is-on', b === th));
        th.classList.remove('is-unread');
        r.querySelectorAll('[data-pane]').forEach(p => { p.hidden = p.dataset.pane !== th.dataset.thread; });
        return;
      }
      const as = e.target.closest('[data-assign]');
      if (as) { as.textContent = 'Assigned: You'; as.classList.add('is-set'); return; }
      const tg = e.target.closest('[data-toggle]');
      if (tg) { const on = !tg.classList.contains('is-on'); tg.classList.toggle('is-on', on); tg.setAttribute('aria-pressed', on); return; }
      const f = e.target.closest('[data-filter]');
      if (f) {
        const r = f.closest('.m-ledge'), k = f.dataset.filter;
        r.querySelectorAll('.m-f').forEach(b => b.classList.toggle('is-on', b === f));
        r.querySelectorAll('tbody tr').forEach(tr => { tr.hidden = k !== 'all' && tr.dataset.s !== k; });
      }
    });
    document.addEventListener('submit', e => {
      const form = e.target.closest('[data-composer]');
      if (!form) return;
      e.preventDefault();
      const inp = form.querySelector('input'), v = inp.value.trim();
      if (!v) return;
      const box = form.parentElement.querySelector('[data-msgs]');
      const d = document.createElement('div'); d.className = 'm-msg is-new';
      d.innerHTML = `${av('You', 5)}<div><b>You</b> <span class="m-mut num">now</span><p></p></div>`;
      d.querySelector('p').textContent = v; box.appendChild(d); box.scrollTop = box.scrollHeight; inp.value = '';
    });
    setInterval(() => {
      document.querySelectorAll('[data-timer]').forEach(el => {
        const s = (+el.dataset.timer || 0) + 1; el.dataset.timer = s;
        el.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
      });
    }, 1000);
  }

  window.Mockups = { frame, mock, icon, av, bind };
})();
