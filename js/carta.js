/* ══════════════════════════════════════════════════════════
   CARTA.JS  — Diane
   Navegación fullscreen con transiciones cinematográficas
══════════════════════════════════════════════════════════ */

const TOTAL = 8;
const DARK = [true, true, false, true, false, true, false, true];

const FLASH_COLORS = [
  'rgba(109,40,217,.45)',
  'rgba(88,28,135,.55)',
  'rgba(249,168,212,.35)',
  'rgba(67,20,200,.5)',
  'rgba(253,186,116,.25)',
  'rgba(120,53,15,.4)',
  'rgba(244,114,182,.2)',
  'rgba(109,40,217,.6)',
];

let cur = 0;
let busy = false;

const secs   = [...document.querySelectorAll('.fs')];
const dots   = [...document.querySelectorAll('.dot')];
const btnP   = document.getElementById('bp');
const btnN   = document.getElementById('bn');
const counter= document.getElementById('ncounter');
const flash  = document.getElementById('flash');

window.addEventListener('DOMContentLoaded', () => {
  if (typeof initSky === 'function') initSky();
  if (typeof initPetals === 'function') initPetals();

  secs.forEach((_, i) => buildDeco(i));

  const overlay = document.getElementById('transition-overlay');
  gsap.to(overlay, { opacity: 0, duration: 1.4, delay: .3, ease: 'power2.out',
    onComplete: () => { overlay.style.display = 'none'; } });

  show(0);
  revealContent(0);
  updateUI(0);

  btnP.addEventListener('click', () => go(cur - 1));
  btnN.addEventListener('click', () => go(cur + 1));
  dots.forEach(d => d.addEventListener('click', () => go(+d.dataset.i)));

  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') go(cur + 1);
    if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   go(cur - 1);
  });

  let tx0 = 0, ty0 = 0;
  document.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY; }, { passive: true });
  document.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - tx0;
    const dy = e.changedTouches[0].clientY - ty0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });
});

function go(next) {
  if (busy || next < 0 || next >= TOTAL || next === cur) return;
  busy = true;
  const prev = cur;
  const dir  = next > prev ? 1 : -1;
  doFlash(FLASH_COLORS[next]);
  transOut(prev, dir, () => {
    hide(prev);
    cur = next;
    hideContent(next);       // el texto arranca invisible, sin parpadeo
    show(next);
    revealContent(next);     // se desvanece mientras entra la página
    transIn(next, dir, () => { busy = false; });
    updateUI(next);
  });
}

function show(i) {
  secs[i].classList.add('active');
  updateSky(i);
}
function hide(i) {
  secs[i].classList.remove('active');
}

function doFlash(color) {
  flash.style.background = color;
  gsap.fromTo(flash,
    { opacity: 0 },
    { opacity: 1, duration: .18, ease: 'power2.in',
      onComplete: () => gsap.to(flash, { opacity: 0, duration: .55, ease: 'power2.out' }) }
  );
}

function updateUI(i) {
  dots.forEach((d, k) => d.classList.toggle('on', k === i));
  btnP.disabled = i === 0;
  btnN.disabled = i === TOTAL - 1;
  const nc = counter.querySelector('.nc');
  if (nc) {
    gsap.to(nc, { opacity: 0, y: -10, duration: .15, ease: 'power2.in',
      onComplete: () => {
        nc.textContent = String(i + 1).padStart(2, '0');
        gsap.to(nc, { opacity: 1, y: 0, duration: .2, ease: 'power2.out' });
      }
    });
  }
  document.body.classList.toggle('lite-mode', !DARK[i]);
}

function updateSky(i) {
  if (typeof setSkyOpacity === 'function') setSkyOpacity(DARK[i] ? 1 : 0);
}

