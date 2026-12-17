/* Home page interactions */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = matchMedia('(hover: hover)').matches;
  /* calls fn(true/false) as el enters and leaves the screen */
  const watch = (el, threshold, fn) => new IntersectionObserver(([e]) => fn(e.isIntersecting), { threshold }).observe(el);

  /* reveal on scroll */
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
  }), { threshold: 0.08 });
  $$('.reveal').forEach(el => seen.observe(el));

  /* ---- hero carousel ---- */
  const hf = $('[data-hf]');
  const slides = $$('.hf-s', hf), dots = $$('[data-go]', hf), pauseBtn = $('[data-pause]', hf);
  const LENGTH = 8000;
  let slide = 0, elapsed = 0, last = performance.now(), paused = calm, onScreen = true, focused = false;
  const showSlide = k => {
    slide = (k + slides.length) % slides.length;
    elapsed = 0;
    slides.forEach((s, j) => {
      s.classList.toggle('on', j === slide);
      $$('video', s).forEach(v => {
        if (j !== slide || calm || paused) return v.pause();
        if (!v.src) v.src = v.dataset.src;
        v.play().catch(() => {});
      });
    });
    dots.forEach((d, j) => {
      d.classList.toggle('on', j === slide);
      d.setAttribute('aria-selected', j === slide);
      d.style.setProperty('--prog', 0);
    });
    hf.dataset.theme = slides[slide].dataset.theme;
    dispatchEvent(new Event('hero:theme'));
  };
  const setPaused = v => {
    paused = v;
    hf.classList.toggle('paused', v);
    pauseBtn.setAttribute('aria-label', v ? 'Play slides' : 'Pause slides');
    $$('video', slides[slide]).forEach(video => {
      if (v) return video.pause();
      if (!video.src) video.src = video.dataset.src;
      video.play().catch(() => {});
    });
  };
  const tick = now => {
    const step = Math.min(now - last, 100);
    last = now;
    if (!paused && onScreen && !focused) {
      elapsed += step;
      dots[slide].style.setProperty('--prog', Math.min(1, elapsed / LENGTH));
      if (elapsed >= LENGTH) showSlide(slide + 1);
    }
    requestAnimationFrame(tick);
  };
  dots.forEach((d, k) => d.addEventListener('click', () => showSlide(k)));
  $('[data-next]', hf).addEventListener('click', () => showSlide(slide + 1));
  $('[data-prev]', hf).addEventListener('click', () => showSlide(slide - 1));
  pauseBtn.addEventListener('click', () => setPaused(!paused));
  hf.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) showSlide(slide + step);
  });
  /* hold still while someone is tabbing through a slide */
  hf.addEventListener('focusin', e => { focused = e.target.matches(':focus-visible'); });
  hf.addEventListener('focusout', () => { focused = false; });
  watch(hf, 0.3, v => { onScreen = v; });
  hf.classList.toggle('paused', paused);
  showSlide(0);
  requestAnimationFrame(tick);

  /* sale countdown and code */
  const cd = $('[data-count]', hf);
  if (cd) {
    const end = new Date(cd.dataset.count).getTime(), z = n => String(n).padStart(2, '0');
    const count = () => {
      const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      $('[data-d]', cd).textContent = z(Math.floor(s / 86400));
      $('[data-h]', cd).textContent = z(Math.floor(s / 3600) % 24);
      $('[data-m]', cd).textContent = z(Math.floor(s / 60) % 60);
      $('[data-sec]', cd).textContent = z(s % 60);
    };
    count(); setInterval(count, 1000);
  }
  $$('[data-copy]', hf).forEach(b => b.addEventListener('click', () => {
    navigator.clipboard?.writeText(b.dataset.copy).catch(() => {});
    b.textContent = 'Copied';
    setTimeout(() => (b.textContent = 'Copy'), 1600);
  }));
  const video = $('.player video', hf), bar = $('[data-prog]', hf);
  video?.addEventListener('timeupdate', () => { if (video.duration) bar.style.width = video.currentTime / video.duration * 100 + '%'; });

  /* gentle snow on the sale slide */
  const cv = $('[data-snow]', hf);
  if (cv && !calm) {
    const ctx = cv.getContext('2d');
    let flakes = [];
    const size = () => {
      cv.width = cv.offsetWidth; cv.height = cv.offsetHeight;
      flakes = Array.from({ length: Math.round(cv.width / 18) }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: Math.random() * 1.6 + .5, v: Math.random() * .4 + .2, w: Math.random() * 6 }));
    };
    size(); addEventListener('resize', size);
    const snow = () => {
      if (cv.parentElement.classList.contains('on') && onScreen) {
        ctx.clearRect(0, 0, cv.width, cv.height);
        ctx.fillStyle = 'rgba(255,255,255,.6)';
        flakes.forEach(f => {
          f.y += f.v; f.w += .01; f.x += Math.sin(f.w) * .3;
          if (f.y > cv.height) { f.y = -4; f.x = Math.random() * cv.width; }
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
        });
      }
      requestAnimationFrame(snow);
    };
    snow();
  }

  /* ---- tabs, with optional auto-advance (data-tabs="ms") ---- */
  $$('[data-tabs]').forEach(root => {
    const tabs = $$('[role="tab"]', root);
    const ms = calm ? 0 : Number(root.dataset.tabs) || 0;
    let current = 0, auto = ms > 0;
    const show = i => {
      current = (i + tabs.length) % tabs.length;
      tabs.forEach((t, n) => {
        const on = n === current;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        t.classList.remove('is-timing');
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (auto) {
        void tabs[current].offsetWidth; // restart the progress bar
        tabs[current].classList.add('is-timing');
      }
    };
    tabs.forEach((t, i) => {
      t.tabIndex = i ? -1 : 0;
      t.addEventListener('click', () => { auto = false; show(i); });
      t.addEventListener('keydown', e => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        auto = false;
        show(current + step);
        tabs[current].focus();
      });
    });
    if (!auto) return;
    root.style.setProperty('--dur', ms + 'ms');
    root.addEventListener('animationend', e => { if (auto && e.animationName === 'prog') show(current + 1); });
    let visible = false, hover = false, focus = false;
    const sync = () => root.classList.toggle('is-paused', !visible || hover || focus);
    if (canHover) {
      root.addEventListener('mouseenter', () => { hover = true; sync(); });
      root.addEventListener('mouseleave', () => { hover = false; sync(); });
    }
    root.addEventListener('focusin', () => { focus = true; sync(); });
    root.addEventListener('focusout', () => { focus = false; sync(); });
    watch(root, 0.25, v => { visible = v; sync(); });
    sync();
    show(0);
  });

  /* ---- Migoi orbit: works through each tool in turn ---- */
  const orbit = $('[data-orbit]');
  const JOBS = [['summit', 'Call notes saved to Slate'], ['trail', '6 tasks added to Trail'], ['echo', 'Reply drafted in Echo'], ['slate', 'Update drafted in Slate'], ['vista', 'Ready to share on Vista']];
  let job = 0, timer = null;
  const work = () => {
    const [key, result] = JOBS[job++ % JOBS.length];
    $$('[data-arm]', orbit).forEach(a => a.classList.toggle('on', a.dataset.arm === key));
    $('[data-done]', orbit).textContent = result;
  };
  work();
  if (!calm) watch(orbit, 0.2, v => { clearInterval(timer); if (v) timer = setInterval(work, 3200); });
})();
