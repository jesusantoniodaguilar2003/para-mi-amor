/**
 * petals.js — Pétalos de cerezo flotantes
 * Inspirado en Mulan ♥ — para Diane
 */
(function initPetals() {
  const container = document.getElementById('petals-container');
  if (!container) return;

  /* Paleta de colores: rosas, fucsias y toques de violeta */
  const COLORS = [
    [253, 164, 175], // pink-300
    [251, 113, 133], // rose-400
    [249, 168, 212], // pink-200
    [244, 114, 182], // pink-400
    [233, 213, 255], // violet-200 (toque morado de Diane)
    [254, 215, 235], // blush claro
    [255, 240, 248], // casi blanco rosado
    [252, 196, 220], // rosa medio
  ];

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  /**
   * Crea un pétalo DOM y lo anima con CSS.
   * @param {boolean} preStart  — true = empieza a mitad de caída (para la carga inicial)
   */
  function createPetal(preStart) {
    const el = document.createElement('div');
    el.className = 'petal';

    const col   = COLORS[Math.floor(Math.random() * COLORS.length)];
    const alpha = rand(0.45, 0.82).toFixed(2);
    const w     = rand(5.5, 15);
    const h     = w * rand(1.15, 1.75);
    const dur   = rand(8, 20);       // segundos de caída
    const left  = rand(-4, 104);     // puede salir un poco de los bordes
    const sway  = (rand(-95, 95)).toFixed(1) + 'px';
    const spin  = (rand(180, 540)).toFixed(1) + 'deg';
    const initRot = rand(0, 360);
    const delay   = preStart ? -rand(0, dur * 0.92) : 0;

    /* Forma orgánica del pétalo (border-radius asimétrico) */
    const r = () => rand(38, 65).toFixed(1);
    const borderRadius = `${r()}% ${r()}% ${r()}% ${r()}% / ${r()}% ${r()}% ${r()}% ${r()}%`;

    el.style.cssText = `
      left: ${left}%;
      top: -${(h + 8).toFixed(0)}px;
      width: ${w.toFixed(1)}px;
      height: ${h.toFixed(1)}px;
      background: rgba(${col[0]},${col[1]},${col[2]},${alpha});
      --sway: ${sway};
      --spin: ${spin};
      --petal-opacity: ${alpha};
      animation-duration: ${dur.toFixed(2)}s;
      animation-delay: ${delay.toFixed(2)}s;
      transform: rotate(${initRot.toFixed(1)}deg);
      border-radius: ${borderRadius};
    `;

    container.appendChild(el);

    /*
     * animationend se dispara al terminar (incluso con delay negativo).
     * Cuando termina, eliminamos y creamos otro sin pre-start.
     */
    el.addEventListener('animationend', function handler() {
      el.removeEventListener('animationend', handler);
      el.remove();
      createPetal(false);
    });
  }

  /* ── Lote inicial: 32 pétalos ya cayendo al cargar la página ── */
  const INITIAL_COUNT = document.documentElement.classList.contains('lite-fx') ? 12 : 32;
  for (let i = 0; i < INITIAL_COUNT; i++) {
    createPetal(true);
  }

})();