function hideContent(i) {
  const el = secs[i];
  if (!el) return;
  const targets = el.querySelectorAll(
    '.label,.title,.para,.quote,.orn,.firma-pre,.firma-name,.firma-sub,' +
    '.hero-eye,.hero-pre,.hero-name,.hero-tag,.hero-D,' +
    '.fr-c,.fr-m,.fr-i,.final-heart,.final-div,.final-frase,.final-sub'
  );
  gsap.killTweensOf(targets);
  gsap.set(targets, { opacity: 0 });
}

function resetContent(i) {
  const el = secs[i];
  if (!el) return;
  const targets = el.querySelectorAll(
    '.label,.label-line,.title,.para,.quote,.orn,.firma,.firma-pre,.firma-name,.firma-sub,' +
    '.hero-eye,.hero-pre,.hero-name,.hero-tag,.hero-D,' +
    '.final-ring,.fr-c,.fr-m,.fr-i,.final-heart,.final-div,.final-frase,.final-sub'
  );
  gsap.killTweensOf(targets);
  gsap.set(targets, { clearProps: 'all' });
  const line = el.querySelector('.label-line');
  if (line) gsap.set(line, { scaleX: 0, transformOrigin: 'left center' });
}

/* ── TRANSICIONES SALIDA ── */
function transOut(i, dir, cb) {
  const el = secs[i];
  const tl = gsap.timeline({ onComplete: cb });
  switch (i) {
    case 0: tl.to(el, { scale: 1.08, opacity: 0, duration: .55, ease: 'power3.in' }); break;
    case 1: tl.to(el, { x: dir * -80, opacity: 0, filter: 'blur(12px)', duration: .5, ease: 'power2.in' }); break;
    case 2: tl.to(el, { y: dir * 60, opacity: 0, duration: .45, ease: 'power3.in' }); break;
    case 3: tl.to(el, { rotationY: dir * 12, opacity: 0, duration: .55, ease: 'power2.in', transformPerspective: 800 }); break;
    case 4: tl.to(el, { scaleX: .92, scaleY: .94, opacity: 0, duration: .45, ease: 'power2.in' }); break;
    case 5: tl.to(el, { x: dir * 80, opacity: 0, filter: 'blur(8px)', duration: .5, ease: 'power2.in' }); break;
    case 6: tl.to(el, { y: dir * -50, opacity: 0, duration: .45, ease: 'power3.in' }); break;
    case 7: tl.to(el, { scale: .92, opacity: 0, duration: .55, ease: 'power3.in' }); break;
  }
}

/* ── TRANSICIONES ENTRADA ── */
function transIn(i, dir, cb) {
  const el = secs[i];
  const tl = gsap.timeline({ onComplete: cb });
  switch (i) {
    case 0: gsap.set(el, { scale: .94, opacity: 0 });
            tl.to(el, { scale: 1, opacity: 1, duration: .7, ease: 'power3.out' }); break;
    case 1: gsap.set(el, { x: dir * 80, opacity: 0, filter: 'blur(12px)' });
            tl.to(el, { x: 0, opacity: 1, filter: 'blur(0px)', duration: .6, ease: 'power3.out' }); break;
    case 2: gsap.set(el, { y: dir * -60, opacity: 0 });
            tl.to(el, { y: 0, opacity: 1, duration: .55, ease: 'power3.out' }); break;
    case 3: gsap.set(el, { rotationY: dir * -12, opacity: 0, transformPerspective: 800 });
            tl.to(el, { rotationY: 0, opacity: 1, duration: .65, ease: 'power2.out' }); break;
    case 4: gsap.set(el, { scaleX: 1.06, scaleY: 1.04, opacity: 0 });
            tl.to(el, { scaleX: 1, scaleY: 1, opacity: 1, duration: .5, ease: 'back.out(1.5)' }); break;
    case 5: gsap.set(el, { x: dir * -80, opacity: 0, filter: 'blur(8px)' });
            tl.to(el, { x: 0, opacity: 1, filter: 'blur(0px)', duration: .6, ease: 'power3.out' }); break;
    case 6: gsap.set(el, { y: dir * 50, opacity: 0 });
            tl.to(el, { y: 0, opacity: 1, duration: .55, ease: 'power3.out' }); break;
    case 7: gsap.set(el, { scale: 1.08, opacity: 0 });
            tl.to(el, { scale: 1, opacity: 1, duration: .7, ease: 'power3.out' }); break;
  }
}

