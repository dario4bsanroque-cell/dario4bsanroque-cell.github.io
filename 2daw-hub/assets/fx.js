/*
 * ✨ FX de 2º DAW, estilo Stark: cada cosa que hace la app tiene su animación de HUD de Iron Man
 * (hologramas azul reactor, retículas que giran, hexágonos, telemetría de J.A.R.V.I.S., dorado para logros, rojo para alertas).
 *   FX.play('nombre', elemento, {datos})   → lanza una animación a mano (la usan algunas páginas)
 *   FX.lista                               → las animaciones que hay, con su descripción (animaciones.php)
 * La mayoría se enganchan solas (marcar hecho, crear archivo, VS Code, pestañas, tema, PDF, cifras…).
 * Respeta «✨ Animaciones → sobrias» y «reducir movimiento» de Windows: entonces no se mueve nada.
 */
(function () {
  if (window.FX) return;
  const sobrio = () => {
    try { if (localStorage.getItem('efectos') === 'sobrio') return true; } catch (e) {}
    return matchMedia('(prefers-reduced-motion: reduce)').matches;
  };
  // Colores de los efectos: los da el estilo elegido (🎨) con --fx1…--fx5; si no, los de J.A.R.V.I.S.
  let AZUL = '#5ce1ff', AZUL2 = '#1aa7ff', ORO = '#ffb703', ROJO = '#ff3b3b', VERDE = '#3dffa2', BLANCO = '#eaffff', NOMBRE = 'J.A.R.V.I.S.';
  function colores() {
    const v = (n, d) => (getComputedStyle(document.documentElement).getPropertyValue(n) || '').trim() || d;
    AZUL = v('--fx1', '#5ce1ff'); AZUL2 = v('--fx2', '#1aa7ff'); ROJO = v('--fx3', '#ff3b3b'); ORO = v('--fx4', '#ffb703'); VERDE = v('--fx5', '#3dffa2');
    NOMBRE = v('--fx-nombre', '"J.A.R.V.I.S."').replace(/^["']|["']$/g, '');
  }
  const MONO = "'Cascadia Code','Consolas','SFMono-Regular',ui-monospace,monospace";
  const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const centro = el => { const r = el.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2, r}; };
  const espera = ms => new Promise(r => setTimeout(r, ms));
  const hora = () => new Date().toTimeString().slice(0, 8);

  /* ---------- estilos HUD ---------- */
  const st = document.createElement('style');
  st.textContent = `
.fx-capa{position:fixed;inset:0;pointer-events:none;z-index:2147483000}
.fx-tele{position:fixed;z-index:2147483001;pointer-events:none;font:600 11px/1.45 ${MONO};letter-spacing:.08em;color:var(--fxc);text-transform:uppercase;
  padding:7px 11px 7px 12px;background:linear-gradient(90deg,rgba(4,18,30,.82),rgba(4,18,30,.55));border-left:2px solid var(--fxc);
  clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,0 100%);text-shadow:0 0 8px var(--fxc);box-shadow:inset 0 0 18px color-mix(in srgb,var(--fx1,#5ce1ff) 8%,transparent);
  animation:fx-tele 1.6s cubic-bezier(.2,.8,.2,1) forwards;white-space:nowrap}
.fx-tele b{display:block;font-size:12.5px;color:#fff;letter-spacing:.12em}
.fx-tele i{font-style:normal;opacity:.7}
@keyframes fx-tele{0%{opacity:0;transform:translate(-8px,0) scaleX(.2);filter:blur(3px)}12%{opacity:1;transform:none;filter:none}18%{opacity:.4}24%{opacity:1}82%{opacity:1}100%{opacity:0;transform:translate(0,-10px)}}
.fx-lock{position:fixed;z-index:2147483000;pointer-events:none;--b:14px;animation:fx-lock 1.3s cubic-bezier(.2,.8,.2,1) forwards;
  background:linear-gradient(var(--fxc),var(--fxc)) 0 0/var(--b) 2px,linear-gradient(var(--fxc),var(--fxc)) 0 0/2px var(--b),
  linear-gradient(var(--fxc),var(--fxc)) 100% 0/var(--b) 2px,linear-gradient(var(--fxc),var(--fxc)) 100% 0/2px var(--b),
  linear-gradient(var(--fxc),var(--fxc)) 0 100%/var(--b) 2px,linear-gradient(var(--fxc),var(--fxc)) 0 100%/2px var(--b),
  linear-gradient(var(--fxc),var(--fxc)) 100% 100%/var(--b) 2px,linear-gradient(var(--fxc),var(--fxc)) 100% 100%/2px var(--b);background-repeat:no-repeat;filter:drop-shadow(0 0 6px var(--fxc))}
@keyframes fx-lock{0%{opacity:0;transform:scale(1.35)}25%{opacity:1;transform:scale(.97)}35%{transform:scale(1)}80%{opacity:1}100%{opacity:0}}
.fx-holo{position:relative;animation:fx-holo 1.3s ease-out}
.fx-holo::after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;
  background:repeating-linear-gradient(0deg,color-mix(in srgb,var(--fx1,#5ce1ff) 18%,transparent) 0 1px,transparent 1px 4px),linear-gradient(180deg,transparent 0,var(--fxc) 50%,transparent 100%) 0 -100%/100% 40% no-repeat;
  mix-blend-mode:screen;animation:fx-barrido 1.1s ease-out forwards}
@keyframes fx-barrido{0%{background-position:0 0,0 -60%;opacity:1}100%{background-position:0 0,0 160%;opacity:0}}
@keyframes fx-holo{0%{box-shadow:0 0 0 0 transparent}25%{box-shadow:0 0 0 1px var(--fxc),0 0 26px 2px var(--fxc),inset 0 0 22px color-mix(in srgb,var(--fx1,#5ce1ff) 25%,transparent)}100%{box-shadow:0 0 0 0 transparent}}
.fx-apagar{animation:fx-apagar .8s steps(1,end)}
@keyframes fx-apagar{0%{filter:none}10%{filter:grayscale(1) brightness(.6) contrast(1.4)}20%{filter:none}30%{filter:grayscale(1) brightness(.5)}60%{filter:grayscale(1) brightness(.75)}100%{filter:none}}
.fx-alerta{animation:fx-alerta .55s cubic-bezier(.36,.07,.19,.97),fx-rojo 1.4s ease-out}
@keyframes fx-alerta{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-7px)}40%,60%{transform:translateX(7px)}}
@keyframes fx-rojo{0%,100%{box-shadow:0 0 0 0 transparent}20%,60%{box-shadow:0 0 0 1px var(--fx3,#ff3b3b),0 0 26px var(--fx3,#ff3b3b),inset 0 0 20px rgba(255,59,59,.25)}40%{box-shadow:0 0 0 0 transparent}}
.fx-glitch{animation:fx-glitch .5s steps(2) 3}
@keyframes fx-glitch{0%{text-shadow:2px 0 var(--fx3,#ff3b3b),-2px 0 var(--fx1,#5ce1ff);transform:translate(0)}25%{text-shadow:-3px 0 var(--fx3,#ff3b3b),3px 0 var(--fx1,#5ce1ff);transform:translate(-2px,1px) skewX(-5deg)}50%{clip-path:inset(15% 0 35% 0);transform:translate(3px,-1px)}75%{text-shadow:3px 0 var(--fx3,#ff3b3b),-3px 0 var(--fx1,#5ce1ff);clip-path:inset(55% 0 5% 0)}100%{text-shadow:none;transform:none;clip-path:none}}
.fx-entra-1{animation:fx-materia .6s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0) * 55ms)}
@keyframes fx-materia{0%{opacity:0;clip-path:inset(0 0 100% 0);filter:brightness(2.2) drop-shadow(0 0 10px var(--fx1,#5ce1ff));transform:translateY(8px)}55%{opacity:1;clip-path:inset(0 0 0 0);filter:brightness(1.6) drop-shadow(0 0 6px var(--fx1,#5ce1ff))}70%{opacity:.6}80%{opacity:1}100%{filter:none;transform:none}}
.fx-hilo{position:fixed;top:0;left:0;height:2px;z-index:2147483002;pointer-events:none;width:0;transition:width 8s cubic-bezier(.1,.7,.1,1),opacity .3s;
  background:repeating-linear-gradient(90deg,var(--fx1,#5ce1ff) 0 14px,transparent 14px 18px);box-shadow:0 0 10px var(--fx1,#5ce1ff),0 0 2px #fff}
.fx-hilo::after{content:"";position:absolute;right:-3px;top:-3px;width:8px;height:8px;border-radius:50%;background:#fff;box-shadow:0 0 12px 4px var(--fx1,#5ce1ff)}
.fx-hilo::before{content:var(--fx-nombre,"J.A.R.V.I.S.") " · CARGANDO";position:absolute;right:10px;top:6px;font:600 9.5px ${MONO};letter-spacing:.14em;color:var(--fx1,#5ce1ff);text-shadow:0 0 6px var(--fx1,#5ce1ff)}
.fx-proyecta{display:inline-block;animation:fx-proyecta 1s ease-out both}
@keyframes fx-proyecta{0%{opacity:0;transform:scaleY(.04) scaleX(1.3);filter:brightness(3) drop-shadow(0 0 12px var(--fx1,#5ce1ff))}30%{opacity:1;transform:scaleY(1.06)}40%{opacity:.3}48%{opacity:1}60%{opacity:.6}70%{opacity:1;transform:none}100%{filter:none}}
.fx-llena{animation:fx-llena 1.3s cubic-bezier(.2,.8,.2,1) both;position:relative;
  background-image:repeating-linear-gradient(90deg,transparent 0 6px,rgba(0,0,0,.18) 6px 7px)!important;box-shadow:0 0 10px var(--fxc,var(--fx1,#5ce1ff))}
@keyframes fx-llena{from{width:0!important;filter:brightness(2)}}
.fx-insignia{animation:fx-insignia 1s cubic-bezier(.2,1.4,.4,1) both;position:relative;overflow:hidden}
.fx-insignia::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,240,200,.85) 50%,transparent 65%);transform:translateX(-120%);animation:fx-brillo 1.1s .55s ease-out forwards}
@keyframes fx-brillo{to{transform:translateX(120%)}}
@keyframes fx-insignia{0%{opacity:0;transform:perspective(600px) rotateY(180deg) scale(.4);filter:drop-shadow(0 0 0 var(--fx4,#ffb703))}70%{filter:drop-shadow(0 0 18px var(--fx4,#ffb703))}100%{opacity:1;transform:none;filter:drop-shadow(0 0 4px var(--fx4,#ffb703))}}
.fx-reactor{position:relative;display:inline-block;text-shadow:0 0 10px var(--fx1,#5ce1ff)}
.fx-reactor::before{content:"";position:absolute;left:50%;top:50%;width:1.9em;height:1.9em;margin:-.95em 0 0 -.95em;border-radius:50%;pointer-events:none;
  border:2px solid var(--fx1,#5ce1ff);box-shadow:0 0 14px var(--fx1,#5ce1ff),inset 0 0 12px var(--fx1,#5ce1ff);animation:fx-latido 1.6s ease-in-out infinite;
  background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--fx1,#5ce1ff) 35%,transparent) 0 10deg,transparent 10deg 30deg)}
@keyframes fx-latido{0%,100%{transform:scale(.92) rotate(0);opacity:.55}50%{transform:scale(1.08) rotate(30deg);opacity:1}}
.fx-datos{position:relative}
.fx-datos::after{content:"";position:absolute;left:0;right:0;bottom:-4px;height:2px;transform-origin:left;
  background:repeating-linear-gradient(90deg,var(--fx1,#5ce1ff) 0 6px,transparent 6px 9px);box-shadow:0 0 8px var(--fx1,#5ce1ff);animation:fx-datos 1s ease-out forwards}
@keyframes fx-datos{0%{transform:scaleX(0)}55%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1);opacity:0}}
.fx-vuelta{animation:fx-vuelta .6s cubic-bezier(.3,.7,.3,1)}
@keyframes fx-vuelta{0%{transform:perspective(900px) rotateY(90deg);filter:brightness(2) drop-shadow(0 0 14px var(--fx1,#5ce1ff))}100%{transform:perspective(900px) rotateY(0);filter:none}}
.fx-va-bien{animation:fx-va-bien .5s cubic-bezier(.5,0,.75,0) forwards}
@keyframes fx-va-bien{0%{filter:drop-shadow(0 0 0 var(--fx5,#3dffa2))}30%{filter:brightness(1.6) drop-shadow(0 0 16px var(--fx5,#3dffa2))}100%{transform:translateX(70%) scale(.85);opacity:0;clip-path:inset(0 0 0 100%);filter:brightness(2) drop-shadow(-20px 0 20px var(--fx5,#3dffa2))}}
.fx-va-mal{animation:fx-alerta .35s,fx-va-mal .45s .3s steps(6) forwards}
@keyframes fx-va-mal{0%{filter:none}50%{filter:drop-shadow(0 0 14px var(--fx3,#ff3b3b)) hue-rotate(-30deg)}100%{opacity:0;transform:translateX(-30%);clip-path:inset(40% 0 40% 0);filter:drop-shadow(0 0 20px var(--fx3,#ff3b3b))}}
.fx-cuenta{position:fixed;inset:0;z-index:2147483003;display:grid;place-items:center;pointer-events:none;
  background:radial-gradient(circle at 50% 50%,rgba(6,30,48,.55),rgba(0,6,12,.92)),repeating-linear-gradient(0deg,color-mix(in srgb,var(--fx1,#5ce1ff) 6%,transparent) 0 1px,transparent 1px 4px);backdrop-filter:blur(4px)}
.fx-cuenta .rx{position:relative;width:280px;height:280px;display:grid;place-items:center}
.fx-cuenta .rx::before,.fx-cuenta .rx::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px dashed var(--fx1,#5ce1ff);box-shadow:0 0 22px var(--fx1,#5ce1ff);animation:fx-gira 3s linear infinite}
.fx-cuenta .rx::after{inset:26px;border:6px solid transparent;border-top-color:var(--fx1,#5ce1ff);border-bottom-color:var(--fx1,#5ce1ff);animation-duration:1.2s;animation-direction:reverse}
.fx-cuenta b{font:700 120px/1 ${MONO};color:#fff;text-shadow:0 0 30px var(--fx1,#5ce1ff),0 0 8px var(--fx1,#5ce1ff);animation:fx-num .65s ease-out both}
.fx-cuenta small{position:absolute;bottom:-46px;left:50%;transform:translateX(-50%);font:600 13px ${MONO};letter-spacing:.3em;color:var(--fx1,#5ce1ff);white-space:nowrap;text-shadow:0 0 8px var(--fx1,#5ce1ff)}
@keyframes fx-gira{to{transform:rotate(1turn)}}
@keyframes fx-num{0%{opacity:0;transform:scale(2.2);filter:blur(6px)}30%{opacity:1;transform:scale(1);filter:none}85%{opacity:1}100%{opacity:0;transform:scale(.7)}}
.fx-panel{position:fixed;right:22px;bottom:22px;z-index:2147483003;display:flex;gap:12px;align-items:center;padding:12px 18px 12px 14px;pointer-events:none;
  background:linear-gradient(120deg,rgba(3,16,28,.92),rgba(5,28,44,.85));color:#dffbff;font:600 13px/1.35 ${MONO};letter-spacing:.06em;
  border:1px solid var(--fxc);box-shadow:0 0 24px color-mix(in srgb,var(--fx1,#5ce1ff) 25%,transparent),inset 0 0 24px color-mix(in srgb,var(--fx1,#5ce1ff) 8%,transparent);
  clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px));animation:fx-panel 2.8s cubic-bezier(.2,.8,.2,1) forwards}
.fx-panel i{font-style:normal;font-size:24px;filter:drop-shadow(0 0 8px var(--fxc))}
.fx-panel small{display:block;font-size:10px;letter-spacing:.22em;color:var(--fxc);opacity:.85}
@keyframes fx-panel{0%{opacity:0;transform:translateX(40px);filter:blur(4px)}10%{opacity:1;transform:none;filter:none}14%{opacity:.5}18%{opacity:1}86%{opacity:1}100%{opacity:0;transform:translateX(20px)}}
.fx-cifra{font-family:${MONO}!important;text-shadow:0 0 10px var(--fx1,#5ce1ff)}
`;
  document.head.appendChild(st);

  /* ---------- lienzo: piezas que se dibujan solas ---------- */
  let cv, g, piezas = [], vivo = false;
  function lienzo() {
    if (!cv || !cv.isConnected) {
      cv = document.createElement('canvas'); cv.className = 'fx-capa'; document.body.appendChild(cv);
      g = cv.getContext('2d');
    }
    const d = Math.min(2, devicePixelRatio || 1);
    if (cv.width !== Math.round(innerWidth * d) || cv.height !== Math.round(innerHeight * d)) {
      cv.width = Math.round(innerWidth * d); cv.height = Math.round(innerHeight * d); g.setTransform(d, 0, 0, d, 0, 0);
    }
  }
  function bucle() {
    g.clearRect(0, 0, innerWidth, innerHeight);
    piezas = piezas.filter(p => p.t < p.vida);
    for (const p of piezas) {
      p.t++; p.x += p.vx; p.y += p.vy; p.vy += p.grav; p.vx *= p.roce; p.vy *= p.roce; p.giro += p.vg;
      const k = p.t / p.vida, a = p.t < 6 ? p.t / 6 : Math.min(1, (p.vida - p.t) / 18);
      g.save(); g.globalAlpha = Math.max(0, a); g.translate(p.x, p.y); g.rotate(p.giro);
      g.strokeStyle = g.fillStyle = p.c; g.shadowColor = p.c; g.shadowBlur = p.brillo;
      p.dibujo(g, p, k);
      g.restore();
    }
    if (piezas.length) requestAnimationFrame(bucle); else { vivo = false; g.clearRect(0, 0, innerWidth, innerHeight); }
  }
  function soltar(lista) {
    lienzo(); piezas.push(...lista);
    if (!vivo) { vivo = true; requestAnimationFrame(bucle); }
  }
  const pieza = (x, y, o) => Object.assign({x, y, vx: 0, vy: 0, grav: 0, roce: 1, giro: 0, vg: 0, t: 0, vida: 60, c: AZUL, brillo: 12, r: 4, dibujo: D.hex}, o);

  /* dibujos */
  const D = {
    hex(g, p) {   // hexágono hueco (esquirla de HUD)
      g.lineWidth = 1.6; g.beginPath();
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * p.r, Math.sin(a) * p.r); }
      g.closePath(); g.stroke(); if (p.lleno) { g.globalAlpha *= .35; g.fill(); }
    },
    trazo(g, p) { g.fillRect(-p.r * 2.2, -.9, p.r * 4.4, 1.8); },   // chispa / dato
    aro(g, p, k) {   // onda que se expande
      g.lineWidth = 2.2 * (1 - k) + .4; g.beginPath(); g.arc(0, 0, p.r + k * p.crece, 0, Math.PI * 2); g.stroke();
    },
    reticula(g, p, k) {   // retícula de fijación de objetivo: anillos discontinuos que giran + marcas
      const R = p.r * (0.6 + Math.min(1, k * 3) * 0.4);
      g.lineWidth = 1.5; g.setLineDash([10, 6]); g.beginPath(); g.arc(0, 0, R, 0, Math.PI * 2); g.stroke();
      g.rotate(-p.giro * 2.2); g.setLineDash([2, 5]); g.beginPath(); g.arc(0, 0, R * .72, 0, Math.PI * 2); g.stroke();
      g.setLineDash([]); g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, R * 1.18, -0.5, 0.5); g.stroke(); g.beginPath(); g.arc(0, 0, R * 1.18, Math.PI - .5, Math.PI + .5); g.stroke();
      for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 2); g.fillRect(R * 1.28, -1, 9, 2); }
    },
    reactor(g, p, k) {   // núcleo del reactor arc: se carga en círculo
      const R = p.r; g.lineWidth = 3;
      g.beginPath(); g.arc(0, 0, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, k * 1.6)); g.stroke();
      g.lineWidth = 1; g.beginPath(); g.arc(0, 0, R * .62, 0, Math.PI * 2); g.stroke();
      for (let i = 0; i < 10; i++) { g.rotate(Math.PI / 5); g.fillRect(R * .66, -1.5, R * .22, 3); }
      g.globalAlpha *= .9; g.beginPath(); g.arc(0, 0, R * .3 * (1 + Math.sin(k * 20) * .1), 0, Math.PI * 2); g.fillStyle = '#fff'; g.fill();
    },
    rayo(g, p, k) {   // haz de repulsor
      const L = p.largo * Math.min(1, k * 2.5);
      const grd = g.createLinearGradient(0, 0, L, 0); grd.addColorStop(0, '#fff'); grd.addColorStop(.3, p.c); grd.addColorStop(1, 'transparent');
      g.fillStyle = grd; g.shadowBlur = 24; g.fillRect(0, -p.r * (1 - k), L, p.r * 2 * (1 - k) + .5);
      g.beginPath(); g.arc(0, 0, p.r * 2.2 * (1 - k * .6), 0, Math.PI * 2); g.fillStyle = '#fff'; g.fill();
    },
    hoja(g, p) {   // hoja holográfica (PDF)
      g.lineWidth = 1.4; g.strokeRect(-p.r, -p.r * 1.3, p.r * 2, p.r * 2.6);
      g.globalAlpha *= .5; for (let i = -2; i <= 2; i++) g.fillRect(-p.r * .7, i * p.r * .42, p.r * 1.4 * (i === 2 ? .6 : 1), 1.2);
    },
    blip(g, p, k) { g.beginPath(); g.arc(0, 0, p.r * (1 + Math.sin(k * 18) * .3), 0, Math.PI * 2); g.fill(); },
    radar(g, p, k) {   // radar Stark: anillos, marcas y barrido
      const R = p.r; g.lineWidth = 1;
      for (const f of [1, .7, .4]) { g.beginPath(); g.arc(0, 0, R * f, 0, Math.PI * 2); g.stroke(); }
      g.beginPath(); g.moveTo(-R, 0); g.lineTo(R, 0); g.moveTo(0, -R); g.lineTo(0, R); g.globalAlpha *= .5; g.stroke(); g.globalAlpha /= .5;
      g.rotate(p.t * .09);
      const grd = g.createLinearGradient(0, 0, R, 0); grd.addColorStop(0, 'rgba(92,225,255,.0)'); grd.addColorStop(1, 'rgba(92,225,255,.55)');
      g.fillStyle = grd; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R, -0.6, 0); g.closePath(); g.fill();
      g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(R, 0); g.stroke();
    },
    estrella(g, p) { g.font = (p.r * 3) + 'px system-ui'; g.fillText(p.txt || '★', -p.r, p.r); },
  };

  /* primitivas Stark */
  function reticula(x, y, c = AZUL, r = 34, vida = 55) { soltar([pieza(x, y, {dibujo: D.reticula, c, r, vida, vg: .05})]); }
  function onda(x, y, c = AZUL, r = 8, crece = 70, vida = 32) { soltar([pieza(x, y, {dibujo: D.aro, c, r, crece, vida})]); }
  function esquirlas(x, y, colores, n = 26, fuerza = 8) {
    soltar(Array.from({length: n}, (_, i) => {
      const ang = Math.random() * Math.PI * 2, v = fuerza * (.35 + Math.random() * .85);
      return pieza(x, y, {vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, roce: .94, vg: (Math.random() - .5) * .25, giro: Math.random() * 6,
        c: colores[i % colores.length], r: 3 + Math.random() * 5, lleno: i % 3 === 0, vida: 40 + Math.random() * 30});
    }));
  }
  function datos(x, y, c = AZUL, n = 16) {   // trazos de datos que salen disparados
    soltar(Array.from({length: n}, () => {
      const ang = Math.random() * Math.PI * 2, v = 4 + Math.random() * 7;
      return pieza(x, y, {dibujo: D.trazo, roce: .92, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, giro: ang, c, r: 3, vida: 26});
    }));
  }
  function tele(x, y, titulo, sub, c = AZUL, ms = 1600) {   // etiqueta de telemetría de J.A.R.V.I.S.
    const d = document.createElement('div'); d.className = 'fx-tele';
    d.style.setProperty('--fxc', c); d.style.left = Math.min(innerWidth - 260, x + 18) + 'px'; d.style.top = Math.max(8, y - 44) + 'px';
    d.innerHTML = '<b></b><i></i>'; document.body.appendChild(d);
    escribir(d.firstChild, titulo, 18); escribir(d.lastChild, sub || (NOMBRE + ' · ' + hora()), 10);
    setTimeout(() => d.remove(), ms);
  }
  function escribir(el, t, ms) {   // texto que se teclea solo
    let i = 0; const f = () => { el.textContent = t.slice(0, ++i) + (i < t.length ? '▌' : ''); if (i < t.length) setTimeout(f, ms); }; f();
  }
  function cerrojo(el, c = AZUL) {   // corchetes de fijación alrededor de un elemento
    if (!el || !el.getBoundingClientRect) return;
    const r = el.getBoundingClientRect(), d = document.createElement('div'); d.className = 'fx-lock';
    Object.assign(d.style, {left: r.left - 6 + 'px', top: r.top - 6 + 'px', width: r.width + 12 + 'px', height: r.height + 12 + 'px'});
    d.style.setProperty('--fxc', c); document.body.appendChild(d); setTimeout(() => d.remove(), 1350);
  }
  function clase(el, c, ms = 1300, vars) {
    if (!el) return;
    if (vars) Object.entries(vars).forEach(([k, v]) => el.style.setProperty(k, v));
    el.classList.remove(c); void el.offsetWidth; el.classList.add(c);
    setTimeout(() => el.classList.remove(c), ms);
  }
  function panel(icono, t, sub, c = AZUL) {
    document.querySelectorAll('.fx-panel').forEach(x => x.remove());
    const d = document.createElement('div'); d.className = 'fx-panel'; d.style.setProperty('--fxc', c);
    d.innerHTML = '<i></i><span><small></small><b></b></span>';
    d.querySelector('i').textContent = icono; d.querySelector('small').textContent = sub || NOMBRE;
    escribir(d.querySelector('b'), t, 22);
    document.body.appendChild(d); setTimeout(() => d.remove(), 2900);
  }
  function contar(el, ms = 1100) {   // cifras que se «descifran» como en el HUD
    const m = (el.textContent || '').match(/^(\D*)(\d+)(.*)$/s);
    if (!m || +m[2] === 0 || el.dataset.fxContado) return;
    el.dataset.fxContado = 1; el.classList.add('fx-cifra');
    const fin = m[2], t0 = performance.now();
    const paso = t => {
      const k = Math.min(1, (t - t0) / ms);
      const fijas = Math.floor(k * fin.length * 1.2);
      el.textContent = m[1] + fin.split('').map((d, i) => i < fijas || k >= 1 ? d : String(Math.floor(Math.random() * 10))).join('') + m[3];
      if (k < 1) requestAnimationFrame(paso); else setTimeout(() => el.classList.remove('fx-cifra'), 600);
    };
    requestAnimationFrame(paso);
  }
  const tarjetaDe = el => el.closest('.item, .task, .card, article, li, .fxc') || el;

  /* ---------- las animaciones ---------- */
  const A = {
    hecho(el) {   // ✅ Objetivo completado
      const {x, y} = centro(el), card = tarjetaDe(el);
      clase(card, 'fx-holo', 1300, {'--fxc': VERDE}); cerrojo(card, VERDE);
      reticula(x, y, VERDE, 30); onda(x, y, VERDE, 10, 80); setTimeout(() => onda(x, y, AZUL, 6, 120, 40), 140);
      esquirlas(x, y, [VERDE, AZUL, ORO, BLANCO], 30);
      tele(x, y, 'Objetivo completado', '+1 · Progreso actualizado', VERDE);
    },
    deshacer(el) {   // ↩ Revertir
      const {x, y} = centro(el), card = tarjetaDe(el);
      clase(card, 'fx-apagar', 850); soltar([pieza(x, y, {dibujo: D.aro, c: ORO, r: 40, crece: -36, vida: 24})]);
      tele(x, y, 'Revertido', 'Estado anterior restaurado', ORO, 1300);
    },
    crear(el) {   // 📄 Fabricando archivo
      const {x, y} = centro(el), card = tarjetaDe(el);
      clase(card, 'fx-holo', 1300, {'--fxc': AZUL});
      soltar(Array.from({length: 22}, (_, i) => {   // hexágonos que llegan de fuera y se ensamblan en el botón
        const ang = (i / 22) * Math.PI * 2, d = 110 + Math.random() * 60, px = x + Math.cos(ang) * d, py = y + Math.sin(ang) * d;
        return pieza(px, py, {vx: (x - px) / 24, vy: (y - py) / 24, vg: .15, c: i % 2 ? AZUL : AZUL2, r: 5, lleno: true, vida: 24});
      }));
      setTimeout(() => { soltar([pieza(x, y, {dibujo: D.reactor, r: 22, vida: 46, vg: .02})]); onda(x, y, AZUL, 6, 60); }, 380);
      setTimeout(() => tele(x, y, 'Fabricando archivo', 'Plantilla lista · abriendo', AZUL), 300);
    },
    vscode(el) {   // 🚀 Disparo de repulsor
      const {x, y} = centro(el), ang = -Math.atan2(y, innerWidth - x);
      soltar([pieza(x, y, {dibujo: D.rayo, c: AZUL2, r: 7, largo: Math.hypot(innerWidth - x, y) + 40, giro: ang, vida: 26, brillo: 26})]);
      onda(x, y, AZUL, 4, 40, 22); datos(x, y, AZUL, 10);
      tele(x, y, 'Repulsor → VS Code', 'Abriendo el editor', AZUL2, 1300);
    },
    pestana(panelEl) {   // 🃏 Despliegue holográfico
      if (!panelEl) return;
      panelEl.querySelectorAll('.item, .sec, .card, .mini > span').forEach((h, i) => { if (i < 40) { h.style.setProperty('--i', i); clase(h, 'fx-entra-1', 900 + i * 55); } });
      const t = panelEl.querySelector('h2, .uhead, .head') || panelEl; cerrojo(t, AZUL);
    },
    tema(el) { const {x, y} = centro(el); reticula(x, y, AZUL, 26, 40); onda(x, y, AZUL, 6, 200, 40); },   // 🌗 Cambio de modo (ver abajo)
    navegar() {   // 💫 Escáner de carga
      let h = document.querySelector('.fx-hilo');
      if (!h) { h = document.createElement('div'); h.className = 'fx-hilo'; document.body.appendChild(h); }
      h.style.opacity = 1; h.style.width = '0';
      requestAnimationFrame(() => { h.style.width = '85%'; });
    },
    pdf(el) {   // 📖 Proyección de documento
      const {x, y} = centro(el);
      soltar([0, 1, 2].map(i => pieza(x, y, {dibujo: D.hoja, c: AZUL, r: 10 + i * 3, vx: 1.5 + i * 1.3, vy: -1.6 - i * .9, vg: .02 * (i - 1), giro: -.15 + i * .12, vida: 40 + i * 6})));
      reticula(x, y, AZUL, 22, 40);
      tele(x, y, 'Proyectando documento', 'Archivo PDF · descifrando', AZUL, 1400);
    },
    probarBien(el) {   // ✅ Diagnóstico superado
      const t = el || document.querySelector('main');
      clase(t, 'fx-holo', 1300, {'--fxc': VERDE}); cerrojo(t, VERDE);
      const {x, y} = centro(t.querySelector('h3, b, .res, .est') || t);
      onda(x, y, VERDE, 8, 90); esquirlas(x, y, [VERDE, AZUL, BLANCO], 18, 6);
      tele(x, y, 'Diagnóstico superado', 'Todos los sistemas en verde', VERDE);
    },
    probarMal(el) {   // ❌ Alerta de sistema
      const t = el || document.querySelector('main');
      clase(t, 'fx-alerta', 1400); clase(t.querySelector('h3, b, .res, pre, .errs') || t, 'fx-glitch', 1600); cerrojo(t, ROJO);
      const {x, y} = centro(t); datos(x, y, ROJO, 18);
      tele(x, y, '⚠ Alerta de sistema', 'Fallo detectado · revisa el error', ROJO, 1900);
    },
    radar(el) {   // 📡 Escaneo de código (devuelve una función para pararlo)
      const {x, y} = centro(el || document.body);
      const p = pieza(x, y, {dibujo: D.radar, r: 90, vida: 100000, brillo: 10});
      const blips = Array.from({length: 5}, (_, i) => pieza(x + Math.cos(i * 1.7) * (30 + i * 11), y + Math.sin(i * 1.7) * (30 + i * 11), {dibujo: D.blip, c: i % 2 ? ORO : AZUL, r: 3, vida: 100000}));
      soltar([p, ...blips]);
      tele(x + 70, y - 40, 'Escaneando código', NOMBRE + ' analizando…', AZUL, 2200);
      return () => { [p, ...blips].forEach(b => { b.vida = b.t + 16; }); };
    },
    hallazgos(cont) {   // 🔎 Informe de J.A.R.V.I.S.
      if (!cont) return;
      [...cont.children].forEach((h, i) => { h.style.setProperty('--i', i); clase(h, 'fx-entra-1', 1000 + i * 55); });
      cerrojo(cont, AZUL);
    },
    tarjetaVuelta(el) { clase(el, 'fx-vuelta', 650); const {x, y} = centro(el); datos(x, y, AZUL, 8); },   // 🔄 Giro holográfico
    tarjetaBien(el) {   // 💚 Confirmado
      const {x, y} = centro(el); clase(el, 'fx-va-bien', 560); onda(x, y, VERDE, 10, 90, 26); datos(x + 50, y, VERDE, 12);
      tele(x, y, 'Confirmado', 'Memoria reforzada', VERDE, 1100);
    },
    tarjetaMal(el) {   // 💔 Reintentar
      const {x, y} = centro(el); clase(el, 'fx-va-mal', 850); datos(x, y, ROJO, 10);
      tele(x, y, 'Reintentar', 'Vuelve al final del mazo', ROJO, 1100);
    },
    tarjetasFin(el) {   // 🌠 Misión cumplida
      const W = innerWidth, H = innerHeight;
      soltar(Array.from({length: 46}, (_, i) => pieza(Math.random() * W, H + 20, {vy: -(3 + Math.random() * 5), vx: (Math.random() - .5) * 1.5, roce: .995, vg: .05,
        c: [AZUL, ORO, VERDE, BLANCO][i % 4], r: 3 + Math.random() * 7, lleno: i % 2 === 0, vida: 120 + Math.random() * 40})));
      const {x, y} = el ? centro(el) : {x: W / 2, y: H / 2};
      soltar([pieza(x, y, {dibujo: D.reactor, r: 36, vida: 70, c: ORO, vg: .03})]); onda(x, y, ORO, 20, 220, 50);
      panel('🛡', 'Misión cumplida', NOMBRE + ' · ' + hora(), ORO);
    },
    guardado(el) { clase(el, 'fx-datos', 1000); },   // ✒️ Copia de seguridad
    sello(el) {   // 🔖 Proyección del veredicto
      clase(el, 'fx-proyecta', 1100); setTimeout(() => cerrojo(el, AZUL), 250);
    },
    cifras() { document.querySelectorAll('.stats .stat b, .cifras b, .fc .big b, .fnums b').forEach(b => contar(b)); },   // 🔢 Descifrado
    barras() {   // 📊 Carga de energía
      document.querySelectorAll('.fbar i, .prog .bar i, .pbar i, [data-fx-barra]').forEach((b, i) => { b.style.animationDelay = i * 70 + 'ms'; clase(b, 'fx-llena', 1500 + i * 70); });
    },
    racha(el) { if (el) el.classList.add('fx-reactor'); },   // 🔥 Reactor de la racha
    logro(el) {   // 🏆 Logro desbloqueado
      clase(el, 'fx-insignia', 1800);
      setTimeout(() => {
        const {x, y} = centro(el); cerrojo(el, ORO); reticula(x, y, ORO, 34);
        esquirlas(x, y, [ORO, '#ffd166', ROJO, BLANCO], 26, 7); onda(x, y, ORO, 10, 110);
        tele(x, y, 'Logro desbloqueado', el.textContent.trim().slice(0, 34), ORO, 1900);
      }, 420);
    },
    moodle(el) {   // 🔑 Enlace establecido
      const {x, y} = centro(el); reticula(x, y, VERDE, 22, 50); onda(x, y, VERDE, 8, 60); setTimeout(() => onda(x, y, VERDE, 8, 100), 180);
      panel('🔑', 'Enlace con Moodle establecido', NOMBRE + ' · ' + hora(), VERDE);
    },
    async foco(el, d) {   // 🎯 Protocolo de foco
      const o = document.createElement('div'); o.className = 'fx-cuenta';
      o.innerHTML = '<div class="rx"><b></b><small>PROTOCOLO DE FOCO</small></div>'; document.body.appendChild(o);
      const b = o.querySelector('b');
      for (const n of ['3', '2', '1', '◉']) { b.textContent = n; b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; await espera(650); }
      o.querySelector('small').textContent = 'FOCO ACTIVADO'; await espera(350);
      o.style.transition = 'opacity .35s'; o.style.opacity = 0; setTimeout(() => o.remove(), 360);
    },
    focoFin(el) { A.tarjetasFin(el); panel('🏁', 'Sesión de foco completada', NOMBRE + ' · ' + hora(), ORO); },   // 🏁 Protocolo completado
  };

  // Descripciones (para animaciones.php)
  const lista = [
    ['hecho', '✅ Objetivo completado', 'Al marcar un ejercicio o tarea como hecho', 'Unos corchetes de fijación encuadran la tarjeta, que brilla en verde con un barrido de escáner. En el botón aparece una retícula giratoria, salen dos ondas y una explosión de hexágonos, y J.A.R.V.I.S. teclea «OBJETIVO COMPLETADO · +1».'],
    ['deshacer', '↩ Revertido', 'Al desmarcar algo que tenías hecho', 'La tarjeta parpadea en gris como un sistema que se apaga, un anillo dorado se cierra sobre el botón y sale «REVERTIDO · Estado anterior restaurado».'],
    ['crear', '📄 Fabricando archivo', 'Al pulsar «＋ Crear archivo»', 'Como en el taller de Tony: 22 hexágonos llegan en círculo y se ensamblan en el botón, un reactor arc se carga alrededor y la tarjeta se escanea. Telemetría: «FABRICANDO ARCHIVO».'],
    ['vscode', '🚀 Disparo de repulsor', 'Al abrir cualquier archivo o carpeta en VS Code', 'Del botón sale un rayo de repulsor azul hacia la esquina de arriba, con onda y chispas de datos: «REPULSOR → VS CODE».'],
    ['pestana', '🃏 Despliegue holográfico', 'Al cambiar de unidad o pestaña', 'Las tarjetas se proyectan una a una de arriba abajo, brillando y parpadeando como hologramas, y unos corchetes encuadran la unidad.'],
    ['tema', '🌗 Cambio de modo', 'Al cambiar entre tema claro y oscuro (🌓)', 'El tema nuevo se abre en círculo desde el botón y a la vez sale una retícula con una onda que cruza la pantalla.'],
    ['navegar', '💫 Escáner de carga', 'Al ir a otra página de la web', 'Arriba corre una barra segmentada azul con un punto de luz al frente y el texto «J.A.R.V.I.S. · CARGANDO».'],
    ['pdf', '📖 Proyección de documento', 'Al abrir un PDF', 'Tres hojas holográficas salen flotando del botón dentro de una retícula: «PROYECTANDO DOCUMENTO».'],
    ['probarBien', '✅ Diagnóstico superado', '🧪 Probar: cuando una prueba sale bien', 'Corchetes y escáner verde sobre el resultado, onda y hexágonos: «DIAGNÓSTICO SUPERADO · Todos los sistemas en verde».'],
    ['probarMal', '❌ Alerta de sistema', '🧪 Probar: cuando falla o hay un error de PHP', 'El resultado tiembla con un brillo rojo de alarma, el error hace «glitch» y salen datos rojos: «⚠ ALERTA DE SISTEMA».'],
    ['radar', '📡 Escaneo de código', '🔍 Revisar: mientras analiza tu código', 'Un radar de Stark con anillos, ejes y barrido giratorio, con puntos azules y dorados parpadeando: «ESCANEANDO CÓDIGO».'],
    ['hallazgos', '🔎 Informe de J.A.R.V.I.S.', '🔍 Revisar: al salir los resultados', 'Cada hallazgo se proyecta como holograma uno detrás de otro, dentro de unos corchetes de fijación.'],
    ['tarjetaVuelta', '🔄 Giro holográfico', '🃏 Tarjetas: al pulsar «Mostrar respuesta»', 'La tarjeta gira en 3D con un destello azul y suelta datos.'],
    ['tarjetaBien', '💚 Confirmado', '🃏 Tarjetas: al responder Bien o Fácil', 'La tarjeta se ilumina en verde y se desintegra hacia la derecha como un holograma: «CONFIRMADO · Memoria reforzada».'],
    ['tarjetaMal', '💔 Reintentar', '🃏 Tarjetas: al responder «Otra vez»', 'Tiembla en rojo y se corta en franjas, como una señal que se pierde: «REINTENTAR».'],
    ['tarjetasFin', '🌠 Misión cumplida', '🃏 Tarjetas: al terminar las de hoy', 'Suben hexágonos de colores desde abajo, se carga un reactor dorado con una onda enorme y aparece el panel «🛡 MISIÓN CUMPLIDA».'],
    ['guardado', '✒️ Copia de seguridad', '📝 Mis apuntes: cada vez que se guardan', 'Bajo «Guardado» corre una línea de datos azul que brilla y se desvanece.'],
    ['sello', '🔖 Proyección del veredicto', '¿Me da tiempo?: el veredicto', 'El veredicto se proyecta como un holograma: aparece como una línea, se despliega, parpadea dos veces y lo encuadran unos corchetes.'],
    ['cifras', '🔢 Descifrado', 'Las cifras grandes de Inicio, DWES, asignaturas, Faltas y Mi semana', 'Los números salen en fuente de terminal, con dígitos al azar que se van fijando uno a uno, como si J.A.R.V.I.S. los descifrara.'],
    ['barras', '📊 Carga de energía', 'Las barras de faltas y de progreso', 'Las barras se cargan segmentadas como una batería, una detrás de otra, con un destello al empezar.'],
    ['racha', '🔥 Reactor de la racha', 'Mi semana: tu racha de días', 'Detrás del número de la racha late un reactor arc azul que gira despacio.'],
    ['logro', '🏆 Logro desbloqueado', 'Mi semana: la primera vez que ves un logro conseguido', 'La insignia gira desde atrás con brillo dorado Iron Man, le pasa un reflejo, la fija una retícula dorada y explotan hexágonos rojos y dorados: «LOGRO DESBLOQUEADO».'],
    ['moodle', '🔑 Enlace establecido', 'Cuando la app vuelve a conectar con Moodle (puntito 🟢)', 'Una retícula verde y dos ondas salen del botón 🔄 Moodle y aparece el panel «🔑 ENLACE CON MOODLE ESTABLECIDO».'],
    ['foco', '🎯 Protocolo de foco', 'Modo foco: al empezar una sesión', 'La pantalla se oscurece con líneas de escáner, dos anillos giran en sentidos contrarios y la cuenta 3, 2, 1, ◉ sale en fuente de terminal: «PROTOCOLO DE FOCO» → «FOCO ACTIVADO».'],
    ['focoFin', '🏁 Protocolo completado', 'Modo foco: al acabar el tiempo', 'Hexágonos que suben, reactor dorado y el panel «🏁 SESIÓN DE FOCO COMPLETADA».'],
    ['sincro', '🛰 Sincronización Iron Man', '🔄 Moodle, iPasen y ⇅ GitHub', 'Pantalla de sincronización con anillos, escaneo y datos, distinta para cada servicio.'],
  ];

  function play(nombre, el, datosExtra) {
    colores();
    if (sobrio()) return () => {};
    if (nombre === 'sincro') { if (window.HUD && HUD.sincro) return HUD.sincro((datosExtra && datosExtra.tipo) || 'moodle'); return; }
    const f = A[nombre];
    if (!f) return;
    try { return f(el || document.body, datosExtra); } catch (e) { console.warn('FX', nombre, e); }
  }
  colores(); addEventListener('estilo', () => setTimeout(colores, 50));   // al cambiar de estilo (🎨)
  window.FX = {play, lista, sobrio};

  /* ---------- enganches automáticos ---------- */
  // ✅ / ↩ Marcar hecho y ＋ Crear archivo: se anima y luego se envía el formulario
  document.addEventListener('submit', ev => {
    const f = ev.target, acc = f.querySelector('input[name="accion"]');
    if (!acc || sobrio() || f.dataset.fxEnviado) return;
    const v = acc.value, b = ev.submitter || f.querySelector('button, [type=submit]');
    let nombre = null;
    if (v === 'hecho') nombre = ((b && b.classList.contains('marked')) || !!f.closest('.task.done')) ? 'deshacer' : 'hecho';
    else if (v === 'crear') nombre = 'crear';
    if (!nombre) return;
    ev.preventDefault();
    play(nombre, b || f);
    f.dataset.fxEnviado = 1;
    setTimeout(() => {
      if (b && b.name) { const h = document.createElement('input'); h.type = 'hidden'; h.name = b.name; h.value = b.value; f.appendChild(h); }
      HTMLFormElement.prototype.submit.call(f);
    }, nombre === 'deshacer' ? 450 : 750);
  }, true);

  // 🚀 VS Code · 📖 PDF · 💫 navegar · 🃏 pestañas
  document.addEventListener('click', ev => {
    if (sobrio() || ev.defaultPrevented && !ev.target.closest('a[href^="vscode:"], [data-vscode]')) return;
    const a = ev.target.closest('a, button');
    if (!a || a.closest('.fxc')) return;
    const href = a.getAttribute('href') || '';
    if (/^vscode:/i.test(href) || a.matches('[data-vscode], .vsc, [data-vsc]') || (/VS Code/.test(a.textContent) && a.tagName === 'A')) return play('vscode', a);
    if (/\.pdf(#|$|\?)/i.test(href) || a.matches('.pdf')) return play('pdf', a);
    const tab = a.closest('nav.tabs a[data-tab], nav.tabs a[href^="#"]');
    if (tab) {
      const id = (tab.dataset.tab || tab.getAttribute('href') || '').replace('#', '');
      setTimeout(() => play('pestana', document.getElementById(id)), 30);
      return;
    }
    if (a.tagName === 'A' && href && !href.startsWith('#') && a.target !== '_blank' && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey) {
      try { const u = new URL(href, location.href); if (u.origin === location.origin && u.pathname !== location.pathname) play('navegar', a); } catch (e) {}
    }
  });

  // 🌗 Cambio de modo: el tema nuevo se abre en círculo desde el botón (View Transitions) + retícula
  document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-tema]');
    if (!b || sobrio() || !document.startViewTransition || b.dataset.fxTema) return;
    ev.stopImmediatePropagation(); ev.preventDefault();
    const {x, y} = centro(b), r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const t = document.startViewTransition(() => { b.dataset.fxTema = 1; b.click(); delete b.dataset.fxTema; });
    t.ready.then(() => document.documentElement.animate({clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`]},
      {duration: 700, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)'})).catch(() => {});
    t.finished.then(() => play('tema', b)).catch(() => {});
  }, true);

  // 🔑 Moodle: cuando el puntito pasa a verde
  new MutationObserver(ms => ms.forEach(m => {
    if (m.attributeName === 'data-conectado' && m.target.dataset.conectado === 'si' && m.oldValue !== 'si') {
      let ya = false; try { ya = sessionStorage.getItem('fx-moodle') === '1'; sessionStorage.setItem('fx-moodle', '1'); } catch (e) {}
      if (!ya || m.oldValue === 'no') play('moodle', m.target);
    }
  })).observe(document.documentElement, {subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ['data-conectado']});

  // Al cargar la página: 🔢 cifras, 📊 barras, 🔖 veredicto, 🔥 racha, 🏆 logros nuevos
  function alCargar() {
    if (sobrio()) return;
    play('cifras'); play('barras');
    document.querySelectorAll('.veredicto .big').forEach(b => play('sello', b));
    document.querySelectorAll('.cifras > div').forEach(d => { const b = d.querySelector('b'); if (b && /racha/.test(d.textContent) && parseInt(b.textContent) > 0) play('racha', b); });
    let vistos = [];
    try { vistos = JSON.parse(localStorage.getItem('fx-logros') || '[]'); } catch (e) {}
    const nuevos = [...document.querySelectorAll('.logros .lg.ok')].filter(l => !vistos.includes(l.textContent.trim()));
    nuevos.slice(0, 4).forEach((l, i) => setTimeout(() => play('logro', l), 500 + i * 650));
    if (nuevos.length) try { localStorage.setItem('fx-logros', JSON.stringify(vistos.concat(nuevos.map(l => l.textContent.trim())))); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', alCargar); else alCargar();
  addEventListener('pageshow', e => { if (e.persisted) { const h = document.querySelector('.fx-hilo'); if (h) h.remove(); } });
})();
