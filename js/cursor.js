/**
 * cursor.js — Cursor mágico de flor de cerezo con estela
 * Mulan × Bridgerton — para Diane ♥
 */
(function initMagicCursor() {
  'use strict';

  /* No aplicar en dispositivos táctiles */
  if (window.matchMedia('(hover: none)').matches) return;

  /* ── CSS ─────────────────────────────────────── */
  const style = document.createElement('style');
  style.textContent = `
    html, html * { cursor: none !important; }

    #magic-cursor {
      position: fixed;
      top: 0; left: 0;
      width: 22px; height: 22px;
      pointer-events: none;
      z-index: 99999;
      transform: translate(-200px, -200px);
      filter:
        drop-shadow(0 0 4px rgba(249,168,212,.9))
        drop-shadow(0 0 2px rgba(168,85,247,.65));
      will-change: transform, filter;
      transition: filter .22s ease;
    }
    #magic-cursor.hover {
      filter:
        drop-shadow(0 0 8px rgba(249,168,212,1))
        drop-shadow(0 0 5px rgba(168,85,247,.95))
        drop-shadow(0 0 20px rgba(249,168,212,.55));
    }

    .mc-trail {
      position: fixed;
      top: 0; left: 0;
      border-radius: 50%;
      pointer-events: none;
      z-index: 99998;
      transform: translate(-200px, -200px);
      will-change: transform, opacity;
    }

    .mc-spark {
      position: fixed;
      pointer-events: none;
      z-index: 99997;
      font-size: 10px;
      line-height: 1;
      user-select: none;
      top: 0; left: 0;
    }
  `;
  document.head.appendChild(style);

  /* ── Cursor: flor de cerezo ──────────────────── */
  const cursor = document.createElement('div');
  cursor.id = 'magic-cursor';
  cursor.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22">
      <!-- 5 pétalos rotados 72° cada uno alrededor del centro (12,12) -->
      <ellipse cx="12" cy="7.2" rx="2.8" ry="4.8" fill="rgba(249,168,212,.93)" transform="rotate(0,12,12)"/>
      <ellipse cx="12" cy="7.2" rx="2.8" ry="4.8" fill="rgba(233,213,255,.88)" transform="rotate(72,12,12)"/>
      <ellipse cx="12" cy="7.2" rx="2.8" ry="4.8" fill="rgba(244,114,182,.86)" transform="rotate(144,12,12)"/>
      <ellipse cx="12" cy="7.2" rx="2.8" ry="4.8" fill="rgba(249,168,212,.9)"  transform="rotate(216,12,12)"/>
      <ellipse cx="12" cy="7.2" rx="2.8" ry="4.8" fill="rgba(233,213,255,.88)" transform="rotate(288,12,12)"/>
      <!-- centro amarillo -->
      <circle cx="12" cy="12" r="2.4" fill="rgba(253,230,88,.97)"/>
      <!-- estambres -->
      <circle cx="12"   cy="9.8"  r=".62" fill="rgba(240,172,0,.88)"/>
      <circle cx="13.7" cy="10.7" r=".56" fill="rgba(240,172,0,.82)"/>
      <circle cx="10.3" cy="10.7" r=".56" fill="rgba(240,172,0,.82)"/>
    </svg>
  `;
  document.body.appendChild(cursor);

  /* ── Estela ──────────────────────────────────── */
  const TRAIL = 9;
  const TRAIL_COLORS = [
    'rgba(249,168,212,A)', // rosa
    'rgba(216,180,254,A)', // lila
    'rgba(244,114,182,A)', // rosa fuerte
    'rgba(233,213,255,A)', // lavanda
    'rgba(253,164,175,A)', // rosa pastel
    'rgba(168,85,247,A)',  // violeta
    'rgba(249,168,212,A)',
    'rgba(216,180,254,A)',
    'rgba(244,114,182,A)',
  ];

  const trailEls = Array.from({ length: TRAIL }, (_, i) => {
    const d = document.createElement('div');
    d.className = 'mc-trail';
    const size = 7 - i * 0.4;
    d.style.width  = `${Math.max(size, 3)}px`;
    d.style.height = `${Math.max(size, 3)}px`;
    d.style.background = TRAIL_COLORS[i].replace('A', '0.75');
    d.style.boxShadow  = `0 0 ${3 + i}px ${TRAIL_COLORS[i].replace('A', '0.35')}`;
    document.body.appendChild(d);
    return d;
  });

  /* ── Estado del cursor ───────────────────────── */
  let mx = -200, my = -200;           // posición real del mouse
  let cx = -200, cy = -200;           // posición del cursor (lerpeada)
  const history = new Array(TRAIL + 1).fill({ x: -200, y: -200 });

  /* ── Eventos de mouse ────────────────────────── */
  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
  });

  /* Hover en elementos clicables */
  const CLICKABLE = 'a,button,[role="button"],.env-seal,.envelope-stage,.final-heart-big';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(CLICKABLE)) cursor.classList.add('hover');
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(CLICKABLE)) cursor.classList.remove('hover');
  });

  /* ── Destellos al clic ───────────────────────── */
  const SPARK_CHARS = ['✦', '✧', '⋆', '✦', '✧', '⋆'];
  const SPARK_COLORS = [
    '#fbbf24', '#f9a8d4', '#ddb96a', '#c4b5fd', '#fda4af', '#a78bfa',
  ];

  document.addEventListener('click', e => {
    SPARK_CHARS.forEach((char, i) => {
      const s = document.createElement('div');
      s.className  = 'mc-spark';
      s.textContent = char;
      s.style.color = SPARK_COLORS[i];
      s.style.textShadow = `0 0 5px ${SPARK_COLORS[i]}, 0 0 10px ${SPARK_COLORS[i]}88`;
      s.style.transform = `translate(${e.clientX - 5}px, ${e.clientY - 6}px)`;
      document.body.appendChild(s);

      const angle = (i / SPARK_CHARS.length) * Math.PI * 2 + (Math.random() - .5) * .7;
      const dist  = 24 + Math.random() * 24;

      if (typeof gsap !== 'undefined') {
        gsap.fromTo(s,
          { opacity: 1, scale: 1, x: 0, y: 0 },
          {
            x: Math.cos(angle) * dist,
            y: Math.sin(angle) * dist,
            opacity: 0,
            scale: .15,
            rotation: (Math.random() - .5) * 360,
            duration: .52 + Math.random() * .18,
            ease: 'power2.out',
            onComplete: () => s.remove(),
          }
        );
      } else {
        /* fallback sin GSAP */
        s.style.transition = 'all .55s ease-out';
        requestAnimationFrame(() => {
          s.style.transform = `translate(${e.clientX + Math.cos(angle)*dist - 5}px, ${e.clientY + Math.sin(angle)*dist - 6}px) scale(0.1)`;
          s.style.opacity = '0';
        });
        setTimeout(() => s.remove(), 600);
      }
    });
  });

  /* ── Loop de animación ───────────────────────── */
  const LERP = 0.20; // velocidad de seguimiento del cursor principal

  function tick() {
    /* Lerp del cursor hacia el mouse */
    cx += (mx - cx) * LERP;
    cy += (my - cy) * LERP;

    /* Posicionar la flor */
    cursor.style.transform = `translate(${cx - 11}px, ${cy - 11}px)`;

    /* Actualizar el historial (desplazar hacia adelante) */
    history.unshift({ x: cx, y: cy });
    history.length = TRAIL + 1; // mantener longitud fija

    /* Animar cada punto de estela */
    trailEls.forEach((el, i) => {
      const pos = history[i + 1] || history[0];
      const s   = 1 - (i / TRAIL) * 0.55;
      const a   = (1 - i / TRAIL) * 0.52;
      el.style.transform = `translate(${pos.x - parseFloat(el.style.width)/2}px, ${pos.y - parseFloat(el.style.height)/2}px) scale(${s.toFixed(3)})`;
      el.style.opacity   = a.toFixed(3);
    });

    requestAnimationFrame(tick);
  }
  tick();

})();