/* ── REVEALS DE CONTENIDO ── */
function revealContent(i) {
  resetContent(i);
  const el = secs[i];
  const tl = gsap.timeline({ delay: .25 });

  switch (i) {

    case 0: {
      const D    = el.querySelector('.hero-D');
      const eye  = el.querySelector('.hero-eye');
      const pre  = el.querySelector('.hero-pre');
      const name = el.querySelector('.hero-name');
      const tag  = el.querySelector('.hero-tag');
      gsap.set([D, eye, pre, name, tag], { opacity: 0 });
      gsap.set(D,    { scale: 1.4, filter: 'blur(40px)' });
      gsap.set(eye,  { y: 22 });
      gsap.set(pre,  { y: 14 });
      gsap.set(name, { y: 40, scale: .92 });
      gsap.set(tag,  { y: 18 });
      tl.to(D,    { opacity: 1, scale: 1, filter: 'blur(2px)', duration: 1.8, ease: 'power3.out' })
        .to(eye,  { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, '-=1.4')
        .to(pre,  { opacity: 1, y: 0, duration: .5, ease: 'power2.out' }, '-=.9')
        .to(name, { opacity: 1, y: 0, scale: 1, duration: .85, ease: 'back.out(1.3)' }, '-=.6')
        .to(tag,  { opacity: 1, y: 0, duration: .6, ease: 'power2.out' }, '-=.4');
      break;
    }

    case 1: {
      const lbl = el.querySelector('.label');
      const tit = el.querySelector('.title');
      const orn = el.querySelector('.orn');
      const ps  = [...el.querySelectorAll('.para')];
      gsap.set([lbl, tit, orn, ...ps], { opacity: 0 });
      gsap.set(lbl, { y: -16 });
      gsap.set(tit, { y: 30, filter: 'blur(6px)' });
      gsap.set(orn, { scaleX: 0 });
      ps.forEach(p => gsap.set(p, { x: -28 }));
      tl.to(lbl, { opacity: 1, y: 0, duration: .5, ease: 'power2.out' })
        .to(el.querySelector('.label-line'), { scaleX: 1, duration: .7, ease: 'power2.out' }, '-=.3')
        .to(tit, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .75, ease: 'power3.out' }, '-=.4')
        .to(orn, { opacity: 1, scaleX: 1, duration: .6, ease: 'back.out(1.6)' }, '-=.35')
        .to(ps,  { opacity: 1, x: 0, stagger: .16, duration: .55, ease: 'power2.out' }, '-=.3');
      break;
    }

    case 2: {
      const lbl = el.querySelector('.label');
      const tit = el.querySelector('.title');
      const qt  = el.querySelector('.quote');
      const ps  = [...el.querySelectorAll('.para')];
      gsap.set([lbl, tit, qt, ...ps], { opacity: 0 });
      gsap.set(tit, { y: 24 });
      gsap.set(qt,  { scale: .94, y: 12 });
      ps.forEach(p => gsap.set(p, { x: 24 }));
      tl.to(lbl, { opacity: 1, duration: .45, ease: 'power2.out' })
        .to(el.querySelector('.label-line'), { scaleX: 1, duration: .7, ease: 'power2.out' }, '-=.25')
        .to(tit, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, '-=.4')
        .to(qt,  { opacity: 1, scale: 1, y: 0, duration: .65, ease: 'back.out(1.3)' }, '-=.3')
        .to(ps,  { opacity: 1, x: 0, stagger: .18, duration: .55, ease: 'power2.out' }, '-=.3');
      break;
    }

    case 3: {
      const lbl = el.querySelector('.label');
      const tit = el.querySelector('.title');
      const qt  = el.querySelector('.quote');
      const ps  = [...el.querySelectorAll('.para')];
      gsap.set([lbl, tit, qt, ...ps], { opacity: 0 });
      gsap.set(tit, { filter: 'blur(10px)', scale: .96 });
      gsap.set(qt,  { x: -30 });
      ps.forEach(p => gsap.set(p, { y: 20 }));
      tl.to(lbl, { opacity: 1, duration: .45 })
        .to(el.querySelector('.label-line'), { scaleX: 1, duration: .7 }, '-=.25')
        .to(tit, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: .8, ease: 'power3.out' }, '-=.4')
        .to(ps,  { opacity: 1, y: 0, stagger: .16, duration: .55, ease: 'power2.out' }, '-=.35')
        .to(qt,  { opacity: 1, x: 0, duration: .6, ease: 'back.out(1.2)' }, '-=.3');
      break;
    }

    case 4: {
      const lbl = el.querySelector('.label');
      const tit = el.querySelector('.title');
      const orn = el.querySelector('.orn');
      const qt  = el.querySelector('.quote');
      const ps  = [...el.querySelectorAll('.para')];
      gsap.set([lbl, tit, orn, qt, ...ps], { opacity: 0 });
      gsap.set(tit, { y: -22 });
      gsap.set(orn, { scale: 0, rotation: -20 });
      gsap.set(qt,  { y: 16, scale: .96 });
      ps.forEach(p => gsap.set(p, { x: 22 }));
      tl.to(lbl, { opacity: 1, duration: .45 })
        .to(el.querySelector('.label-line'), { scaleX: 1, duration: .7 }, '-=.25')
        .to(tit, { opacity: 1, y: 0, duration: .65, ease: 'power3.out' }, '-=.4')
        .to(ps,  { opacity: 1, x: 0, stagger: .16, duration: .5, ease: 'power2.out' }, '-=.3')
        .to(orn, { opacity: 1, scale: 1, rotation: 0, duration: .65, ease: 'back.out(1.8)' }, '-=.4')
        .to(qt,  { opacity: 1, y: 0, scale: 1, duration: .6, ease: 'back.out(1.3)' }, '-=.35');
      break;
    }

    case 5: {
      const lbl = el.querySelector('.label');
      const tit = el.querySelector('.title');
      const qt  = el.querySelector('.quote');
      const ps  = [...el.querySelectorAll('.para')];
      gsap.set([lbl, tit, qt, ...ps], { opacity: 0 });
      gsap.set(tit, { y: 28, filter: 'blur(8px)' });
      gsap.set(qt,  { scale: .9 });
      ps.forEach(p => gsap.set(p, { x: -24 }));
      tl.to(lbl, { opacity: 1, duration: .45 })
        .to(el.querySelector('.label-line'), { scaleX: 1, duration: .7 }, '-=.25')
        .to(tit, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .8, ease: 'power3.out' }, '-=.4')
        .to(ps,  { opacity: 1, x: 0, stagger: .18, duration: .55, ease: 'power2.out' }, '-=.35')
        .to(qt,  { opacity: 1, scale: 1, duration: .7, ease: 'elastic.out(1, .7)' }, '-=.2');
      break;
    }

    case 6: {
      const lbl  = el.querySelector('.label');
      const tit  = el.querySelector('.title');
      const ps   = [...el.querySelectorAll('.para')];
      const fpre = el.querySelector('.firma-pre');
      const fnm  = el.querySelector('.firma-name');
      const fsub = el.querySelector('.firma-sub');
      gsap.set([lbl, tit, fpre, fnm, fsub, ...ps], { opacity: 0 });
      gsap.set(tit, { y: 20 });
      ps.forEach(p => gsap.set(p, { y: 16 }));
      gsap.set(fpre, { y: 10 });
      gsap.set(fnm,  { y: 18, scale: .9 });
      gsap.set(fsub, { y: 10 });
      tl.to(lbl, { opacity: 1, duration: .45 })
        .to(el.querySelector('.label-line'), { scaleX: 1, duration: .7 }, '-=.25')
        .to(tit, { opacity: 1, y: 0, duration: .65, ease: 'power3.out' }, '-=.4')
        .to(ps,  { opacity: 1, y: 0, stagger: .18, duration: .55, ease: 'power2.out' }, '-=.3')
        .to(fpre, { opacity: 1, y: 0, duration: .4, ease: 'power2.out' }, '-=.15')
        .to(fnm,  { opacity: 1, y: 0, scale: 1, duration: .65, ease: 'back.out(1.4)' }, '-=.3')
        .to(fsub, { opacity: 1, y: 0, duration: .5, ease: 'power2.out' }, '-=.35');
      break;
    }

    case 7: {
      if (typeof finaleReveal === 'function') finaleReveal(el, tl);
      break;
    }
  }
}

