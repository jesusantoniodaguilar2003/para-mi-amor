/* ══════════════════════════════════════════════════════════
   EXTRAS.JS — Diane
   Gran final · "siempre" escrito a mano · corazón interactivo · música
══════════════════════════════════════════════════════════ */
(function () {
  const rnd = (a, b) => a + Math.random() * (b - a);
  const LITE = document.documentElement.classList.contains('lite-fx');

  /* ── Capa de efectos encima de todo (pétalos del final) ── */
  const fx = document.createElement('div');
  fx.id = 'finale-fx';
  document.body.appendChild(fx);

  /* ── Partir "siempre" en letras para escribirlo a mano ── */
  const sub = document.querySelector('#s7 .final-sub');
  if (sub && !sub.dataset.split) {
    const word = sub.textContent.trim();
    sub.textContent = '';
    [...word].forEach(ch => {
      const s = document.createElement('span');
      s.className = 'ink';
      s.textContent = ch;
      sub.appendChild(s);
    });
    sub.dataset.split = '1';
  }

  /* ── Linternas que suben por toda la pantalla ── */
  function launchLanterns(n, fromX) {
    const host = document.querySelector('#s7 .sec-deco') || fx;
    for (let k = 0; k < n; k++) {
      const l = document.createElement('div');
      l.className = 'fl-lantern';
      const w = rnd(16, 46);
      l.style.setProperty('--w', w + 'px');
      l.style.left = (fromX != null ? fromX + rnd(-8, 8) : rnd(2, 96)) + '%';
      if (!LITE) l.style.filter = 'blur(' + (w < 24 ? 1.5 : 0) + 'px)';
      host.appendChild(l);
      const dur = rnd(8, 14);
      gsap.fromTo(l,
        { y: 0, x: 0, opacity: 0, scale: rnd(.8, 1.1) },
        { y: -(window.innerHeight + 260), x: rnd(-90, 90), opacity: 1, duration: dur,
          delay: rnd(0, 3.5), ease: 'sine.inOut', onComplete: () => l.remove() });
      gsap.to(l, { opacity: .35, duration: dur * .35, delay: dur * .7, ease: 'power1.in' });
      gsap.to(l, { rotation: rnd(-8, 8), duration: rnd(1.6, 2.6), repeat: -1, yoyo: true, ease: 'sine.inOut' });
    }
  }

  /* ── Lluvia de pétalos ── */
  const PETAL_COLORS = ['#f9a8d4', '#f472b6', '#e9d5ff', '#fda4af', '#fbcfe8', '#d8b4fe'];
  function petalStorm(n) {
    for (let k = 0; k < n; k++) {
      const p = document.createElement('div');
      p.className = 'storm-petal';
      const s = rnd(9, 20);
      p.style.width = s + 'px';
      p.style.height = (s * .72) + 'px';
      p.style.background = PETAL_COLORS[k % PETAL_COLORS.length];
      p.style.left = rnd(-5, 100) + '%';
      fx.appendChild(p);
      gsap.fromTo(p,
        { y: -40, x: 0, rotation: rnd(0, 360), opacity: 0 },
        { y: window.innerHeight + 60, x: rnd(-140, 140), rotation: '+=' + rnd(300, 720),
          opacity: 1, duration: rnd(3.5, 6.5), delay: rnd(0, 2.2), ease: 'power1.in',
          onComplete: () => p.remove() });
    }
  }

  /* ── Explosión de pétalos desde un punto (al tocar el corazón) ── */
  function petalBurst(x, y, n) {
    for (let k = 0; k < n; k++) {
      const p = document.createElement('div');
      p.className = 'storm-petal';
      const s = rnd(8, 18);
      p.style.width = s + 'px';
      p.style.height = (s * .72) + 'px';
      p.style.background = PETAL_COLORS[k % PETAL_COLORS.length];
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      fx.appendChild(p);
      const ang = rnd(0, Math.PI * 2), dist = rnd(120, Math.min(window.innerWidth, 700) * .6);
      gsap.fromTo(p,
        { x: 0, y: 0, scale: 0, opacity: 1, rotation: rnd(0, 360) },
        { x: Math.cos(ang) * dist, y: Math.sin(ang) * dist, scale: 1, rotation: '+=' + rnd(180, 540),
          duration: rnd(.8, 1.3), ease: 'power3.out',
          onComplete: () => gsap.to(p, { y: '+=' + rnd(160, 320), opacity: 0, duration: rnd(1.4, 2.2),
            ease: 'power1.in', onComplete: () => p.remove() }) });
    }
  }

  /* ══ GRAN FINAL — lo llama carta.js al entrar a la última página ══ */
  window.finaleReveal = function (el, tl) {
    const frame = el.querySelector('.photo-frame');
    const divs  = [...el.querySelectorAll('.final-div')];
    const frase = el.querySelector('.final-frase');
    const sub   = el.querySelector('.final-sub');
    const inks  = [...el.querySelectorAll('.final-sub .ink')];
    const btn   = el.querySelector('.heart-btn');
    const rings = [...el.querySelectorAll('.fr-c,.fr-m,.fr-i')];
    const heart = el.querySelector('.final-heart');
    const hint  = el.querySelector('.final-hint');
    const again = el.querySelector('.reread');
    const all = [frame, ...divs, frase, sub, btn, ...rings, heart, hint, again].filter(Boolean);

    gsap.killTweensOf([...all, ...inks]);
    gsap.set(all, { clearProps: 'all' });
    gsap.set(all, { opacity: 0 });
    gsap.set(sub, { opacity: 1 });
    gsap.set(inks, { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(3px)' });
    if (frame) gsap.set(frame, { y: 30, scale: .9, rotation: -2 });
    gsap.set(divs, { scaleX: 0 });
    gsap.set(frase, { y: 18, filter: 'blur(6px)' });
    gsap.set(btn, { scale: .4 });
    gsap.set(rings, { scale: 0 });
    gsap.set(heart, { scale: 0 });

    launchLanterns(LITE ? 14 : 34);
    petalStorm(LITE ? 28 : 70);

    if (frame && !frame.classList.contains('no-img')) {
      tl.to(frame, { opacity: 1, y: 0, scale: 1, rotation: -1.5, duration: 1.2, ease: 'power3.out' }, .3);
    }
    tl.to(divs[0], { opacity: 1, scaleX: 1, duration: .7, ease: 'power3.out' }, '-=.5')
      .to(frase, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power3.out' }, '-=.4')
      // "siempre" escrito letra por letra
      .to(inks, { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)',
                  duration: .38, stagger: .17, ease: 'power1.inOut' }, '+=.2')
      .to(sub, { textShadow: '0 0 24px rgba(221,185,106,.55)', duration: .8 }, '-=.1')
      .to(btn, { opacity: 1, scale: 1, duration: .6, ease: 'back.out(1.6)' }, '-=.2')
      .to(rings, { opacity: 1, scale: 1, stagger: .12, duration: .6, ease: 'back.out(1.8)' }, '-=.45')
      .to(heart, { opacity: 1, scale: 1, duration: .6, ease: 'elastic.out(1.2,.6)' }, '-=.3')
      .to(hint, { opacity: 1, duration: .8 }, '+=.3')
      .add(() => gsap.to(heart, { scale: 1.18, duration: .7, repeat: -1, yoyo: true, ease: 'sine.inOut' }));
  };

  /* ── Corazón interactivo ── */
  let taps = 0;
  const heartBtn = document.querySelector('#s7 .heart-btn');
  if (heartBtn) heartBtn.addEventListener('click', () => {
    taps++;
    const r = heartBtn.getBoundingClientRect();
    petalBurst(r.left + r.width / 2, r.top + r.height / 2, LITE ? 30 : 80);
    launchLanterns(8, (r.left + r.width / 2) / window.innerWidth * 100);
    const heart = heartBtn.querySelector('.final-heart');
    gsap.fromTo(heartBtn, { scale: .85 }, { scale: 1, duration: .8, ease: 'elastic.out(1.3,.4)' });
    gsap.fromTo(heartBtn.querySelectorAll('.fr-c,.fr-m'), { scale: 1 },
      { scale: 1.5, opacity: 0, duration: .9, ease: 'power2.out',
        onComplete() { gsap.set(this.targets(), { scale: 1, opacity: 1 }); } });
    const hint = document.querySelector('#s7 .final-hint');
    const again = document.querySelector('#s7 .reread');
    if (taps === 1) {
      if (hint) gsap.to(hint, { opacity: 0, duration: .4, onComplete: () => {
        hint.textContent = 'te quiero';
        gsap.to(hint, { opacity: 1, duration: .8 });
      }});
      if (again) gsap.to(again, { opacity: 1, duration: .8, delay: 1.2 });
    }
  });

  /* ── Volver a leer ── */
  const again = document.querySelector('#s7 .reread');
  if (again) again.addEventListener('click', () => {
    taps = 0;
    const hint = document.querySelector('#s7 .final-hint');
    if (hint) hint.textContent = 'toca el corazón';
    if (typeof go === 'function') go(0);
  });

  /* ══ MÚSICA ══ */
  const audio = document.getElementById('bgm');
  const mBtn  = document.getElementById('music-btn');
  if (audio && mBtn) {
    let muted = false;
    try { muted = sessionStorage.getItem('diane-muted') === '1'; } catch (e) {}
    try {
      const t = parseFloat(sessionStorage.getItem('diane-music-t') || '0');
      if (t > 0) audio.currentTime = t;
    } catch (e) {}
    audio.volume = 0;
    const setIcon = () => mBtn.classList.toggle('off', muted || audio.paused);
    const fadeIn = () => gsap.to(audio, { volume: .55, duration: 3, ease: 'power1.out' });
    const start = () => {
      if (muted || !audio.paused) return;
      audio.play().then(() => { fadeIn(); setIcon(); }).catch(() => {});
    };
    audio.addEventListener('error', () => { mBtn.style.display = 'none'; });
    start();                                   // intenta de inmediato
    ['pointerdown', 'keydown', 'touchstart'].forEach(ev =>
      document.addEventListener(ev, start, { once: false, passive: true }));
    mBtn.addEventListener('click', e => {
      e.stopPropagation();
      muted = !muted;
      try { sessionStorage.setItem('diane-muted', muted ? '1' : '0'); } catch (err) {}
      if (muted) gsap.to(audio, { volume: 0, duration: .6, onComplete: () => { audio.pause(); setIcon(); } });
      else { audio.play().then(() => { fadeIn(); setIcon(); }).catch(() => {}); }
      setIcon();
    });
    setIcon();
  }
})();
