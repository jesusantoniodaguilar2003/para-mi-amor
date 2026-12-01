/**
 * envelope.js — Animación del sobre v4
 * Mulan × Bridgerton — para Diane ♥
 */
(function initEnvelope() {

  const eyebrow   = document.querySelector('.env-eyebrow');
  const stage     = document.querySelector('.envelope-stage');
  const flap      = document.querySelector('.env-svg-layer.flap');
  const seal      = document.querySelector('.env-seal');
  const address   = document.querySelector('.env-address');
  const hint      = document.querySelector('.env-hint');
  const peek      = document.querySelector('.letter-peek');
  const overlay   = document.getElementById('transition-overlay');
  const corners   = document.querySelectorAll('.env-corner');
  const sealInner = document.querySelector('.seal-inner');

  if (!stage) return;

  let opened = false;

  /* ═══════════════════════════════════════════
     TILT 3D — el sobre sigue el mouse
  ═══════════════════════════════════════════ */
  let tiltX = 0, tiltY = 0, tTiltX = 0, tTiltY = 0;

  window.addEventListener('mousemove', e => {
    if (opened) return;
    const rect = stage.getBoundingClientRect();
    tTiltX = ((e.clientY - rect.top  - rect.height / 2) / window.innerHeight) * -12;
    tTiltY = ((e.clientX - rect.left - rect.width  / 2) / window.innerWidth)  *  12;
  });

  (function tiltLoop() {
    if (!opened) {
      tiltX += (tTiltX - tiltX) * 0.055;
      tiltY += (tTiltY - tiltY) * 0.055;
      stage.style.transform =
        `translateY(0px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    }
    requestAnimationFrame(tiltLoop);
  })();

  /* ═══════════════════════════════════════════
     ENTRADA
  ═══════════════════════════════════════════ */
  stage.parentElement.style.perspective = '900px';

  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .to(eyebrow, { opacity: 1, y: 0, duration: 1,   delay: .4 })
    .to(stage,   { opacity: 1, y: 0, duration: 1.4, ease: 'back.out(1.5)' }, '-=.3')
    .to(corners, { opacity: 1, duration: .5, stagger: .12 }, '-=.7')
    .to(hint,    { opacity: 1, duration: .7 }, '-=.3')
    .add(startIdle);

  function startIdle() {
    gsap.to(seal,      { scale: 1.07, repeat: -1, yoyo: true, duration: 1.6, ease: 'sine.inOut' });
    gsap.to(sealInner, { rotation: 8,  repeat: -1, yoyo: true, duration: 5,   ease: 'sine.inOut' });
    gsap.to(corners,   { opacity: .65, repeat: -1, yoyo: true, duration: 2.8, stagger: .6, ease: 'sine.inOut' });
    gsap.to(hint,      { opacity: .28, repeat: -1, yoyo: true, duration: 1.9, ease: 'sine.inOut' });
  }

  /* ═══════════════════════════════════════════
     BURST DE PÉTALOS (al romper el sello)
  ═══════════════════════════════════════════ */
  const PETAL_COLORS = [
    'rgba(253,164,175,.92)', 'rgba(249,168,212,.88)',
    'rgba(244,114,182,.85)', 'rgba(233,213,255,.8)',
    'rgba(254,215,235,.88)', 'rgba(216,180,254,.82)',
    'rgba(255,255,255,.7)',
  ];

  function petalBurst() {
    const { left, top, width, height } = seal.getBoundingClientRect();
    const cx = left + width / 2, cy = top + height / 2;

    /* Flash rosado */
    const flash = document.createElement('div');
    flash.style.cssText = `position:fixed;inset:0;z-index:160;pointer-events:none;
      background:radial-gradient(circle at ${cx}px ${cy}px,rgba(255,210,230,.5) 0%,transparent 52%);`;
    document.body.appendChild(flash);
    gsap.to(flash, { opacity: 0, duration: .5, onComplete: () => flash.remove() });

    for (let i = 0; i < 24; i++) {
      const el  = document.createElement('div');
      const w   = 5 + Math.random() * 12;
      const h   = w * (1.2 + Math.random() * .7);
      const col = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
      const r   = () => (36 + Math.random() * 28).toFixed(0);
      el.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;
        width:${w}px;height:${h}px;pointer-events:none;z-index:155;
        border-radius:${r()}% ${r()}% ${r()}% ${r()}%/${r()}% ${r()}% ${r()}% ${r()}%;
        background:${col};box-shadow:0 0 ${4+Math.random()*5}px rgba(255,170,210,.5);`;
      document.body.appendChild(el);
      const angle = (i / 24) * Math.PI * 2 + (Math.random() - .5) * .65;
      const dist  = 65 + Math.random() * 145;
      gsap.to(el, {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist + dist * .32,
        rotation: (Math.random() - .5) * 900,
        opacity: 0, scale: .1,
        duration: .65 + Math.random() * .6,
        ease: 'power2.out',
        delay: Math.random() * .09,
        onComplete: () => el.remove(),
      });
    }
  }

  function goldSparkles() {
    const { left, top, width, height } = seal.getBoundingClientRect();
    const cx = left + width / 2, cy = top + height / 2;
    for (let i = 0; i < 20; i++) {
      const el   = document.createElement('div');
      const size = 2 + Math.random() * 5;
      const ring = Math.random() < .3;
      el.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;
        width:${size}px;height:${size}px;border-radius:50%;pointer-events:none;z-index:156;
        background:${ring ? 'transparent' : `rgba(${Math.random()>.5?'210,168,112':'255,220,160'},.95)`};
        border:${ring ? '1px solid rgba(210,168,112,.8)' : 'none'};
        box-shadow:0 0 4px rgba(255,200,100,.6);`;
      document.body.appendChild(el);
      const angle = Math.random() * Math.PI * 2;
      const dist  = 35 + Math.random() * 95;
      gsap.to(el, {
        x: Math.cos(angle) * dist, y: Math.sin(angle) * dist,
        scale: ring ? 2 + Math.random() * 3 : 1,
        opacity: 0,
        duration: .5 + Math.random() * .5,
        ease: 'power1.out',
        delay: Math.random() * .07,
        onComplete: () => el.remove(),
      });
    }
  }

  /* ═══════════════════════════════════════════
     TRANSICIÓN — OLEADA DE PÉTALOS
     Timing garantizado con gsap.delayedCall
     El overlay queda oscuro para empalmar con carta.html
  ═══════════════════════════════════════════ */
  function petalTransition(onDone) {
    const W = window.innerWidth, H = window.innerHeight;

    /* Wrapper de pétalos */
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:192;pointer-events:none;overflow:hidden;';
    document.body.appendChild(wrap);

    const WAVE      = 48;
    const SWEEP_DUR = 1.55;   /* duración de cada pétalo */
    const STAGGER   = 0.038;  /* pausa entre pétalos */
    const TOTAL     = WAVE * STAGGER + SWEEP_DUR; /* ~3.37s total */

    const COLORS = [
      'rgba(253,164,175,.9)', 'rgba(249,168,212,.85)',
      'rgba(244,114,182,.82)','rgba(233,213,255,.78)',
      'rgba(254,215,235,.86)','rgba(216,180,254,.8)',
      'rgba(255,255,255,.65)','rgba(251,207,232,.84)',
    ];

    for (let i = 0; i < WAVE; i++) {
      const el  = document.createElement('div');
      const w   = 9 + Math.random() * 20;
      const h   = w * (1.15 + Math.random() * .85);
      const r   = () => (34 + Math.random() * 30).toFixed(0);
      const col = COLORS[Math.floor(Math.random() * COLORS.length)];

      /* Entran desde el lateral izquierdo con variación vertical */
      const startY = -h + Math.random() * H * 1.25;

      el.style.cssText = `
        position:absolute;
        left:-${w + 10}px; top:${startY}px;
        width:${w}px; height:${h}px;
        border-radius:${r()}% ${r()}% ${r()}% ${r()}%/${r()}% ${r()}% ${r()}% ${r()}%;
        background:${col};
        box-shadow:0 0 ${4+Math.random()*7}px rgba(255,170,220,.45);
        opacity:0;
      `;
      wrap.appendChild(el);

      /* Trayectoria diagonal de izquierda a derecha */
      const travelX = W + w + 80;
      const travelY = (Math.random() - .4) * H * .45;

      gsap.fromTo(el,
        { x: 0, y: 0, rotation: Math.random() * 360, opacity: 0 },
        {
          x: travelX,
          y: travelY,
          rotation: `+=${(Math.random() - .5) * 540}`,
          opacity: 1,
          duration: SWEEP_DUR,
          delay: i * STAGGER,
          ease: 'power1.inOut',
        }
      );
    }

    /* ── Fade final garantizado con delayedCall ──
       Espera a que la oleada esté en su apogeo (60% del total),
       luego funde a #080613 (el fondo de carta.html) para que la
       transición sea imperceptible al llegar. */
    const FADE_AT = TOTAL * 0.62;

    gsap.delayedCall(FADE_AT, () => {
      /* El overlay ya tiene background:#080613 en CSS,
         solo necesitamos subirlo a opacity:1 */
      gsap.to(overlay, {
        opacity: 1,
        duration: .7,
        ease: 'power2.inOut',
        onComplete: () => {
          wrap.remove();
          onDone();
        },
      });
    });
  }

  /* ═══════════════════════════════════════════
     SECUENCIA DE APERTURA
  ═══════════════════════════════════════════ */
  function openEnvelope() {
    if (opened) return;
    opened = true;

    gsap.killTweensOf([stage, seal, sealInner, corners, hint]);
    hint.style.visibility = 'hidden';
    stage.style.cursor    = 'default';

    /* Congelar tilt */
    tTiltX = 0; tTiltY = 0;

    /* Efectos inmediatos */
    petalBurst();
    goldSparkles();

    const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } });

    tl
      /* 1. Sello vibra (como si resistiera) */
      .to(seal, {
        x: 3, duration: .055, repeat: 6, yoyo: true, ease: 'none',
      })

      /* 2. Sello explota hacia arriba */
      .to(seal, {
        scale: 1.6, opacity: 0, rotation: 30, y: -22,
        duration: .35, ease: 'back.in(2.8)',
      })

      /* 3. Sobre sube con leve inclinación */
      .to(stage, {
        y: -30, rotateX: 5,
        duration: .5, ease: 'power2.out',
      }, '<.05')

      /* 4. Solapa se abre en 3D */
      .to(flap, {
        rotateX: -194,
        duration: 1.05,
        ease: 'power2.inOut',
        transformOrigin: 'center top',
      }, '-=.2')

      /* 5. Dirección desaparece */
      .to(address, {
        opacity: 0, y: 8, duration: .25,
      }, '-=.88')

      /* 6. Carta asoma */
      .to(peek, {
        opacity: 1, y: 0,
        duration: .6, ease: 'power2.out',
      }, '-=.15')

      /* 7. Carta se extrae hacia arriba */
      .to(peek, {
        y: -75, scale: 1.05,
        duration: .72, ease: 'power1.in',
      }, '+=.12')

      /* 8. El sobre se encoge y desaparece */
      .to(stage, {
        scale: .68, opacity: 0, rotateX: -10,
        duration: .55, ease: 'power2.in',
      }, '-=.4')

      /* 9. Esquinas salen girando */
      .to(corners, {
        opacity: 0, scale: .55, rotation: 18,
        duration: .32, stagger: .04,
      }, '-=.5')

      /* 10. Dispara la oleada de pétalos + navega */
      .add(() => {
        petalTransition(() => {
          window.location.href = 'carta.html';
        });
      });
  }

  /* ═══════════════════════════════════════════
     HOVER E INTERACCIÓN
  ═══════════════════════════════════════════ */
  stage.addEventListener('click', openEnvelope);
  stage.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(); }
  });

  stage.addEventListener('mouseenter', () => {
    if (opened) return;
    stage.style.filter =
      'drop-shadow(0 0 55px rgba(168,85,247,.55)) drop-shadow(0 10px 40px rgba(0,0,0,.55))';
  });
  stage.addEventListener('mouseleave', () => {
    if (opened) return;
    stage.style.filter =
      'drop-shadow(0 0 28px rgba(168,85,247,.22)) drop-shadow(0 8px 32px rgba(0,0,0,.5))';
    tTiltX = 0; tTiltY = 0;
  });

  seal.addEventListener('mouseenter', () => {
    if (opened) return;
    gsap.to(seal, { scale: 1.18, duration: .2, ease: 'power2.out', overwrite: 'auto' });
  });
  seal.addEventListener('mouseleave', () => {
    if (opened) return;
    gsap.to(seal, { scale: 1.07, duration: .3, ease: 'back.out(2)', overwrite: 'auto' });
  });

})();