/* ── DECORACIONES ── */
function buildDeco(i) {
  const wrap = secs[i] ? secs[i].querySelector('.sec-deco') : null;
  if (!wrap) return;

  switch (i) {
    case 0: break;

    case 1: {
      const cpos = [
        [12,18],[25,52],[42,35],[58,20],[70,65],[80,38],[90,12],
        [15,80],[35,70],[50,88],[65,75],[85,82],[95,58],
      ];
      cpos.forEach(([x,y], k) => {
        const d = mk('div'); d.className = 'cdot';
        d.style.cssText = 'left:'+x+'%;top:'+y+'%;width:'+(k%3===0?3:2)+'px;height:'+(k%3===0?3:2)+'px;'+
          'background:'+(k%3===0?'rgba(221,185,106,.9)':'rgba(216,180,254,.7)')+';'+
          '--d:'+(2+Math.random()*2)+'s;--dl:'+(Math.random()*1.5)+'s;';
        wrap.appendChild(d);
      });
      const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
      const conns=[[0,1],[1,2],[2,3],[4,5],[5,6],[7,8],[8,9],[9,10],[3,4],[11,12]];
      conns.forEach(([a,b])=>{
        const line=document.createElementNS('http://www.w3.org/2000/svg','line');
        line.setAttribute('x1',cpos[a][0]+'%');line.setAttribute('y1',cpos[a][1]+'%');
        line.setAttribute('x2',cpos[b][0]+'%');line.setAttribute('y2',cpos[b][1]+'%');
        line.setAttribute('stroke','rgba(168,85,247,.18)');line.setAttribute('stroke-width','.7');
        svg.appendChild(line);
      });
      wrap.appendChild(svg);
      [[30,40,200,220],[70,60,160,180]].forEach(([x,y,w,h])=>{
        const o=mk('div');o.className='orb';
        o.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'px;height:'+h+'px;'+
          '--d:'+(7+Math.random()*4)+'s;--dl:'+Math.random()+'s;'+
          '--tx:'+((-30+Math.random()*60))+'px;--ty:'+((-50+Math.random()*50))+'px;transform:translate(-50%,-50%);';
        wrap.appendChild(o);
      });
      break;
    }

    case 2: {
      for(let k=0;k<14;k++){
        const p=mk('div');p.className='cpetal';
        const sz=12+Math.random()*18;
        p.style.cssText='left:'+(Math.random()*95)+'%;top:-20px;'+
          'width:'+sz+'px;height:'+(sz*.7)+'px;'+
          '--d:'+(9+Math.random()*8)+'s;--dl:'+(Math.random()*6)+'s;'+
          '--r:'+(Math.random()*360)+'deg;--tx:'+(-60+Math.random()*120)+'px;opacity:0;';
        wrap.appendChild(p);
      }
      const o=mk('div');o.className='orb';
      o.style.cssText='right:-80px;top:10%;width:320px;height:320px;'+
        'background:radial-gradient(circle,rgba(249,168,212,.25) 0%,rgba(253,224,71,.04) 55%,transparent 80%);'+
        '--d:9s;--dl:0s;--tx:-20px;--ty:40px;transform:none;filter:blur(30px);';
      wrap.appendChild(o);
      break;
    }

    case 3: {
      for(let k=0;k<6;k++){
        const s=mk('div');s.className='shoot';
        const len=80+Math.random()*120;
        s.style.cssText='left:'+(20+Math.random()*55)+'%;top:'+(5+Math.random()*35)+'%;'+
          'width:'+len+'px;--d:'+(2.5+Math.random()*2)+'s;--dl:'+(k*.9)+'s;';
        wrap.appendChild(s);
      }
      for(let k=0;k<8;k++){
        const d=mk('div');d.className='cdot';
        d.style.cssText='left:'+(5+Math.random()*88)+'%;top:'+(5+Math.random()*85)+'%;'+
          'width:2px;height:2px;background:rgba(196,181,253,.6);'+
          '--d:'+(2+Math.random()*3)+'s;--dl:'+(Math.random()*2)+'s;';
        wrap.appendChild(d);
      }
      const o=mk('div');o.className='orb';
      o.style.cssText='left:60%;top:30%;width:280px;height:280px;'+
        'background:radial-gradient(circle,rgba(109,40,217,.22) 0%,rgba(139,92,246,.1) 50%,transparent 80%);'+
        '--d:8s;--dl:0s;--tx:30px;--ty:-40px;transform:translate(-50%,-50%);filter:blur(35px);';
      wrap.appendChild(o);
      break;
    }

    case 4: {
      const emojis=['♥','❀','✿','♡'];
      for(let k=0;k<10;k++){
        const h=mk('div');h.className='fheart';
        h.style.cssText='left:'+(5+Math.random()*88)+'%;top:'+(20+Math.random()*70)+'%;'+
          'font-size:'+(0.8+Math.random()*1.2)+'rem;'+
          'color:'+(k%2===0?'rgba(244,114,182,.4)':'rgba(168,85,247,.3)')+';'+
          '--d:'+(6+Math.random()*5)+'s;--dl:'+(Math.random()*4)+'s;'+
          '--r:'+(-15+Math.random()*30)+'deg;--a:'+(0.25+Math.random()*.25)+';';
        h.textContent=emojis[k%emojis.length];
        wrap.appendChild(h);
      }
      for(let k=0;k<8;k++){
        const p=mk('div');p.className='cpetal';
        const sz=10+Math.random()*14;
        p.style.cssText='left:'+(Math.random()*90)+'%;top:-20px;'+
          'width:'+sz+'px;height:'+(sz*.7)+'px;'+
          '--d:'+(10+Math.random()*7)+'s;--dl:'+(Math.random()*5)+'s;'+
          '--r:'+(Math.random()*360)+'deg;--tx:'+(-50+Math.random()*100)+'px;opacity:0;';
        wrap.appendChild(p);
      }
      break;
    }

    case 5: {
      for(let k=0;k<7;k++){
        const l=mk('div');l.className='lantern';
        const sz=28+Math.random()*30;
        l.style.cssText='left:'+(5+Math.random()*88)+'%;top:'+(30+Math.random()*55)+'%;'+
          'width:'+sz+'px;height:'+(sz*1.4)+'px;'+
          '--d:'+(7+Math.random()*5)+'s;--dl:'+(Math.random()*3)+'s;'+
          '--tx:'+(-20+Math.random()*40)+'px;--ty:'+(-50-Math.random()*60)+'px;';
        wrap.appendChild(l);
      }
      for(let k=0;k<4;k++){
        const s=mk('div');s.className='shoot';
        const len=60+Math.random()*100;
        s.style.cssText='left:'+(Math.random()*60)+'%;top:'+(Math.random()*40)+'%;'+
          'width:'+len+'px;--d:'+(3+Math.random()*2)+'s;--dl:'+(k*1.3)+'s;';
        wrap.appendChild(s);
      }
      break;
    }

    case 6: {
      const o=mk('div');o.className='orb';
      o.style.cssText='left:-60px;bottom:15%;width:260px;height:260px;'+
        'background:radial-gradient(circle,rgba(253,224,71,.18) 0%,rgba(221,185,106,.08) 55%,transparent 80%);'+
        '--d:10s;--dl:0s;--tx:40px;--ty:-30px;transform:none;filter:blur(35px);';
      wrap.appendChild(o);
      for(let k=0;k<6;k++){
        const h=mk('div');h.className='fheart';
        h.style.cssText='right:'+(5+Math.random()*30)+'%;top:'+(15+Math.random()*65)+'%;'+
          'font-size:'+(0.6+Math.random()*.8)+'rem;color:rgba(244,114,182,.22);'+
          '--d:'+(8+Math.random()*6)+'s;--dl:'+(Math.random()*4)+'s;'+
          '--r:'+(-10+Math.random()*20)+'deg;--a:.15;';
        h.textContent='♥';
        wrap.appendChild(h);
      }
      break;
    }

    case 7: {
      for(let k=0;k<9;k++){
        const l=mk('div');l.className='lantern';
        const sz=20+Math.random()*40;
        l.style.cssText='left:'+(Math.random()*90)+'%;top:'+(20+Math.random()*70)+'%;'+
          'width:'+sz+'px;height:'+(sz*1.5)+'px;'+
          '--d:'+(8+Math.random()*6)+'s;--dl:'+(Math.random()*4)+'s;'+
          '--tx:'+(-25+Math.random()*50)+'px;--ty:'+(-60-Math.random()*80)+'px;';
        wrap.appendChild(l);
      }
      const o=mk('div');o.className='orb';
      o.style.cssText='left:50%;top:50%;width:420px;height:420px;'+
        'background:radial-gradient(circle,rgba(109,40,217,.12) 0%,rgba(168,85,247,.06) 55%,transparent 80%);'+
        '--d:12s;--dl:0s;--tx:0px;--ty:0px;transform:translate(-50%,-50%);filter:blur(60px);';
      wrap.appendChild(o);
      for(let k=0;k<10;k++){
        const d=mk('div');d.className='cdot';
        d.style.cssText='left:'+(5+Math.random()*88)+'%;top:'+(5+Math.random()*85)+'%;'+
          'width:'+(1+Math.floor(Math.random()*2))+'px;height:'+(1+Math.floor(Math.random()*2))+'px;'+
          'background:rgba(221,185,106,.75);'+
          '--d:'+(2+Math.random()*3)+'s;--dl:'+(Math.random()*2)+'s;';
        wrap.appendChild(d);
      }
      break;
    }
  }
}

