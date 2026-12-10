/* Merudha — page renderers and interactions. */
(function () {
  const { PRODUCTS, ORDER, FAMILIES, WORKFLOWS, AI_EXAMPLES, TEAMS, QUOTES, PRICING } = window.MERUDHA;
  const { url, arrow, badge, pname } = window.UI;
  const { frame } = window.Mockups;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const P = id => PRODUCTS[id];

  /* ---------- generic helpers ---------- */
  function tabs(root, cb) {
    const list = $('[role="tablist"]', root), btns = $$('[role="tab"]', list);
    function select(i, focus) {
      btns.forEach((b, n) => { b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1; });
      if (focus) btns[i].focus();
      cb(i, btns[i]);
    }
    btns.forEach((b, i) => {
      b.addEventListener('click', () => select(i));
      b.addEventListener('keydown', e => {
        const k = e.key, last = btns.length - 1;
        const horiz = k === 'ArrowRight' || k === 'ArrowLeft', vert = k === 'ArrowDown' || k === 'ArrowUp';
        if (!horiz && !vert && k !== 'Home' && k !== 'End') return;
        e.preventDefault();
        const next = k === 'Home' ? 0 : k === 'End' ? last : (k === 'ArrowRight' || k === 'ArrowDown') ? (i === last ? 0 : i + 1) : (i === 0 ? last : i - 1);
        select(next, true);
      });
    });
    return select;
  }
  function swap(el, html, after) {
    el.classList.add('is-swapping');
    setTimeout(() => { el.innerHTML = html; if (after) after(el); el.classList.remove('is-swapping'); }, 140);
  }
  const eyebrow = t => `<p class="eyebrow">${t}</p>`;
  const link = (href, text) => `<a class="textlink" href="${href}">${text} ${arrow(13)}</a>`;

  function ctaBand(h, p, primary, secondary) {
    return `<section class="cta-band"><div class="wrap"><div class="cta-inner">
      <div class="cta-copy"><h2>${h}</h2><p>${p}</p></div>
      <div class="cta-row"><a class="btn btn-lg cta-main" href="${primary[1]}">${primary[0]}</a><a class="btn btn-lg cta-alt" href="${secondary[1]}">${secondary[0]}</a></div>
    </div></div></section>`;
  }

  /* ---------- AI response card (shared) ---------- */
  function aiCard(ex) {
    let body = '';
    if (ex.lines) body += `<ul class="ai-lines">${ex.lines.map(l => `<li>${badge(l.p, 'sm')}<span><b>${l.t}</b><small>${l.s}</small></span></li>`).join('')}</ul>`;
    if (ex.draft) body += `<blockquote class="ai-draft">${ex.draft}</blockquote>`;
    if (ex.table) body += `<div class="tablewrap"><table class="ai-table"><thead><tr><th>Invoice</th><th>Client</th><th class="r">Amount</th><th>Overdue</th><th>Open work</th></tr></thead><tbody>${ex.table.map(r => `<tr><td class="num">${r[0]}</td><td>${r[1]}</td><td class="r num">${r[2]}</td><td class="num">${r[3]}</td><td class="num">${r[4]}</td></tr>`).join('')}</tbody></table></div>`;
    return `<div class="ai-card">
      <div class="ai-q">${badge(ex.from, 'sm')}<span>${ex.prompt}</span></div>
      <div class="ai-a">
        <div class="ai-who">${badge('ai', 'sm')}<b>Migoi</b><span class="chip">Draft. Nothing changed yet</span></div>
        <p class="ai-lead">${ex.lead}</p>${body}
        <div class="ai-src"><span>Sources</span>${ex.sources.map(s => `<em>${s}</em>`).join('')}</div>
        <p class="ai-foot">${ex.foot}</p>
      </div>
    </div>`;
  }

  /* =====================================================================
     HOME — four sections: hero, suite overview, workflow strip, trust + CTA
  ===================================================================== */
  function heroComposition() {
    const { av } = window.Mockups;
    const tag = (t, c) => `<span class="m-tag" style="--c:${c}">${t}</span>`;
    const rows = [
      ['TRL-231', 'Checkout redesign', 'Portal', 'victa', 'SA', 0, 'prog', 'In progress'],
      ['TRL-247', 'Replace pricing hero photo', 'Content', 'slate', 'PN', 1, 'todo', 'To do'],
      ['TRL-219', 'Portal approval emails', 'Portal', 'victa', 'TA', 3, 'rev', 'In review'],
      ['TRL-208', 'Pricing page copy', 'Content', 'slate', 'PN', 1, 'done', 'Done']
    ].map(r => `<li><span class="cc-s is-${r[6]}" title="${r[7]}"></span><span class="m-id num">${r[0]}</span><span class="cc-t">${r[1]}</span>${tag(r[2], P(r[3]).color)}${av(r[4], r[5])}</li>`).join('');
    return `
    <div class="comp" aria-label="Example of a connected Merudha workspace">
      <article class="cc cc-trail" style="--c:${P('trail').color}">
        <header><span class="cc-ico">${badge('trail', 'sm')}</span><div><b>Harbor &amp; Pine relaunch</b><small>Sprint 14 · Mar 3 – Mar 14</small></div><span class="cc-avs">${av('SA', 0)}${av('PN', 1)}${av('TA', 3)}</span></header>
        <ul class="cc-rows">${rows}</ul>
        <footer><span class="num">Milestone 3 of 5</span><i><b style="width:68%"></b></i><span class="num"><b>68%</b></span></footer>
      </article>

      <article class="cc cc-mail" style="--c:${P('relay').color}">
        <header><span class="cc-ico">${badge('relay', 'sm')}</span><div><b>support@ · Assigned to Dana</b><small class="num">Today, 9:41</small></div></header>
        <p class="cc-sub">Pricing page: photo swap</p>
        <p class="cc-quote">“Legal flagged the hero photo. Could we swap it before Thursday?”</p>
        <span class="cc-link"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>Became <b class="num">TRL-247</b></span>
      </article>

      <article class="cc cc-victa" style="--c:${P('victa').color}">
        <header><span class="cc-ico">${badge('victa', 'sm')}</span><div><b>Client portal</b><small>harbor-pine.northwind.studio</small></div></header>
        <div class="cc-big"><span class="num">68<small>%</small></span><div><b>Website relaunch</b><small>On track for 21 April</small></div></div>
        <div class="cc-ask"><div><b>Homepage design v3</b><small>Waiting on Marcus</small></div><span class="cc-btn">Approve</span></div>
        <span class="cc-link">Live from Trail · milestone 3</span>
      </article>

      <article class="cc cc-ledge" style="--c:${P('ledge').color}">
        <header><span class="cc-ico">${badge('ledge', 'sm')}</span><div><b class="num">INV-1048</b><small>Harbor &amp; Pine · Due 13 Mar</small></div><span class="m-st is-paid">paid</span></header>
        <table><tbody>
          <tr><td>Design · 28 h</td><td class="r num">$3,360.00</td></tr>
          <tr><td>Milestone 2 · fixed fee</td><td class="r num">$1,390.00</td></tr>
          <tr class="tot"><td>Total</td><td class="r num">$4,750.00</td></tr>
        </tbody></table>
        <span class="cc-link">Drafted from approved milestone</span>
      </article>
    </div>`;
  }

  function home() {
    const METRIC = { trail: 'Sprint 14 · 51% done', slate: '3 pages due for review', victa: '1 approval waiting', echo: '5 unread in 2 projects', summit: 'Roadmap sync · live now', relay: 'support@ · 2 unread', ledge: '$16,580 outstanding' };
    const cells = ORDER.map(id => `
      <a class="sg-cell" href="${url('products/' + id)}" style="--c:${P(id).color}">
        <div class="sg-top">${badge(id, 'lg')}<span class="sg-go">${arrow(16)}</span></div>
        <h3>${P(id).name}</h3><p>${P(id).short}</p>
        <span class="sg-meta num"><i></i>${METRIC[id]}</span>
      </a>`).join('');

    const steps = [
      ['relay', 'A request arrives', 'Marcus emails support@. Dana assigns it from the shared inbox.', 'support@ · Assigned: Dana'],
      ['trail', 'The work is planned', 'One click turns the email into TRL-247 in Sprint 14, thread attached.', 'TRL-247 · Sprint 14'],
      ['victa', 'The client sees progress', 'The milestone shows in their portal. They approve in a click.', 'Approved · 12 Mar, 10:42'],
      ['ledge', 'The invoice drafts itself', 'The approved milestone plus logged hours become a draft invoice.', 'INV-1052 · $3,600.00']
    ].map((s, i) => `
      <li style="--c:${P(s[0]).color}">
        <div class="ws-top"><span class="ws-n num">0${i + 1}</span>${badge(s[0])}</div>
        <h3>${s[1]}</h3><p>${s[2]}</p><span class="ws-chip num">${s[3]}</span>
        <span class="ws-name">${pname(s[0])}</span>
      </li>`).join('');


    return `
    <section class="hero2"><div class="wrap hero2-grid">
      <div class="hero2-copy">
        <p class="eyebrow">The connected business suite</p>
        <h1>Projects, clients and billing, in one connected workspace.</h1>
        <p class="lede">Merudha connects your tasks, docs, client portals, chat, meetings, email and invoices, so the work you do in one place shows up everywhere it matters.</p>
        <div class="cta-row"><a class="btn btn-primary btn-lg" href="${url('pricing')}">Start free</a><a class="btn btn-ghost btn-lg" href="#">Book a demo</a></div>
        <p class="fine">Free for teams of up to five. No card needed.</p>
      </div>
      <div class="hero2-visual">${heroComposition()}</div>
    </div></section>

    <section class="suite" id="suite"><div class="wrap suite-grid">
      <div class="suite-intro">
        <p class="eyebrow">The suite</p>
        <h2>Seven products. One login, one permission model, one bill.</h2>
        <p>Each one is a complete tool on its own. Start with the one you need and switch on the others when your team does.</p>
        ${link(url('pricing'), 'Compare plans')}
      </div>
      <div class="sg">
        ${cells}
        <a class="sg-cell sg-note" href="${url('ai')}">
          <div class="sg-top">${badge('ai', 'lg')}<span class="sg-go">${arrow(16)}</span></div>
          <h3>Migoi</h3><p>A quiet AI helper that works inside each product.</p>
        </a>
      </div>
    </div></section>

    <section class="band-dark" id="workflows"><div class="wrap">
      <div class="band-head">
        <p class="eyebrow">How they work together</p>
        <h2>One request, four tools, nothing copied between them.</h2>
      </div>
      <ol class="ws">${steps}</ol>
      <div class="band-foot"><p>This is one of three workflows we see most. Each handoff keeps the original context attached.</p><a class="textlink on-dark" href="${url('solutions#workflows')}">See more workflows ${arrow(13)}</a></div>
    </div></section>

    <section class="section trust" id="trust"><div class="wrap">
      <div class="trust-split">
        <div class="trust-copy">
          <p class="eyebrow">Built as one system</p>
          <h2>Not seven tools that happen to share a logo.</h2>
          <p class="trust-lede">Every Merudha product sits on the same foundations, so access, search and billing work the same way everywhere, with nothing to connect or keep in sync.</p>
          <ul class="trust-points">
            <li><span class="tp-n num">01</span><div><b>Set access once.</b> A client who sees a milestone in Victa can’t see the Trail board behind it.</div></li>
            <li><span class="tp-n num">02</span><div><b>Search everything.</b> One box finds an SOP clause, a chat message and an invoice, limited to what you’re allowed to open.</div></li>
            <li><span class="tp-n num">03</span><div><b>Take it with you.</b> Export all of it, any time, in open formats.</div></li>
          </ul>
        </div>
        <div class="stack" aria-label="How the Merudha products share one foundation">
          <div class="stack-tag">Seven products</div>
          <div class="stack-products">${ORDER.map(id => `<a href="${url('products/' + id)}" style="--c:${P(id).color}">${badge(id, 'sm')}<span>${P(id).name}</span></a>`).join('')}</div>
          <div class="stack-join" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <div class="stack-tag">Shared by all of them</div>
          <div class="stack-layer"><span class="sl-ico">${window.UI.svg('<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/>', 18)}</span><div><b>One identity and permission model</b><small>One login, roles set once, applied everywhere</small></div><span class="sl-n num">1</span></div>
          <div class="stack-layer"><span class="sl-ico">${window.UI.svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', 18)}</span><div><b>Unified search and activity</b><small>Seven products, one search box</small></div><span class="sl-n num">7</span></div>
          <div class="stack-layer"><span class="sl-ico">${window.UI.svg('<path d="M5 4.5h14v15H5z"/><path d="M8.5 9h7M8.5 12.5h7M8.5 16h4"/>', 18)}</span><div><b>One bill for the whole suite</b><small>One invoice, one payment method</small></div><span class="sl-n num">1</span></div>
          <div class="stack-base">${window.UI.svg('<rect x="4" y="10.5" width="16" height="9.5" rx="2"/><path d="M8 10.5V8a4 4 0 018 0v2.5"/>', 16)} Encrypted in transit (TLS) and at rest (AES-256)</div>
        </div>
      </div>

      <div class="quotes2">${QUOTES.slice(0, 2).map(q => `<figure class="quote"><blockquote>“${q.q}”</blockquote><figcaption>${badge(q.p, 'sm')}<span><b>${q.n}</b>${q.r}</span></figcaption></figure>`).join('')}</div>
    </div></section>

    <section class="section hp" id="pricing-teaser"><div class="wrap">
      <div class="hp-head">
        <div><p class="eyebrow">Pricing</p><h2>Simple per-person pricing for the whole suite.</h2>
          <p class="hp-sub">Every plan includes all seven products. Pay monthly, or save about 15% when you pay annually.</p></div>
        <div class="toggle" role="group" aria-label="Billing period">
          <button type="button" class="is-on" data-bill="m" aria-pressed="true">Monthly</button>
          <button type="button" data-bill="a" aria-pressed="false">Annual <em>save ~15%</em></button>
        </div>
      </div>
      <div class="tiers tiers-3">${PRICING.tiers.filter(t => ['free', 'team', 'biz'].includes(t.id)).map(t => `
        <article class="tier${t.featured ? ' is-featured' : ''}">
          ${t.featured ? '<span class="tier-flag">Most teams start here</span>' : ''}
          <h3>${t.name}</h3>
          <p class="tier-blurb">${t.blurb}</p>
          <p class="tier-price"><span class="amt num" data-price data-m="${t.m}" data-a="${t.a}">$${t.m}</span><span class="unit">${t.unit}</span></p>
          <a class="btn ${t.featured ? 'btn-primary' : 'btn-ghost'}" href="${url('pricing')}">${t.cta}</a>
          <ul class="ticks">${t.feats.slice(0, 4).map(f => `<li>${f}</li>`).join('')}</ul>
        </article>`).join('')}
      </div>
      <p class="hp-foot">Only need one or two products, from $4 per person? ${link(url('pricing#single'), 'Build your own bundle')} <span class="hp-sep">·</span> Larger organisation? ${link(url('pricing'), 'Enterprise options')}</p>
    </div></section>

    ${ctaBand('Start with one product, or bring the whole team.', 'Free for up to five people. Move your existing work in at your own pace.', ['Start free', url('pricing')], ['Book a demo', '#'])}`;
  }

  function homeInit() {
    const sec = $('#pricing-teaser');
    $$('[data-bill]', sec).forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.bill;
      $$('[data-bill]', sec).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
      $$('[data-price]', sec).forEach(el => { el.textContent = '$' + el.dataset[k]; });
    }));
  }

  /* =====================================================================
     SOLUTIONS — workflows & team tabs (moved off the homepage)
  ===================================================================== */
  function solutions() {
    const wfPick = WORKFLOWS.map((w, i) => `<button role="tab" id="wf-tab-${w.id}" aria-controls="wf-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><b>${w.label}</b><span>${w.blurb}</span></button>`).join('');
    const teamTabs = TEAMS.map((t, i) => `<button role="tab" id="team-tab-${t.id}" aria-controls="team-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${t.label}</button>`).join('');
    return `
    <section class="page-head"><div class="wrap">
      <p class="eyebrow">Solutions</p>
      <h1>The same suite, put together for how your team works.</h1>
      <p class="lede">Start from a real workflow or from your team, and see which products fit together.</p>
    </div></section>

    <section class="section section-alt" id="workflows"><div class="wrap">
      <div class="section-head"><p class="eyebrow">Connected workflows</p><h2>The work moves. The context goes with it.</h2></div>
      <div class="wf-grid">
        <div class="wf-pick" role="tablist" aria-label="Example workflows" aria-orientation="vertical">${wfPick}</div>
        <div class="wf-panel" id="wf-panel" role="tabpanel" aria-labelledby="wf-tab-request" tabindex="0"></div>
      </div>
    </div></section>

    <section class="section" id="teams"><div class="wrap">
      <div class="section-head"><p class="eyebrow">By team</p><h2>Same suite, different Mondays.</h2></div>
      <div class="teams-grid">
        <div class="team-tabs" role="tablist" aria-label="Teams" aria-orientation="vertical">${teamTabs}</div>
        <div class="team-panel" id="team-panel" role="tabpanel" aria-labelledby="team-tab-eng" tabindex="0"></div>
      </div>
    </div></section>

    ${ctaBand('Not sure where to start?', 'Tell us how your team works and we’ll suggest a setup.', ['Start free', url('pricing')], ['Book a demo', '#'])}`;
  }

  function solutionsInit() {
    const wf = $('#workflows'), wfp = $('#wf-panel');
    const wfHTML = w => `<ol class="timeline">${w.steps.map((s, i) => `<li style="--c:${s.p === 'ai' ? '#0B1233' : P(s.p).color}">
      <span class="tl-n num">${String(i + 1).padStart(2, '0')}</span>
      <div class="tl-body"><div class="tl-top">${badge(s.p, 'sm')}<span class="tl-prod">${pname(s.p)}</span></div><h3>${s.t}</h3><p>${s.d}</p><span class="tl-note">${s.note}</span></div></li>`).join('')}</ol>`;
    wfp.innerHTML = wfHTML(WORKFLOWS[0]);
    const wfSelect = tabs(wf, (i, btn) => { wfp.setAttribute('aria-labelledby', btn.id); swap(wfp, wfHTML(WORKFLOWS[i])); });

    const tm = $('#teams'), tp = $('#team-panel');
    const teamHTML = t => `<h3>${t.head}</h3><p class="team-text">${t.text}</p>
      <ul class="team-tools">${t.tools.map(x => `<li style="--c:${x[0] === 'ai' ? '#0B1233' : P(x[0]).color}">${badge(x[0], 'sm')}<b>${pname(x[0])}</b><span>${x[1]}</span></li>`).join('')}</ul>
      <div class="team-week"><h4>A typical week</h4><ul>${t.week.map(w => `<li>${w}</li>`).join('')}</ul></div>`;
    tp.innerHTML = teamHTML(TEAMS[0]);
    const teamSelect = tabs(tm, (i, btn) => { tp.setAttribute('aria-labelledby', btn.id); swap(tp, teamHTML(TEAMS[i])); });

    function hashNav() {
      const h = location.hash.slice(1); let m;
      if ((m = h.match(/^teams-(.+)$/))) { const i = TEAMS.findIndex(t => t.id === m[1]); if (i > -1) { teamSelect(i); $('#teams').scrollIntoView(); } }
      else if ((m = h.match(/^workflow-(.+)$/))) { const i = WORKFLOWS.findIndex(w => w.id === m[1]); if (i > -1) { wfSelect(i); $('#workflows').scrollIntoView(); } }
    }
    hashNav(); window.addEventListener('hashchange', hashNav);
  }

  /* =====================================================================
     PRODUCT PAGES
  ===================================================================== */
  function product(id) {
    const p = P(id), fam = FAMILIES.find(f => f.items.includes(id)), idx = ORDER.indexOf(id);
    const prev = P(ORDER[(idx + ORDER.length - 1) % ORDER.length]), next = P(ORDER[(idx + 1) % ORDER.length]);
    return `
    <section class="phero" style="--c:${p.color}"><div class="wrap phero-grid">
      <div class="phero-copy">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="${url('')}">Merudha</a><span>/</span><a href="${url('#ecosystem')}">Products</a><span>/</span><span>${p.name}</span></nav>
        <div class="phero-tag">${badge(id)}<span>${fam.label}</span></div>
        <h1>${p.h1}</h1>
        <p class="lede">${p.lead}</p>
        <div class="cta-row"><a class="btn btn-primary btn-lg" href="${url('pricing')}">Start free with ${p.name}</a><a class="btn btn-ghost btn-lg" href="${url('pricing')}">See pricing</a></div>
        <p class="fine">Part of the Merudha suite. Works on its own, connects to the rest.</p>
      </div>
      <div class="phero-stage"><p class="stage-label">Interactive preview</p>${frame(id)}</div>
    </div></section>

    <section class="section"><div class="wrap split">
      <div class="split-intro">${eyebrow('Real-world use')}<h2>Where ${p.name} earns its keep</h2><p>Three ordinary situations, and what changes when the tool understands the rest of the business.</p></div>
      <div class="uses">${p.useCases.map((u, i) => `<article class="use"><span class="use-n num">${String(i + 1).padStart(2, '0')}</span><div><p class="use-who">${u.who}</p><h3>${u.t}</h3><p>${u.d}</p></div></article>`).join('')}</div>
    </div></section>

    <section class="section section-alt"><div class="wrap">
      <div class="section-head">${eyebrow('Key capabilities')}<h2>What’s in ${p.name}</h2></div>
      <div class="caps">${p.capabilities.map(c => `<div class="cap"><h3>${c.t}</h3><p>${c.d}</p></div>`).join('')}</div>
    </div></section>

    <section class="section"><div class="wrap split">
      <div class="split-intro">${eyebrow('Part of a suite')}<h2>How ${p.name} connects to the rest of Merudha</h2><p>Nothing to configure. These links exist from the moment both products are switched on.</p></div>
      <div class="links">${p.connects.map(c => `<a class="link-row" href="${url('products/' + c.to)}" style="--c:${P(c.to).color}">
        <span class="link-pair">${badge(id, 'sm')}<i></i>${badge(c.to, 'sm')}</span>
        <div><h3>${p.name} + ${P(c.to).name}</h3><p>${c.d}</p></div><span class="dir-go">${arrow(16)}</span></a>`).join('')}
        <a class="link-row" href="${url('ai')}" style="--c:#0B1233"><span class="link-pair">${badge(id, 'sm')}<i></i>${badge('ai', 'sm')}</span><div><h3>${p.name} + Migoi</h3><p>Ask questions across ${p.name} and everything it’s linked to, with sources, and let AI draft the repetitive parts.</p></div><span class="dir-go">${arrow(16)}</span></a>
      </div>
    </div></section>

    <nav class="pager" aria-label="Other products"><div class="wrap pager-in">
      <a href="${url('products/' + prev.id)}"><small>Previous</small><b>${badge(prev.id, 'sm')} Merudha ${prev.name}</b></a>
      <a class="is-next" href="${url('products/' + next.id)}"><small>Next</small><b>Merudha ${next.name} ${badge(next.id, 'sm')}</b></a>
    </div></nav>

    ${ctaBand(`Try ${p.name} with your own team.`, 'Free for up to five people. Add the other products when it makes sense.', ['Start free', url('pricing')], ['Compare plans', url('pricing')])}`;
  }

  /* =====================================================================
     AI PAGE
  ===================================================================== */
  function ai() {
    const surfaces = AI_EXAMPLES.map((ex, i) => `<button role="tab" id="aip-tab-${ex.id}" aria-controls="aip-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${badge(ex.from, 'sm')}<span>${ex.tab}</span></button>`).join('');
    const where = {
      trail: 'Spots stalled work and overcommitted sprints; drafts issues from meetings and emails.',
      slate: 'Summarises changes to a page, answers questions from your SOPs and flags stale ones.',
      victa: 'Writes plain-English portal updates from real milestone progress.',
      echo: 'Catches you up on a channel and turns a settled thread into a page.',
      summit: 'Transcribes, summarises and proposes action items you can accept or discard.',
      relay: 'Drafts replies in your voice from the linked project status. Never sends on its own.',
      ledge: 'Explains an aging report, drafts reminders and flags invoices with open work.'
    };
    return `
    <section class="phero ai-hero" style="--c:#0B1233"><div class="wrap phero-grid">
      <div class="phero-copy">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="${url('')}">Merudha</a><span>/</span><span>Migoi</span></nav>
        <div class="phero-tag">${badge('ai')}<span>Migoi · inside every Merudha product</span></div>
        <h1>A quiet helper inside the tools you already use.</h1>
        <p class="lede">Migoi reads across tasks, docs, chats, meetings, email and invoices (only the ones you’re allowed to see) and helps with the part of the job that’s mostly moving information around.</p>
        <div class="cta-row"><a class="btn btn-primary btn-lg" href="${url('pricing')}">Start free</a><a class="btn btn-ghost btn-lg" href="#how">See it work</a></div>
        <p class="fine">Included in Team and Business plans. 30 requests a month on Starter.</p>
      </div>
      <div class="phero-stage" id="ai-hero-card">${aiCard(AI_EXAMPLES[1])}</div>
    </div></section>

    <section class="section" id="how"><div class="wrap">
      <div class="section-head">${eyebrow('Where it helps')}<h2>Five places you’ll notice it first</h2><p>Pick a surface to see a realistic request and what Migoi would do with it.</p></div>
      <div class="aip">
        <div class="aip-tabs" role="tablist" aria-label="Surfaces" aria-orientation="vertical">${surfaces}</div>
        <div class="aip-panel" id="aip-panel" role="tabpanel" aria-labelledby="aip-tab-meeting" tabindex="0"></div>
      </div>
    </div></section>

    <section class="section section-alt"><div class="wrap split">
      <div class="split-intro">${eyebrow('How it behaves')}<h2>Useful, and predictable.</h2><p>We built Migoi to be the colleague you’d trust with your inbox: careful, transparent and easy to correct.</p></div>
      <div class="uses">
        ${[['Permission-aware by design', 'It uses the same access rules as you. If you can’t open a page, an invoice or a private channel, neither can it, and it won’t hint that it exists.'],
        ['Every answer cites its sources', 'Each response lists the pages, threads, meetings and invoices it used, so you can check the work in one click.'],
        ['It proposes; you decide', 'Tasks, emails and page edits arrive as drafts. Nothing is created, sent or changed until you accept it.'],
        ['Admins stay in control', 'Turn it on per product or per team, set what it can read, and review how it’s being used. Your content isn’t used to train models.']].map((x, i) => `<article class="use"><span class="use-n num">${String(i + 1).padStart(2, '0')}</span><div><h3>${x[0]}</h3><p>${x[1]}</p></div></article>`).join('')}
      </div>
    </div></section>

    <section class="section"><div class="wrap">
      <div class="section-head">${eyebrow('In every product')}<h2>What it does in each one</h2></div>
      <div class="where">${ORDER.map(id => `<a class="where-row" href="${url('products/' + id)}" style="--c:${P(id).color}">${badge(id)}<b>Merudha ${P(id).name}</b><span>${where[id]}</span><span class="dir-go">${arrow(16)}</span></a>`).join('')}</div>
    </div></section>

    ${ctaBand('Let the busywork get done in the background.', 'Migoi comes with every plan. Try it on a real project.', ['Start free', url('pricing')], ['See pricing', url('pricing')])}`;
  }
  function aiInit() {
    const panel = $('#aip-panel');
    panel.innerHTML = aiCard(AI_EXAMPLES[0]);
    tabs($('.aip'), (i, btn) => { panel.setAttribute('aria-labelledby', btn.id); swap(panel, aiCard(AI_EXAMPLES[i])); });
  }

  /* =====================================================================
     PRICING
  ===================================================================== */
  const money = n => '$' + n.toLocaleString('en-US');
  function pricing() {
    const tiers = PRICING.tiers.map(t => `
      <article class="tier${t.featured ? ' is-featured' : ''}" data-tier="${t.id}">
        ${t.featured ? '<span class="tier-flag">Most teams start here</span>' : ''}
        <h3>${t.name}</h3>
        <p class="tier-blurb">${t.blurb}</p>
        <p class="tier-price">${t.custom ? '<span class="amt">Custom</span>' : `<span class="amt num" data-price data-m="${t.m}" data-a="${t.a}">${money(t.m)}</span>`}<span class="unit">${t.unit}</span></p>
        <a class="btn ${t.featured ? 'btn-primary' : 'btn-ghost'}" href="${t.custom ? '#' : url('')}">${t.cta}</a>
        <ul class="ticks">${t.feats.map(f => `<li>${f}</li>`).join('')}</ul>
      </article>`).join('');

    const rows = ORDER.map(id => `<label class="pick-row" style="--c:${P(id).color}">
      <input type="checkbox" value="${id}"${['trail', 'slate', 'relay'].includes(id) ? ' checked' : ''}>
      <span class="pick-box"></span>${badge(id, 'sm')}<span class="pick-name"><b>${P(id).name}</b><small>${P(id).short}</small></span>
      <span class="pick-price num" data-single="${id}"></span></label>`).join('');

    const faq = [
      ['Can I buy just one product?', 'Yes. Every product can be bought on its own, and each has its own page above. When you add a third or fourth, the suite is usually cheaper. The calculator shows when.'],
      ['What counts as a “person”?', 'Anyone who signs in to your workspace. Clients in Victa, guests in Echo and external attendees in Summit are free and unlimited.'],
      ['Is Migoi an extra charge?', 'No. It’s included on Team and Business with fair-use limits, and 30 requests a month on Starter. You can switch it off per product.'],
      ['Can we move our existing data in?', 'Yes. We have importers for common task, wiki, email and invoicing tools, and Enterprise plans include hands-on migration help.'],
      ['How does billing work for the suite?', 'One invoice, one payment method, in Ledge. Add or remove people and we prorate automatically.'],
      ['What if we outgrow Starter mid-project?', 'Upgrade in one click. Nothing moves and nothing breaks, you just lift the limits.']
    ];

    return `
    <section class="page-head"><div class="wrap">
      ${eyebrow('Pricing')}
      <h1>Pay for the suite, or just the parts you use.</h1>
      <p class="lede">Every plan includes all seven products and Migoi. If you only need one or two, you can buy them separately.</p>
      <div class="toggle" role="group" aria-label="Billing period">
        <button type="button" class="is-on" data-bill="m" aria-pressed="true">Monthly</button>
        <button type="button" data-bill="a" aria-pressed="false">Annual <em>save ~15%</em></button>
      </div>
    </div></section>

    <section class="section tight"><div class="wrap"><div class="tiers">${tiers}</div>
      <p class="fine center">Prices in USD. Annual plans are billed once a year. Taxes may apply.</p></div></section>

    <section class="section section-alt" id="single"><div class="wrap split">
      <div class="split-intro">${eyebrow('Individual products')}<h2>Only need one or two?</h2>
        <p>Choose the products and the number of people. We’ll show what it costs, and whether the full suite would be cheaper.</p>
        <label class="stepper">People <span><button type="button" data-step="-1" aria-label="Fewer people">−</button><input type="number" id="people" min="1" max="500" value="10" inputmode="numeric" aria-label="Number of people"><button type="button" data-step="1" aria-label="More people">+</button></span></label>
      </div>
      <div class="calc">
        <div class="picks" role="group" aria-label="Products">${rows}</div>
        <div class="calc-out" aria-live="polite">
          <div class="calc-line"><span>Selected products</span><b class="num" id="calc-total">$0</b></div>
          <div class="calc-line"><span>Full suite (Team plan)</span><b class="num" id="calc-suite">$0</b></div>
          <p class="calc-msg" id="calc-msg"></p>
          <p class="fine" id="calc-unit"></p>
        </div>
      </div>
    </div></section>

    <section class="section"><div class="wrap split">
      <div class="split-intro">${eyebrow('Questions')}<h2>Plain answers</h2><p>Something missing? <a class="textlink inline" href="#">Talk to a person</a>.</p></div>
      <div class="faq">${faq.map(f => `<details><summary>${f[0]}<span aria-hidden="true"></span></summary><p>${f[1]}</p></details>`).join('')}</div>
    </div></section>

    ${ctaBand('Start small. Grow into the suite.', 'Free for up to five people, with every product switched on.', ['Start free', url('')], ['Explore the suite', url('#suite')])}`;
  }

  function pricingInit() {
    let bill = 'm';
    const teamTier = PRICING.tiers.find(t => t.id === 'team');
    const people = $('#people');
    function updateTiers() {
      $$('[data-price]').forEach(el => { el.textContent = money(+el.dataset[bill]); });
      $$('[data-single]').forEach(el => { const v = PRICING.single[el.dataset.single][bill === 'm' ? 0 : 1]; el.innerHTML = `${money(v)}<small>/person</small>`; });
      calc();
    }
    function calc() {
      const n = Math.max(1, Math.min(500, parseInt(people.value, 10) || 1));
      const chosen = $$('.pick-row input:checked').map(i => i.value);
      const per = chosen.reduce((a, id) => a + PRICING.single[id][bill === 'm' ? 0 : 1], 0);
      const total = per * n, suite = (bill === 'm' ? teamTier.m : teamTier.a) * n, per2 = bill === 'm' ? 'month' : 'month, billed annually';
      $('#calc-total').textContent = money(total); $('#calc-suite').textContent = money(suite);
      const msg = $('#calc-msg');
      if (!chosen.length) msg.textContent = 'Pick at least one product to compare.';
      else if (total > suite) msg.textContent = `The full suite is ${money(total - suite)} a month cheaper than these ${chosen.length} products, and includes the other ${7 - chosen.length}.`;
      else if (total === suite) msg.textContent = 'These cost the same as the full suite. Most people take the suite.';
      else msg.textContent = `Buying just these saves ${money(suite - total)} a month compared with the full suite.`;
      $('#calc-unit').textContent = `${n} ${n === 1 ? 'person' : 'people'} · per ${per2}`;
    }
    $$('[data-bill]').forEach(b => b.addEventListener('click', () => {
      bill = b.dataset.bill; $$('[data-bill]').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); }); updateTiers();
    }));
    $$('.pick-row input').forEach(i => i.addEventListener('change', calc));
    people.addEventListener('input', calc);
    $$('[data-step]').forEach(b => b.addEventListener('click', () => { people.value = Math.max(1, Math.min(500, (parseInt(people.value, 10) || 1) + +b.dataset.step)); calc(); }));
    updateTiers();
  }

  /* ---------- Boot ---------- */
  function boot() {
    const body = document.body, page = body.dataset.page, app = $('#app');
    $('#site-header').innerHTML = window.UI.header();
    $('#site-footer').innerHTML = window.UI.footer();
    window.UI.initHeader();
    window.Mockups.bind();

    if (page === 'home') { app.innerHTML = home(); homeInit(); }
    else if (page === 'product') { app.style.setProperty('--c', P(body.dataset.product).color); app.innerHTML = product(body.dataset.product); }
    else if (page === 'solutions') { app.innerHTML = solutions(); solutionsInit(); }
    else if (page === 'ai') { app.style.setProperty('--c', '#0B1233'); app.innerHTML = ai(); aiInit(); }
    else if (page === 'pricing') { app.innerHTML = pricing(); pricingInit(); }
    else if (page === 'signin') { $('#site-footer').textContent = ''; document.body.classList.add('is-auth'); app.innerHTML = signin(); signinInit(); }
  }

  /* =====================================================================
     SIGN IN
  ===================================================================== */
  function signin() {
    const { svg, asset } = window.UI;
    const ico = {
      mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7.5l8 6 8-6"/>',
      lock: '<rect x="4.5" y="10.5" width="15" height="9.5" rx="2"/><path d="M8 10.5V8a4 4 0 018 0v2.5"/>',
      eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
      key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2.5 2.5"/>'
    };
    const feed = [
      ['victa', 'Marcus approved Homepage design v3', 'Victa · Harbor & Pine', '2 min'],
      ['ledge', 'INV-1048 paid · $4,750.00', 'Ledge · Harbor & Pine', '1 h'],
      ['trail', 'TRL-247 moved to In review', 'Trail · Sprint 14', '3 h'],
      ['relay', 'New email in support@', 'Relay · Pricing page: photo swap', '4 h']
    ];
    return `
    <section class="auth">
      <div class="auth-main">
        <div class="auth-top">
          <a href="${url('')}" class="auth-logo" aria-label="Merudha home"><img src="${asset('merudha-logo.svg')}" alt="Merudha" width="144" height="36"></a>
          <span class="auth-new">New to Merudha? <a href="${url('pricing')}">Start free</a></span>
        </div>
        <div class="auth-card">
          <h1>Welcome back</h1>
          <p class="auth-sub">Sign in to pick up where your team left off.</p>
          <button class="auth-sso" type="button" data-sso>${svg(ico.key, 18)} Continue with single sign-on</button>
          <div class="auth-or"><span>or sign in with email</span></div>
          <form class="auth-form" data-signin novalidate>
            <label class="field"><span>Work email</span>
              <span class="inp">${svg(ico.mail, 18)}<input type="email" name="email" autocomplete="email" placeholder="you@company.com" required></span></label>
            <label class="field"><span class="field-row">Password <a href="#">Forgot password?</a></span>
              <span class="inp">${svg(ico.lock, 18)}<input type="password" name="password" autocomplete="current-password" placeholder="At least 8 characters" required>
              <button type="button" class="pw-toggle" aria-label="Show password" data-pw>${svg(ico.eye, 18)}</button></span></label>
            <label class="check"><input type="checkbox" name="remember" checked><span>Keep me signed in on this device</span></label>
            <p class="auth-msg" role="alert" hidden></p>
            <button class="btn btn-primary btn-lg auth-submit" type="submit">Sign in ${window.UI.arrow(16)}</button>
          </form>
          <p class="auth-legal">By signing in you agree to our <a href="#">Terms</a> and <a href="#">Privacy Policy</a>.</p>
        </div>
      </div>
      <aside class="auth-side" aria-label="Recent activity preview">
        <div class="auth-side-in">
          <p class="eyebrow">Your workspace, waiting</p>
          <h2>Everything your team did, in one place.</h2>
          <div class="auth-feed">
            <div class="af-head"><b>Good morning, Dana</b><span class="chip">4 updates</span></div>
            ${feed.map(f => `<div class="af-row" style="--c:${P(f[0]).color}">${badge(f[0], 'sm')}<div><b>${f[1]}</b><small>${f[2]}</small></div><span class="num">${f[3]}</span></div>`).join('')}
          </div>
          <figure class="auth-quote"><blockquote>“Clients open the portal and we just… don’t write the Friday email. That’s eight hours a month back.”</blockquote><figcaption><span class="m-av" style="--c:#B08468">AR</span><span><b>Anika Rao</b>Operations lead, Fernhill Studio</span></figcaption></figure>
        </div>
      </aside>
    </section>`;
  }
  function signinInit() {
    const form = $('[data-signin]'), msg = $('.auth-msg');
    const show = (t, ok) => { msg.hidden = false; msg.textContent = t; msg.classList.toggle('is-ok', !!ok); };
    $('[data-pw]').addEventListener('click', e => {
      const i = $('input[name="password"]'), on = i.type === 'password';
      i.type = on ? 'text' : 'password';
      e.currentTarget.setAttribute('aria-label', on ? 'Hide password' : 'Show password');
    });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const email = form.email.value.trim(), pw = form.password.value;
      $$('input', form).forEach(i => i.classList.remove('is-bad'));
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { form.email.classList.add('is-bad'); form.email.focus(); return show('Enter a valid work email address.'); }
      if (pw.length < 8) { form.password.classList.add('is-bad'); form.password.focus(); return show('Your password should be at least 8 characters.'); }
      /* TODO: send { email, pw } to your authentication endpoint here. */
      show('Details look good, but sign-in isn’t connected to a backend yet.', true);
    });
    $('[data-sso]').addEventListener('click', () => show('Single sign-on isn’t connected to a backend yet.', true));
  }
  boot();
})();
