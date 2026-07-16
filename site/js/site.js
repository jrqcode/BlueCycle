/* BlueCycle — shared page behavior: drawer, reveals, stat readouts, wipe */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Hero footage — hold on the poster frame for reduced motion,
         otherwise nudge playback where autoplay gets deferred ---- */
  const heroVideo = document.querySelector('.hero__bg video');
  if (heroVideo) {
    if (reduced) {
      heroVideo.removeAttribute('autoplay');
      heroVideo.pause();
    } else {
      const nudge = () => { if (heroVideo.paused) heroVideo.play().catch(() => {}); };
      nudge();
      document.addEventListener('visibilitychange', () => { if (!document.hidden) nudge(); }, { passive: true });
    }
  }

  /* ---- Mobile drawer ---- */
  const menuBtn = document.querySelector('.nav__menu');
  const drawer = document.getElementById('drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open);
    });
    drawer.addEventListener('click', e => {
      if (e.target.tagName === 'A') { drawer.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
    });
  }

  /* ---- Scroll reveals ---- */
  const targets = document.querySelectorAll('.bc-frow, .ch, .tc, .check-item, .stage-link, .bio, .stats-band, .ba-wrap');
  if (!reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(el => { el.classList.add('rv'); io.observe(el); });
  }

  /* ---- Stat readouts — numbers settle like instruments ---- */
  const stats = document.querySelectorAll('.stat .n');
  if (stats.length && !reduced && 'IntersectionObserver' in window) {
    const tick = el => {
      const digits = el.firstChild; // text node with the number
      const end = parseInt(digits.textContent, 10);
      if (isNaN(end)) return;
      const dur = 1100, t0 = performance.now();
      const step = now => {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        digits.textContent = Math.round(end * eased);
        if (p < 1) requestAnimationFrame(step);
      };
      digits.textContent = '0';
      requestAnimationFrame(step);
    };
    const io2 = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { tick(en.target); io2.unobserve(en.target); } });
    }, { threshold: 0.5 });
    stats.forEach(el => io2.observe(el));
  }

  /* ---- HTL reactor gauges — readings drift like live instruments ---- */
  const tempEl = document.getElementById('htl-temp');
  const pressEl = document.getElementById('htl-press');
  if (tempEl && pressEl && !reduced) {
    let last = 0;
    const tick = t => {
      if (t - last > 140) {
        last = t;
        tempEl.textContent = (350 + Math.sin(t / 720) * 1.6 + (Math.random() - .5) * 0.7).toFixed(1);
        pressEl.textContent = (200 + Math.sin(t / 930 + 1) * 2.1 + (Math.random() - .5) * 0.9).toFixed(1);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---- Contact form — validate, then hand off to the visitor's mail client ---- */
  const form = document.querySelector('.form-card');
  if (form) {
    const status = form.querySelector('.form-status');
    const say = (msg, ok) => {
      if (!status) return;
      status.textContent = msg;
      status.hidden = false;
      status.className = 'form-status ' + (ok ? 'form-status--ok' : 'form-status--err');
    };
    form.addEventListener('submit', e => {
      e.preventDefault();
      let firstBad = null;
      form.querySelectorAll('.ctrl[required]').forEach(el => {
        const bad = !el.value.trim() || (el.type === 'email' && !el.checkValidity());
        el.setAttribute('aria-invalid', bad);
        if (bad && !firstBad) firstBad = el;
      });
      if (firstBad) {
        say('Please fill in the highlighted fields so we know how to reach you.', false);
        firstBad.focus();
        return;
      }
      const v = n => (form.elements[n]?.value || '').trim();
      const subject = `Website inquiry — ${v('technology')}`;
      const body = [
        `Name: ${v('first_name')} ${v('last_name')}`,
        `Email: ${v('email')}`,
        `Interested in: ${v('technology')}`,
        '',
        v('message'),
      ].join('\n');
      location.href = 'mailto:info@bluecycle.org?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      say('Opening your email app with your message addressed to info@bluecycle.org — just press send.', true);
    });
    form.addEventListener('input', e => {
      if (e.target.matches('.ctrl[aria-invalid="true"]') && e.target.value.trim()) e.target.setAttribute('aria-invalid', 'false');
    });
  }

  /* ---- Before/after wipe ---- */
  document.querySelectorAll('.ba').forEach(ba => {
    const range = ba.querySelector('.ba__range');
    if (!range) return;
    const set = v => ba.style.setProperty('--pos', v + '%');
    range.addEventListener('input', () => set(range.value));
    set(range.value);
    if (!reduced && 'IntersectionObserver' in window) {
      // one slow sweep on first view: bloom → clear
      const io3 = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (!en.isIntersecting) return;
          io3.unobserve(ba);
          const from = 82, to = 38, dur = 2200, t0 = performance.now();
          const sweep = now => {
            const p = Math.min((now - t0) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const v = from + (to - from) * eased;
            set(v); range.value = v;
            if (p < 1 && !ba.matches(':hover')) requestAnimationFrame(sweep);
          };
          requestAnimationFrame(sweep);
        });
      }, { threshold: 0.4 });
      io3.observe(ba);
    }
  });
})();