function mk(tag){ return document.createElement(tag); }

/* ── Pétalos CSS (fallback si petals.js no funciona) ── */
window.initPetals = function() {
  const wrap = document.getElementById('petals-wrap');
  if (!wrap) return;
  const colors = [
    'rgba(249,168,212,',
    'rgba(244,114,182,',
    'rgba(233,213,255,',
    'rgba(251,113,133,',
    'rgba(253,164,175,',
  ];
  for (let k = 0; k < (document.documentElement.classList.contains('lite-fx') ? 12 : 28); k++) {
    const p = document.createElement('div');
    p.className = 'petal';
    const sz = 8 + Math.random() * 14;
    const col = colors[Math.floor(Math.random() * colors.length)];
    const op = 0.45 + Math.random() * 0.35;
    p.style.cssText =
      'left:' + Math.random() * 100 + '%;' +
      'width:' + sz + 'px;height:' + (sz * 0.72) + 'px;' +
      'background:' + col + op + ');' +
      '--op:' + op + ';' +
      'animation-duration:' + (9 + Math.random() * 12) + 's;' +
      'animation-delay:' + (-Math.random() * 12) + 's;' +
      '--sp:' + (280 + Math.random() * 280) + 'deg;' +
      '--sw:' + (-60 + Math.random() * 120) + 'px;' +
      'border-radius:60% 40% 60% 40%/50% 60% 40% 50%;';
    wrap.appendChild(p);
  }
};