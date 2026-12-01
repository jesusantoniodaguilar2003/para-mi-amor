/**
 * sky.js — Cielo reactivo + luciérnagas + aurora
 * Para Diane ♥
 */
(function initSky() {
  const canvas = document.getElementById('sky-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  /* ── Mouse ── */
  let mx = 0.5, my = 0.5, tmx = 0.5, tmy = 0.5;
  let hue = 270;

  window.addEventListener('mousemove', e => {
    tmx = e.clientX / window.innerWidth;
    tmy = e.clientY / window.innerHeight;
  });
  window.addEventListener('touchmove', e => {
    const t = e.touches[0];
    tmx = t.clientX / window.innerWidth;
    tmy = t.clientY / window.innerHeight;
  }, { passive: true });

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);
  canvas.style.cssText = 'position:fixed;inset:0;z-index:0;pointer-events:none;';

  /* ── Estrellas ── */
  const STAR_COUNT = document.documentElement.classList.contains('lite-fx') ? 110 : 260;
  const stars = Array.from({ length: STAR_COUNT }, () => ({
    x: Math.random(), y: Math.random(),
    r: Math.random() * 1.6 + 0.3,
    a: 0.3 + Math.random() * 0.7,
    phase: Math.random() * Math.PI * 2,
    speed: 0.3 + Math.random() * 0.8,
    purple: Math.random() < 0.3,
  }));

  /* ── Luciérnagas / Orbs flotantes ── */
  const FIREFLY_COUNT = document.documentElement.classList.contains('lite-fx') ? 12 : 28;
  const fireflies = Array.from({ length: FIREFLY_COUNT }, () => ({
    x: Math.random(),
    y: 0.2 + Math.random() * 0.75,
    vx: (Math.random() - 0.5) * 0.00035,
    vy: (Math.random() - 0.5) * 0.00022,
    r: 1.2 + Math.random() * 2.8,
    phase: Math.random() * Math.PI * 2,
    speed: 0.4 + Math.random() * 0.9,
    hueShift: (Math.random() - 0.5) * 60,  // variación de color
    type: Math.random() < 0.5 ? 'orb' : 'firefly',
  }));

  /* ── Partículas de polvo mágico cerca del cursor ── */
  const DUST_COUNT = document.documentElement.classList.contains('lite-fx') ? 6 : 18;
  const dust = Array.from({ length: DUST_COUNT }, () => ({
    ox: (Math.random() - 0.5) * 0.25,   // offset desde el mouse
    oy: (Math.random() - 0.5) * 0.25,
    phase: Math.random() * Math.PI * 2,
    speed: 0.5 + Math.random() * 1.2,
    r: 0.8 + Math.random() * 2,
    a: 0.15 + Math.random() * 0.4,
  }));

  /* ── Nebulosas fijas ── */
  const NEBULAS = [
    { cx: 0.12, cy: 0.18, r: 0.38, h: 270, s: 80, l: 9  },
    { cx: 0.78, cy: 0.62, r: 0.42, h: 305, s: 70, l: 8  },
    { cx: 0.48, cy: 0.88, r: 0.32, h: 245, s: 65, l: 7  },
  ];

  /* ── Estrellas fugaces ── */
  const shooters = [];
  function spawnShooter() {
    if (shooters.length >= 2) return;
    shooters.push({
      x: Math.random() * 0.7,
      y: Math.random() * 0.45,
      len: 0.06 + Math.random() * 0.09,
      vx: 0.003 + Math.random() * 0.005,
      vy: 0.002 + Math.random() * 0.003,
      a: 0,
    });
  }
  setInterval(spawnShooter, 3500 + Math.random() * 5000);

  /* ── Aurora — banda de luz que ondula ── */
  let auroraT = 0;

  let t = 0;

  function draw() {
    const W = canvas.width, H = canvas.height;
    t += 0.01;
    auroraT += 0.006;

    /* Suavizar mouse */
    mx += (tmx - mx) * 0.042;
    my += (tmy - my) * 0.042;
    hue += ((265 + mx * 55) - hue) * 0.03;
    const brightness = 8 + my * 7;

    /* ── 1. Fondo base ── */
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0,   `hsl(${hue - 15},85%,${brightness - 2}%)`);
    bg.addColorStop(0.5, `hsl(${hue},     80%,${brightness}%)`);
    bg.addColorStop(1,   `hsl(${hue + 20},75%,${brightness - 1}%)`);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    /* ── 2. Aurora ondulante (banda diagonal) ── */
    const auroraY = H * (0.25 + Math.sin(auroraT * 0.7) * 0.08);
    const auroraH = H * (0.18 + Math.sin(auroraT) * 0.04);
    for (let ax = 0; ax < W; ax += 2) {
      const wave = Math.sin(ax / W * Math.PI * 3 + auroraT * 1.2) * auroraH * 0.4;
      const ay   = auroraY + wave;
      const aAlpha = 0.04 + 0.03 * Math.sin(ax / W * Math.PI + auroraT);
      const aGrad = ctx.createLinearGradient(ax, ay - auroraH, ax, ay + auroraH);
      aGrad.addColorStop(0,   'rgba(0,0,0,0)');
      aGrad.addColorStop(0.4, `hsla(${hue + 30},90%,40%,${aAlpha * 1.8})`);
      aGrad.addColorStop(0.6, `hsla(${hue + 50},85%,50%,${aAlpha})`);
      aGrad.addColorStop(1,   'rgba(0,0,0,0)');
      ctx.fillStyle = aGrad;
      ctx.fillRect(ax, ay - auroraH, 2, auroraH * 2);
    }

    /* ── 3. Nebulosas ── */
    NEBULAS.forEach(n => {
      const pulse = 1 + Math.sin(t * 0.35 + n.h * 0.01) * 0.07;
      const rr    = n.r * Math.min(W, H) * pulse;
      const grd   = ctx.createRadialGradient(n.cx*W, n.cy*H, 0, n.cx*W, n.cy*H, rr);
      grd.addColorStop(0, `hsla(${n.h},${n.s}%,${n.l+4}%,0.55)`);
      grd.addColorStop(1, `hsla(${n.h},${n.s}%,${n.l}%,0)`);
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, H);
    });

    /* ── 4. Nebulosa reactiva al cursor ── */
    const lx = mx * W, ly = my * H;
    const lSize = Math.min(W, H) * (0.4 + Math.sin(t * 0.28) * 0.04);
    const aura = ctx.createRadialGradient(lx, ly, 0, lx, ly, lSize * 1.7);
    aura.addColorStop(0,   `hsla(${hue+30},90%,22%,0.2)`);
    aura.addColorStop(0.5, `hsla(${hue},  80%,18%,0.09)`);
    aura.addColorStop(1,   'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, W, H);

    const core = ctx.createRadialGradient(lx, ly, 0, lx, ly, lSize * 0.5);
    core.addColorStop(0,   `hsla(${hue+mx*40-20},95%,32%,0.3)`);
    core.addColorStop(0.5, `hsla(${hue+mx*40-20},85%,22%,0.12)`);
    core.addColorStop(1,   'rgba(0,0,0,0)');
    ctx.fillStyle = core;
    ctx.fillRect(0, 0, W, H);

    /* ── 5. Estrellas ── */
    stars.forEach(s => {
      const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      const px = (s.x + (mx - 0.5) * 0.02) * W;
      const py = (s.y + (my - 0.5) * 0.013) * H;
      const alpha = s.a * twinkle;
      const sHue  = s.purple ? hue + 20 : 0;
      const sSat  = s.purple ? 80 : 0;
      const sLit  = s.purple ? 80 : 95;
      if (s.r > 1.1) {
        const halo = ctx.createRadialGradient(px, py, 0, px, py, s.r * 4.5);
        halo.addColorStop(0, `hsla(${sHue},${sSat}%,${sLit}%,${alpha * 0.35})`);
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = halo;
        ctx.beginPath(); ctx.arc(px, py, s.r * 4.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = `hsla(${sHue},${sSat}%,${sLit}%,${alpha})`;
      ctx.beginPath(); ctx.arc(px, py, s.r, 0, Math.PI * 2); ctx.fill();
    });

    /* ── 6. Luciérnagas / Orbs ── */
    fireflies.forEach(f => {
      /* Movimiento serpenteante */
      f.x += f.vx + Math.sin(t * f.speed + f.phase) * 0.00025;
      f.y += f.vy + Math.cos(t * f.speed * 0.7 + f.phase) * 0.00018;
      /* Rebote suave en los bordes */
      if (f.x < 0.02 || f.x > 0.98) f.vx *= -1;
      if (f.y < 0.05 || f.y > 0.95) f.vy *= -1;
      f.x = Math.max(0.01, Math.min(0.99, f.x));
      f.y = Math.max(0.04, Math.min(0.96, f.y));

      const px = f.x * W, py = f.y * H;
      const pulse = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * f.speed * 1.3 + f.phase));
      const fHue  = hue + f.hueShift;

      if (f.type === 'orb') {
        /* Orb: esfera difusa grande */
        const rr = f.r * (3.5 + pulse * 2);
        const grd = ctx.createRadialGradient(px, py, 0, px, py, rr);
        grd.addColorStop(0,   `hsla(${fHue},90%,75%,${0.22 * pulse})`);
        grd.addColorStop(0.4, `hsla(${fHue},80%,60%,${0.1 * pulse})`);
        grd.addColorStop(1,   'rgba(0,0,0,0)');
        ctx.fillStyle = grd;
        ctx.beginPath(); ctx.arc(px, py, rr, 0, Math.PI * 2); ctx.fill();
        /* núcleo */
        ctx.fillStyle = `hsla(${fHue},95%,88%,${0.55 * pulse})`;
        ctx.beginPath(); ctx.arc(px, py, f.r * 0.7, 0, Math.PI * 2); ctx.fill();
      } else {
        /* Firefly: punto brillante con cola */
        const rr = f.r * (1.8 + pulse);
        const grd = ctx.createRadialGradient(px, py, 0, px, py, rr * 3);
        grd.addColorStop(0,   `hsla(${fHue + 15},95%,85%,${0.6 * pulse})`);
        grd.addColorStop(0.5, `hsla(${fHue},85%,65%,${0.25 * pulse})`);
        grd.addColorStop(1,   'rgba(0,0,0,0)');
        ctx.fillStyle = grd;
        ctx.beginPath(); ctx.arc(px, py, rr * 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `hsla(0,0%,100%,${0.8 * pulse})`;
        ctx.beginPath(); ctx.arc(px, py, f.r * 0.5, 0, Math.PI * 2); ctx.fill();
      }
    });

    /* ── 7. Polvo mágico cerca del cursor ── */
    dust.forEach(d => {
      const wobble = Math.sin(t * d.speed + d.phase);
      const px = (mx + d.ox * (0.7 + 0.3 * wobble)) * W;
      const py = (my + d.oy * (0.7 + 0.3 * Math.cos(t * d.speed + d.phase))) * H;
      const alpha = d.a * (0.5 + 0.5 * Math.abs(wobble));
      const grd   = ctx.createRadialGradient(px, py, 0, px, py, d.r * 5);
      grd.addColorStop(0,   `hsla(${hue + 20},95%,80%,${alpha})`);
      grd.addColorStop(1,   'rgba(0,0,0,0)');
      ctx.fillStyle = grd;
      ctx.beginPath(); ctx.arc(px, py, d.r * 5, 0, Math.PI * 2); ctx.fill();
    });

    /* ── 8. Estrellas fugaces ── */
    for (let i = shooters.length - 1; i >= 0; i--) {
      const s = shooters[i];
      s.x += s.vx; s.y += s.vy;
      s.a = Math.min(1, s.a + 0.07);
      if (s.x > 1.1 || s.y > 1.1) { shooters.splice(i, 1); continue; }
      const sx = s.x * W, sy = s.y * H;
      const ex = (s.x - s.len) * W, ey = (s.y - s.len * (s.vy / s.vx)) * H;
      const gr = ctx.createLinearGradient(sx, sy, ex, ey);
      gr.addColorStop(0, `rgba(255,255,255,${s.a * 0.95})`);
      gr.addColorStop(0.3, `hsla(${hue + 20},90%,85%,${s.a * 0.5})`);
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.strokeStyle = gr;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
    }

    /* ── 9. Viñeta ── */
    const vig = ctx.createRadialGradient(W/2, H/2, H*0.28, W/2, H/2, H*0.85);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, `hsla(${hue-10},60%,2%,0.75)`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    requestAnimationFrame(draw);
  }

  /* SKY_LITE: en celular dibuja a ~30fps */
  if (document.documentElement.classList.contains('lite-fx')) { const d0 = draw; let skip = false;
    draw = function () { skip = !skip; if (skip) { requestAnimationFrame(draw); return; } d0(); }; }
  draw();
})();