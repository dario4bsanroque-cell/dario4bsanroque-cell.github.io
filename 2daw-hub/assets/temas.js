/*
 * 🎨 Estilos de la web: J.A.R.V.I.S. (el de siempre), GTA VI · Leonida y Sevilla FC.
 *   - El estilo se guarda en el navegador (localStorage «estilo») y en una cookie (la lee el panel de la barra de tareas).
 *   - La clase html.estilo-gta / html.estilo-sevilla la pone ya el <head> (tema_html) para que no parpadee.
 *   - Cada estilo tiene su cinemática de entrada, su transición al cambiar y sus colores para los efectos (fx.js, hud.js).
 * También pone los efectos de scroll comunes: parallax de la cabecera, barra de cristal y aparición en cascada.
 * Respeta «efectos sobrios» y «reducir movimiento».
 */
(function () {
  if (window.ESTILO) return;
  const H = document.documentElement;
  const ESTILOS = {
    jarvis: {nombre: 'J.A.R.V.I.S.', icono: '🛡️', desc: 'El de siempre: cabina de Tony Stark, azul reactor', muestra: ['#050812', '#4fe3ff', '#7089ff']},
    gta: {nombre: 'GTA VI · Leonida', icono: '🌴', desc: 'Atardecer en Florida: sol, palmeras y neón', muestra: ['#2a1450', '#ff6fae', '#ffb36b']},
    sevilla: {nombre: 'Sevilla FC', icono: '⚪', desc: 'Blanco y rojo, franjas y letra de estadio', muestra: ['#ffffff', '#d8001d', '#121212']},
  };
  const actual = () => H.classList.contains('estilo-gta') ? 'gta' : H.classList.contains('estilo-sevilla') ? 'sevilla' : 'jarvis';
  const sobrio = () => { try { if (localStorage.getItem('efectos') === 'sobrio') return true; } catch (e) {} return matchMedia('(prefers-reduced-motion: reduce)').matches; };

  function guardar(e) {
    try { localStorage.setItem('estilo', e); } catch (x) {}
    document.cookie = 'estilo=' + e + ';path=/;max-age=31536000;SameSite=Lax';
  }
  // 🖼️ Imágenes propias del tema (RECURSOS/temas/<tema>/: fondo, escudo, personaje, intro) → clases con-* y variables --img-*
  const SLOTS = ['fondo', 'escudo', 'personaje', 'intro'];
  function imagenes(e) {
    const I = Object.assign({}, (window.TEMA_IMG || {})[e] || {});
    if (I.personajes && I.personajes.length) I.personaje = I.personajes[Math.floor(Math.random() * I.personajes.length)];   // un jugador distinto cada vez
    SLOTS.forEach(k => {
      H.classList.toggle('con-' + k, !!I[k]);
      if (I[k]) H.style.setProperty('--img-' + k, 'url("' + I[k] + '")'); else H.style.removeProperty('--img-' + k);
    });
    const pon = () => {
      const hero = document.querySelector('.hero'), h1 = hero && hero.querySelector('h1');
      if (!hero) return;
      let es = hero.querySelector('.t-escudo'), pe = hero.querySelector('.t-personaje');
      if (I.escudo) {
        if (!es && h1) { es = document.createElement('img'); es.className = 't-escudo'; es.alt = ''; h1.parentNode.insertBefore(es, h1); }
        if (es) es.src = I.escudo;
      } else if (es) es.remove();
      if (I.personaje) {
        if (!pe) { pe = document.createElement('img'); pe.className = 't-personaje'; pe.alt = ''; pe.decoding = 'async'; hero.appendChild(pe); }
        pe.src = I.personaje;
      } else if (pe) pe.remove();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pon, {once: true}); else pon();
  }
  window.TEMA_IMG_DE = e => (window.TEMA_IMG || {})[e] || {};
  function aplicar(e) {
    imagenes(e);
    H.classList.remove('estilo-gta', 'estilo-sevilla');
    if (e !== 'jarvis') H.classList.add('estilo-' + e);
    // Cada estilo recuerda su propio modo claro/oscuro (☀/🌙): J.A.R.V.I.S. en «tema», los demás en «modo-gta» / «modo-sevilla»
    const t = modoDe(e);
    if (t === 'dark' || t === 'light') H.setAttribute('data-theme', t); else H.removeAttribute('data-theme');
    document.querySelectorAll('.tema-btn,[data-tema]').forEach(b => { b.hidden = false; });
    window.dispatchEvent(new CustomEvent('modo'));
    const b = document.querySelector('.est-btn');
    if (b) { b.textContent = '🎨 Estilo'; b.title = 'Estilo: ' + ESTILOS[e].nombre + ' (pulsa para cambiar)'; }
    window.dispatchEvent(new CustomEvent('estilo', {detail: e}));
  }
  // El modo claro/oscuro de cada estilo (por defecto: GTA oscuro, Sevilla claro, J.A.R.V.I.S. el del sistema)
  function claveModo(e) { return e === 'jarvis' ? 'tema' : 'modo-' + e; }
  function modoDe(e) {
    let t = null;
    try { t = localStorage.getItem(claveModo(e)); } catch (x) {}
    if (!t) t = (document.cookie.match(new RegExp('(?:^|; )modo-' + e + '=(\\w+)')) || [])[1] || null;
    if (!t && e === 'gta') t = 'dark';
    if (!t && e === 'sevilla') t = 'light';
    return t;
  }
  function guardarModo(e, t) {
    try { localStorage.setItem(claveModo(e), t); } catch (x) {}
    document.cookie = 'modo-' + e + '=' + t + ';path=/;max-age=31536000';
  }
  // ---------- 🎬 Transición al cambiar de estilo: una cortinilla propia de cada uno (≈1,8 s) ----------
  //   1) tapa la pantalla con la entrada del estilo nuevo · 2) a mitad, cambia la web por debajo · 3) se abre y deja ver el estilo nuevo
  const PALMA = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 160'%3E%3Cg fill='%23140c26'%3E%3Cpath d='M64 160 Q60 100 46 52' stroke='%23140c26' stroke-width='6' fill='none' stroke-linecap='round'/%3E%3Cpath d='M46 52 Q26 28 0 52 Q26 38 46 52Z'/%3E%3Cpath d='M46 52 Q44 16 16 30 Q44 24 46 52Z'/%3E%3Cpath d='M46 52 Q58 18 46 24 Q58 30 46 52Z'/%3E%3Cpath d='M46 52 Q50 14 80 28 Q50 24 46 52Z'/%3E%3Cpath d='M46 52 Q66 26 100 48 Q66 36 46 52Z'/%3E%3Cpath d='M46 52 Q74 44 92 80 Q72 54 46 52Z'/%3E%3Cpath d='M46 52 Q20 44 6 78 Q22 54 46 52Z'/%3E%3C/g%3E%3C/svg%3E\")";
  const ESCENAS = {
    jarvis: () => '<div class="tr-mitad a"></div><div class="tr-mitad b"></div><div class="tr-hex"></div><div class="tr-scan"></div>' +
      '<div class="tr-centro"><svg viewBox="0 0 200 200"><circle class="r1" cx="100" cy="100" r="92"/><circle class="r2" cx="100" cy="100" r="76"/><circle class="r3" cx="100" cy="100" r="60"/>' +
      '<path class="r4" d="M100 34 L157 67 L157 133 L100 166 L43 133 L43 67Z"/></svg><b>J.A.R.V.I.S.</b></div>' +
      '<div class="tr-texto"><strong>CARGANDO INTERFAZ</strong><i><u></u></i><small>PROTOCOLO STARK · MÓDULOS 07/07</small></div>',
    gta: () => '<div class="tr-banda a"></div><div class="tr-banda b"></div><div class="tr-cielo"><div class="tr-sol"></div>' +
      '<div class="tr-palma p1"></div><div class="tr-palma p2"></div><div class="tr-palma p3"></div><div class="tr-mar"></div></div>' +
      '<div class="tr-titulo"><b>LEONIDA</b><small>VICE CITY · BIENVENIDO</small></div>',
    sevilla: tr => {   // rejilla de azulejos que se voltean en ola diagonal
      const lado = Math.max(70, Math.min(120, innerWidth / 14)), cols = Math.ceil(innerWidth / lado), filas = Math.ceil(innerHeight / lado);
      tr.style.setProperty('--cols', cols);
      let h = '';
      for (let y = 0; y < filas; y++) for (let x = 0; x < cols; x++) h += '<i class="tr-az" style="--d:' + ((x + y) * 22) + ';--d2:' + ((cols - x + y) * 14) + '"></i>';
      const es = (window.TEMA_IMG_DE ? TEMA_IMG_DE('sevilla') : {}).escudo;
      return h + '<div class="tr-placa">' + (es ? '<img class="tr-escudo" alt="" src="' + es + '">' : '') + '<b>SEVILLA FC</b><i></i><small>NUNCA SE RINDE</small></div>';
    },
  };
  // Sonido corto sintetizado de cada estilo (sin archivos); calla con «efectos sobrios»
  let ctxAudio = null;
  function sonar(e) {
    try {
      ctxAudio = ctxAudio || new (window.AudioContext || window.webkitAudioContext)();
      const c = ctxAudio, t = c.currentTime, sal = c.createGain(); sal.gain.value = .16; sal.connect(c.destination);
      // barrido de aire (ruido filtrado) común a los tres
      const n = c.createBuffer(1, c.sampleRate * 1.2, c.sampleRate), d = n.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      const ru = c.createBufferSource(), fi = c.createBiquadFilter(), gr = c.createGain();
      ru.buffer = n; fi.type = 'bandpass'; fi.Q.value = 1.2; fi.frequency.setValueAtTime(300, t); fi.frequency.exponentialRampToValueAtTime(3200, t + .7); fi.frequency.exponentialRampToValueAtTime(500, t + 1.2);
      gr.gain.setValueAtTime(0, t); gr.gain.linearRampToValueAtTime(.7, t + .35); gr.gain.linearRampToValueAtTime(0, t + 1.2);
      ru.connect(fi); fi.connect(gr); gr.connect(sal); ru.start(t); ru.stop(t + 1.2);
      const tono = (f, ini, dur, tipo, vol) => {
        const o = c.createOscillator(), g = c.createGain(); o.type = tipo || 'sine'; o.frequency.setValueAtTime(f, t + ini);
        g.gain.setValueAtTime(0, t + ini); g.gain.linearRampToValueAtTime(vol || .35, t + ini + .03); g.gain.exponentialRampToValueAtTime(.001, t + ini + dur);
        o.connect(g); g.connect(sal); o.start(t + ini); o.stop(t + ini + dur + .05); return o;
      };
      if (e === 'jarvis') { [523, 784, 1047, 1568].forEach((f, i) => tono(f, .55 + i * .09, .5, 'sine', .22)); tono(110, .5, .9, 'triangle', .3); }
      if (e === 'gta') { [220, 277, 330, 415].forEach(f => tono(f, .5, 1.1, 'sawtooth', .07)); tono(55, .5, 1, 'sine', .45); }
      if (e === 'sevilla') { const o = tono(2900, .45, .35, 'square', .05); o.frequency.setValueAtTime(3300, t + .6); [0, .16, .32].forEach(x => tono(70, .9 + x, .25, 'sine', .7)); }
    } catch (x) {}
  }
  function poner(e, desde) {
    if (!ESTILOS[e] || e === actual()) return;
    guardar(e);
    if (sobrio()) return aplicar(e);
    document.querySelectorAll('.est-tr').forEach(x => x.remove());
    const tr = document.createElement('div');
    tr.className = 'est-tr ' + e;
    tr.setAttribute('aria-hidden', 'true');
    const r = desde ? desde.getBoundingClientRect() : {left: innerWidth / 2, top: 0, width: 0, height: 0};
    tr.style.setProperty('--ox', (r.left + r.width / 2) + 'px'); tr.style.setProperty('--oy', (r.top + r.height / 2) + 'px');
    tr.style.setProperty('--palma', PALMA);
    tr.innerHTML = ESCENAS[e](tr);
    document.body.appendChild(tr);
    let voz = true; try { voz = localStorage.getItem('voz') !== 'no'; } catch (x) {}
    if (voz) sonar(e);
    if (e === 'jarvis' && window.HUD && HUD.descifrar) setTimeout(() => HUD.descifrar(tr.querySelector('.tr-centro b'), 'J.A.R.V.I.S.', 600), 250);
    setTimeout(() => { aplicar(e); scroll(); tr.classList.add('abre'); }, 1000);   // con la pantalla tapada
    setTimeout(() => tr.remove(), 1900);
  }

  // ---------- Selector 🎨 ----------
  function selector() {
    const sw = document.querySelector('.switch');
    if (!sw || sw.querySelector('.est-btn')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'est-btn tema-btn-est'; b.setAttribute('aria-haspopup', 'true');
    const pop = document.createElement('div');
    pop.className = 'est-pop'; pop.hidden = true; pop.setAttribute('role', 'menu');
    pop.innerHTML = '<b>Estilo de la web</b>' + Object.entries(ESTILOS).map(([k, x]) =>
      `<button type="button" role="menuitemradio" data-est="${k}"><span class="est-m" style="background:linear-gradient(135deg,${x.muestra[0]} 0 45%,${x.muestra[1]} 45% 75%,${x.muestra[2]} 75%)"></span><span><strong>${x.icono} ${x.nombre}</strong><small>${x.desc}</small></span></button>`).join('');
    const marca = () => pop.querySelectorAll('[data-est]').forEach(x => x.setAttribute('aria-checked', x.dataset.est === actual()));
    b.addEventListener('click', ev => { ev.stopPropagation(); marca(); pop.hidden = !pop.hidden; const r = b.getBoundingClientRect(); pop.style.top = (r.bottom + 8) + 'px'; pop.style.left = Math.max(8, Math.min(r.left, innerWidth - 300)) + 'px'; });
    pop.addEventListener('click', ev => { const x = ev.target.closest('[data-est]'); if (x) { pop.hidden = true; poner(x.dataset.est, b); } });
    document.addEventListener('click', ev => { if (!pop.hidden && !pop.contains(ev.target)) pop.hidden = true; });
    addEventListener('keydown', ev => { if (ev.key === 'Escape') pop.hidden = true; });
    const tema = sw.querySelector('.tema-btn');
    tema && tema.parentNode === sw ? sw.insertBefore(b, tema) : sw.appendChild(b);
    document.body.appendChild(pop);
    const st = document.createElement('style');
    st.textContent = `.switch .est-btn{border:1px solid var(--line);cursor:pointer;font-size:14px;line-height:1;padding:6px 10px;border-radius:8px;background:var(--velo,rgba(255,255,255,.45));color:inherit}
.est-pop{position:fixed;z-index:260;width:290px;padding:10px;border-radius:14px;background:var(--card);color:var(--text);border:1px solid var(--line);box-shadow:0 24px 60px rgba(0,0,0,.35);animation:estPop .18s cubic-bezier(.2,.8,.2,1)}
.est-pop>b{display:block;font-size:12px;color:var(--muted);margin:2px 4px 8px;font-weight:600}
.est-pop button{display:flex;gap:10px;align-items:center;width:100%;text-align:left;padding:8px;border:1px solid transparent;border-radius:10px;background:none;color:inherit;font:inherit;cursor:pointer}
.est-pop button:hover{background:var(--chip)}.est-pop button[aria-checked="true"]{border-color:var(--glow,var(--accent))}
.est-m{flex:none;width:42px;height:42px;border-radius:9px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}
.est-pop strong{display:block;font-size:13.5px}.est-pop small{display:block;font-size:11.5px;color:var(--muted)}
@keyframes estPop{from{opacity:0;transform:translateY(-6px) scale(.98)}}`;
    document.head.appendChild(st);
    aplicar(actual());
  }

  // ---------- Cinemática de entrada (una vez por sesión) y titular (cada página) ----------
  function cine() {
    if (sobrio()) return;
    H.classList.add('leo-entra');
    setTimeout(() => H.classList.remove('leo-entra'), 1700);
    let visto = false;
    try { visto = sessionStorage.getItem('leo-cine') === '1'; sessionStorage.setItem('leo-cine', '1'); } catch (e) {}
    if (visto) return;
    const e = actual();
    const crea = cls => { const d = document.createElement('div'); d.className = 'leo-cine ' + cls; d.setAttribute('aria-hidden', 'true'); document.body.appendChild(d); setTimeout(() => d.remove(), 1500); };
    if (e === 'gta') { crea('banda arriba'); crea('banda abajo'); }
    else if (e === 'sevilla') crea('azulejos');
    else crea('jarvis');
  }

  // ---------- Parallax de la cabecera y barra de cristal ----------
  let pend = false;
  function scroll() {
    if (pend) return; pend = true;
    requestAnimationFrame(() => {
      pend = false;
      const y = scrollY, hero = document.querySelector('.hero');
      H.classList.toggle('leo-baja', y > 40);
      if (hero && !sobrio()) {
        const h = hero.offsetHeight || 1;
        if (y < h * 1.2) { hero.style.setProperty('--par', Math.min(y, h) + 'px'); hero.style.setProperty('--parO', Math.min(1, y / h * .9).toFixed(3)); }
      }
    });
  }

  // ---------- Aparecer al entrar en pantalla ----------
  const SEL = '.unit,.caja,details.ud,.bloque>.asig,.stat,.item,.sec>h3,.bibp,.extra,.lv-p,.card,.tc,.exam,.mod';
  let io = null;
  function revelar() {
    if (sobrio() || !('IntersectionObserver' in window)) return;
    H.classList.add('leo-fx');
    io = io || new IntersectionObserver(ents => {
      let n = 0;
      ents.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.style.setProperty('--leo-d', Math.min(n++ * 55, 440) + 'ms');
        en.target.classList.add('leo-v');
        io.unobserve(en.target);
      });
    }, {rootMargin: '0px 0px -6% 0px', threshold: .08});
    document.querySelectorAll(SEL).forEach(el => {
      if (el.classList.contains('leo-r') || el.closest('.hero') || el.closest('[hidden]')) return;
      const r = el.getBoundingClientRect();
      el.classList.add('leo-r');
      if (el.matches('.unit,.caja')) el.classList.add('leo-big');
      if (r.top < innerHeight && r.bottom > 0 && r.width) { el.classList.add('leo-v'); return; }
      io.observe(el);
    });
  }

  function arranca() {
    selector();
    addEventListener('scroll', scroll, {passive: true});
    scroll();
    revelar();
    cine();
    let t = 0;
    new MutationObserver(m => {
      if (!m.some(x => [...x.addedNodes].some(n => n.nodeType === 1 && !n.classList.contains('leo-cine') && !n.classList.contains('est-tr')))) return;
      clearTimeout(t); t = setTimeout(revelar, 250);
    }).observe(document.body, {childList: true, subtree: true});
  }

  window.ESTILO = { modoDe, guardarModo, actual, poner, nombre: () => ESTILOS[actual()].nombre, lista: ESTILOS};
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', arranca) : arranca();
})();
