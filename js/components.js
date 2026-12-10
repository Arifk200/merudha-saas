/* Merudha — shared UI helpers, header & footer. */
(function () {
  const { ICONS, PRODUCTS, ORDER, FAMILIES, TEAMS, WORKFLOWS } = window.MERUDHA;
  const ROOT = document.body.dataset.root || './';
  const isFile = location.protocol === 'file:';

  /* url('products/trail') -> relative link that works on a server and on file:// */
  function url(path) {
    if (!path) return ROOT + (isFile ? 'index.html' : '');
    const clean = path.replace(/^\/|\/$/g, '');
    const [p, hash] = clean.split('#');
    const base = p ? ROOT + p + '/' + (isFile ? 'index.html' : '') : ROOT + (isFile ? 'index.html' : '');
    return base + (hash ? '#' + hash : '');
  }
  const asset = p => ROOT + 'assets/' + p;

  const svg = (inner, s, sw) => `<svg viewBox="0 0 24 24" width="${s || 16}" height="${s || 16}" fill="none" stroke="currentColor" stroke-width="${sw || 1.6}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const arrow = (s) => svg('<path d="M5 12h14M13 6l6 6-6 6"/>', s || 14, 1.8);
  const chev = svg('<path d="M6 9l6 6 6-6"/>', 12, 2);
  const badge = (id, size) => {
    const c = id === 'ai' ? '#0B1233' : PRODUCTS[id].color;
    return `<span class="pbadge${size ? ' ' + size : ''}" style="--c:${c}">${svg(ICONS[id], size === 'lg' ? 22 : size === 'sm' ? 14 : 18)}</span>`;
  };
  const pname = id => id === 'ai' ? 'Migoi' : 'Merudha ' + PRODUCTS[id].name;
  const aiShort = 'A quiet AI helper inside each product';

  /* ---------- Header ---------- */
  function productLinks(extraClass) {
    return FAMILIES.map(f => `
      <div class="mega-col">
        <div class="mega-h">${f.label}</div>
        ${f.items.map(id => `
          <a class="mega-link ${extraClass || ''}" href="${url('products/' + id)}" style="--c:${PRODUCTS[id].color}">
            ${badge(id)}<span><b>${PRODUCTS[id].name}</b><small>${PRODUCTS[id].short}</small></span>
          </a>`).join('')}
      </div>`).join('');
  }

  function header() {
    const page = document.body.dataset.page;
    const teamLinks = TEAMS.map(t => `<a href="${url('solutions#teams-' + t.id)}">${t.label}</a>`).join('');
    const wfLinks = WORKFLOWS.map(w => `<a href="${url('solutions#workflow-' + w.id)}">${w.label}</a>`).join('');
    return `
    <header class="site-header" data-header>
      <div class="wrap nav">
        <a class="brand" href="${url('')}" aria-label="Merudha home" title="Merudha home"><img src="${asset('merudha-logo.svg')}" alt="Merudha" width="144" height="36"></a>
        <nav class="primary" aria-label="Primary">
          <div class="nav-item" data-menu>
            <button class="nav-link" type="button" aria-expanded="false" aria-controls="menu-products"${page === 'product' || page === 'ai' ? ' data-current="true"' : ''}>Products ${chev}</button>
          </div>
          <div class="nav-item" data-menu>
            <button class="nav-link" type="button" aria-expanded="false" aria-controls="menu-solutions">Solutions ${chev}</button>
            <div class="menu menu-sm" id="menu-solutions" hidden>
              <a class="menu-all" href="${url('solutions')}">All solutions</a><div class="menu-h">By team</div>${teamLinks}
              <div class="menu-h">Connected workflows</div>${wfLinks}
            </div>
          </div>
          <a class="nav-link" href="${url('pricing')}"${page === 'pricing' ? ' aria-current="page"' : ''}>Pricing</a>
          <div class="nav-item" data-menu>
            <button class="nav-link" type="button" aria-expanded="false" aria-controls="menu-resources">Resources ${chev}</button>
            <div class="menu menu-sm" id="menu-resources" hidden>
              <a href="${url('#trust')}">Security &amp; architecture</a>
              <a href="${url('#trust')}">Customer stories</a>
              <a href="#">Documentation <em>Soon</em></a>
              <a href="#">Migration guides <em>Soon</em></a>
              <a href="#">Changelog <em>Soon</em></a>
            </div>
          </div>
        </nav>
        <div class="nav-actions">
          <a class="nav-signin" href="${url('signin')}"${page === 'signin' ? ' aria-current="page"' : ''}>Sign in</a>
          <a class="btn btn-primary btn-sm" href="${url('pricing')}">Start free</a>
        </div>
        <button class="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-panel" data-burger><i></i><i></i></button>
      </div>

      <div class="mega" id="menu-products" hidden>
        <div class="wrap mega-grid">
          ${productLinks()}
          <div class="mega-col mega-ex">
            <div class="mega-h">Explore</div>
            <a class="mega-plain" href="${url('solutions')}"><b>Solutions</b><small>By team, and connected workflows</small></a>
            <a class="mega-plain" href="${url('pricing')}"><b>Pricing</b><small>The whole suite, or one product</small></a>
            <a class="mega-plain" href="${url('#suite')}"><b>Suite overview</b><small>How the seven fit together</small></a>
            <a class="mega-ai-note" href="${url('ai')}">${badge('ai', 'sm')}<span><b>Migoi</b> · a quiet AI helper inside each product</span></a>
          </div>
        </div>
      </div>

      <div class="mobile-panel" id="mobile-panel" hidden>
        <div class="wrap">
          <details class="m-acc" open><summary>Products ${chev}</summary>
            ${FAMILIES.map(f => `<div class="m-fam">${f.label}</div>${f.items.map(id => `<a class="m-link" href="${url('products/' + id)}">${badge(id, 'sm')} <span><b>${PRODUCTS[id].name}</b> <small>${PRODUCTS[id].short}</small></span></a>`).join('')}`).join('')}
            <div class="m-fam">Helper</div>
            <a class="m-link" href="${url('ai')}">${badge('ai', 'sm')} <span><b>Migoi</b> <small>${aiShort}</small></span></a>
          </details>
          <details class="m-acc"><summary>Solutions ${chev}</summary>${teamLinks}${wfLinks}</details>
          <a class="m-plain" href="${url('pricing')}">Pricing</a>
          <details class="m-acc"><summary>Resources ${chev}</summary><a href="${url('#trust')}">Security &amp; architecture</a><a href="${url('#trust')}">Customer stories</a><a href="#">Documentation <em>Soon</em></a></details>
          <div class="m-cta"><a class="btn btn-ghost" href="${url('signin')}">Sign in</a><a class="btn btn-primary" href="${url('pricing')}">Start free</a></div>
        </div>
      </div>
    </header>`;
  }

  /* ---------- Footer ---------- */
  function footer() {
    const col = (title, links) => `<div class="f-col"><h3>${title}</h3><ul>${links.map(l => `<li><a href="${l[1]}">${l[0]}</a></li>`).join('')}</ul></div>`;
    return `
    <footer class="site-footer">
      <div class="wrap">
        <div class="f-grid">
          <div class="f-brand">
            <a href="${url('')}" aria-label="Merudha home"><img src="${asset('merudha-logo.svg')}" alt="Merudha" width="120" height="30" loading="lazy"></a>
            <p>The connected workspace for tasks, docs, clients, conversations, meetings, email and money.</p>
            <p class="f-small">Made for teams who’d rather be doing the work than managing the tools.</p>
          </div>
          ${col('Products', ORDER.map(id => ['Merudha ' + PRODUCTS[id].name, url('products/' + id)]).concat([['Migoi', url('ai')]]))}
          ${col('Solutions', TEAMS.map(t => [t.label, url('solutions#teams-' + t.id)]).concat(WORKFLOWS.map(w => [w.label, url('solutions#workflow-' + w.id)])))}
          ${col('Resources', [['Pricing', url('pricing')], ['Security & architecture', url('#trust')], ['Customer stories', url('#trust')], ['Documentation', '#'], ['Changelog', '#'], ['System status', '#']])}
          ${col('Company', [['About', '#'], ['Careers', '#'], ['Contact sales', '#'], ['Privacy', '#'], ['Terms', '#'], ['Data processing', '#']])}
        </div>
        <div class="f-bottom"><span>© 2026 Merudha. All rights reserved.</span><span class="f-small">Seven products. One workspace.</span></div>
      </div>
    </footer>`;
  }

  /* ---------- Header behaviour ---------- */
  function initHeader() {
    const hdr = document.querySelector('[data-header]');
    if (!hdr) return;
    const items = [...hdr.querySelectorAll('[data-menu]')];
    const panelFor = btn => hdr.querySelector('#' + btn.getAttribute('aria-controls'));
    let timer;

    function closeAll(except) {
      items.forEach(it => {
        const b = it.querySelector('button'); if (b === except) return;
        b.setAttribute('aria-expanded', 'false'); const p = panelFor(b); if (p) { p.classList.remove('is-open'); p.hidden = true; }
      });
    }
    function open(btn) {
      clearTimeout(timer); closeAll(btn);
      const p = panelFor(btn); p.hidden = false;
      requestAnimationFrame(() => p.classList.add('is-open'));
      btn.setAttribute('aria-expanded', 'true');
    }
    function close(btn) {
      btn.setAttribute('aria-expanded', 'false'); const p = panelFor(btn); p.classList.remove('is-open');
      setTimeout(() => { if (btn.getAttribute('aria-expanded') === 'false') p.hidden = true; }, 160);
    }
    const canHover = window.matchMedia('(hover: hover) and (min-width: 960px)');

    items.forEach(it => {
      const b = it.querySelector('button'), p = panelFor(b);
      b.addEventListener('click', () => b.getAttribute('aria-expanded') === 'true' ? close(b) : open(b));
      const enter = () => { if (canHover.matches) open(b); };
      const leave = () => { if (canHover.matches) { clearTimeout(timer); timer = setTimeout(() => close(b), 140); } };
      it.addEventListener('mouseenter', enter); it.addEventListener('mouseleave', leave);
      p.addEventListener('mouseenter', () => { if (canHover.matches) clearTimeout(timer); });
      p.addEventListener('mouseleave', leave);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { const o = items.map(i => i.querySelector('button')).find(b => b.getAttribute('aria-expanded') === 'true'); if (o) { close(o); o.focus(); } closeMobile(); }
    });
    document.addEventListener('click', e => { if (!hdr.contains(e.target)) items.forEach(i => close(i.querySelector('button'))); });
    hdr.addEventListener('focusout', e => { if (e.relatedTarget && !hdr.contains(e.relatedTarget)) items.forEach(i => close(i.querySelector('button'))); });

    // mobile
    const burger = hdr.querySelector('[data-burger]'), mp = hdr.querySelector('#mobile-panel');
    function closeMobile() { burger.setAttribute('aria-expanded', 'false'); mp.hidden = true; document.body.classList.remove('no-scroll'); }
    burger.addEventListener('click', () => {
      const o = burger.getAttribute('aria-expanded') === 'true';
      if (o) closeMobile(); else { burger.setAttribute('aria-expanded', 'true'); mp.hidden = false; document.body.classList.add('no-scroll'); closeAll(); }
    });
    mp.addEventListener('click', e => { if (e.target.closest('a[href]')) closeMobile(); });
    window.addEventListener('resize', () => { if (window.innerWidth >= 960) closeMobile(); });

    const onScroll = () => hdr.classList.toggle('is-scrolled', window.scrollY > 4);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  }

  window.UI = { ROOT, url, asset, svg, arrow, chev, badge, pname, header, footer, initHeader };
})();
