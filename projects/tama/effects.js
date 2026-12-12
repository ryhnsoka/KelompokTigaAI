/* ============================================================
   SEMBAKO TRACKER — Efek "Showy" (progress, kursor, magnetik,
   spotlight, tilt 3D, parallax) — hormati reduced-motion
   ============================================================ */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  /* ---------- Scroll progress ---------- */
  const bar = document.getElementById('progress');
  if (bar) {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Kursor glow ---------- */
  const cursor = document.getElementById('cursor');
  if (cursor && !reduce && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; cursor.style.opacity = '1'; }, { passive: true });
    addEventListener('mouseleave', () => { cursor.style.opacity = '0'; });
    (function loop() {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      cursor.style.transform = `translate(${cx - 260}px, ${cy - 260}px)`;
      requestAnimationFrame(loop);
    })();
  } else if (cursor) {
    cursor.remove();
  }

  /* ---------- Magnetik tombol ---------- */
  if (!reduce) {
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.18;
        const dy = (e.clientY - r.top - r.height / 2) * 0.28;
        btn.style.transform = `translate(${dx}px, ${dy}px) scale(1.02)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- Spotlight kartu ---------- */
  if (!reduce) {
    document.querySelectorAll('.feature, .faq-item, .tl, .chip').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---------- Tilt 3D pada ponsel ---------- */
  const tiltEl = document.querySelector('.phone');
  if (tiltEl && !reduce && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const wrap = tiltEl.closest('.phone-wrap') || tiltEl.parentElement;
    wrap.addEventListener('mousemove', e => {
      const r = wrap.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      tiltEl.style.animation = 'none';
      tiltEl.style.transform = `rotateY(${px * 16 - 10}deg) rotateX(${-py * 12 + 4}deg) translateY(-8px)`;
    });
    wrap.addEventListener('mouseleave', () => {
      tiltEl.style.transform = '';
      tiltEl.style.animation = '';
    });
  }

  /* ---------- Parallax orb hero ---------- */
  if (!reduce) {
    const orbs = document.querySelectorAll('.orb');
    const hero = document.querySelector('.hero');
    if (hero && orbs.length) {
      hero.addEventListener('mousemove', e => {
        const r = hero.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        orbs.forEach((o, i) => {
          const depth = (i + 1) * 10;
          o.style.transform = `translate(${px * depth}px, ${py * depth}px)`;
        });
      }, { passive: true });
    }
  }
})();
