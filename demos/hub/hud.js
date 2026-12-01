/*
 * HUD de 2º DAW: efectos visuales compartidos (menú y todas las páginas).
 *   HUD.particulas(canvas, {color})  → red de partículas que reacciona al ratón
 *   HUD.descifrar(el, texto, ms)     → el texto aparece «descifrándose» letra a letra
 *   HUD.efectos()                    → true si los efectos están activados (no «sobrio» ni movimiento reducido)
 * Todo se para solo cuando la ventana no se ve y respeta «reducir movimiento» del sistema.
 */
(function () {
  const sobrio = () => {
    try { if (localStorage.getItem('efectos') === 'sobrio') return true; } catch (e) {}
    return matchMedia('(prefers-reduced-motion: reduce)').matches;
  };
  const leerColor = (el, v, def) => (getComputedStyle(el).getPropertyValue(v) || '').trim() || def;

  // Convierte cualquier color CSS a [r,g,b] (sirve con var(), color-mix… porque lo resuelve el navegador)
  const ctxColor = document.createElement('canvas').getContext('2d');
  function rgb(c) {
    const d = document.createElement('i');
    d.style.color = c; d.style.display = 'none';
    document.body.appendChild(d);
    const r = getComputedStyle(d).color; d.remove();
    const m = r.match(/[\d.]+/g);
    if (m && m.length >= 3 && !/color\(/.test(r)) return [+m[0], +m[1], +m[2]];
    ctxColor.fillStyle = r; ctxColor.fillRect(0, 0, 1, 1);
    const p = ctxColor.getImageData(0, 0, 1, 1).data; return [p[0], p[1], p[2]];
  }

  function particulas(cv, op) {
    op = op || {};
    if (!cv || sobrio()) { if (cv) cv.style.display = 'none'; return null; }
    const g = cv.getContext('2d');
    let W = 0, H = 0, dpr = 1, ps = [], raton = {x: -9999, y: -9999}, vivo = true, ultimo = 0;
    let c1 = [79, 227, 255], c2 = [112, 137, 255];
    function colores() {
      c1 = rgb(op.color || leerColor(document.documentElement, '--glow', '#4fe3ff'));
      c2 = rgb(op.color2 || leerColor(document.documentElement, '--c', '#7089ff'));
    }
    addEventListener('estilo', () => setTimeout(colores, 60));   // 🎨 al cambiar de estilo, las partículas también
    function medir() {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const movil = matchMedia('(pointer: coarse)').matches;
      const n = Math.min(movil ? 38 : 85, Math.round(W * H / (movil ? 22000 : 15000)));
      while (ps.length < n) ps.push({x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.4 + .5, k: Math.random()});
      ps.length = n;
    }
    function frame(t) {
      if (!vivo) return;
      requestAnimationFrame(frame);
      if (document.hidden || t - ultimo < 30) return;   // ~33 fps: de sobra y gasta poco
      ultimo = t;
      g.clearRect(0, 0, W, H);
      const D = 125;
      for (const p of ps) {
        const dx = raton.x - p.x, dy = raton.y - p.y, d2 = dx * dx + dy * dy;
        if (d2 < 180 * 180) { p.vx += dx * 0.00002; p.vy += dy * 0.00002; }   // el ratón atrae un poco
        p.x += p.vx; p.y += p.vy; p.vx *= .995; p.vy *= .995;
        if (Math.abs(p.vx) < .05) p.vx += (Math.random() - .5) * .04;
        if (Math.abs(p.vy) < .05) p.vy += (Math.random() - .5) * .04;
        if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10; if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;
      }
      for (let i = 0; i < ps.length; i++) {
        const a = ps[i];
        for (let j = i + 1; j < ps.length; j++) {
          const b = ps[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
          if (d < D * D) {
            const al = (1 - Math.sqrt(d) / D) * .32, c = a.k > .5 ? c1 : c2;
            g.strokeStyle = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + al.toFixed(3) + ')';
            g.lineWidth = .7; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
          }
        }
        const dx = a.x - raton.x, dy = a.y - raton.y, dm = dx * dx + dy * dy;
        if (dm < 170 * 170) {
          g.strokeStyle = 'rgba(' + c1[0] + ',' + c1[1] + ',' + c1[2] + ',' + ((1 - Math.sqrt(dm) / 170) * .55).toFixed(3) + ')';
          g.lineWidth = .8; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(raton.x, raton.y); g.stroke();
        }
        const c = a.k > .5 ? c1 : c2;
        g.fillStyle = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',.85)';
        g.beginPath(); g.arc(a.x, a.y, a.r, 0, 6.283); g.fill();
      }
    }
    colores(); medir();
    addEventListener('resize', medir);
    addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); raton.x = e.clientX - r.left; raton.y = e.clientY - r.top; }, {passive: true});
    document.addEventListener('pointerleave', () => { raton.x = raton.y = -9999; });
    new MutationObserver(colores).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme', 'class']});
    requestAnimationFrame(frame);
    return {parar() { vivo = false; g.clearRect(0, 0, W, H); }};
  }

  // Texto que se «descifra»: cada letra pasa por símbolos al azar hasta quedarse fija
  const SIMB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/\\|';
  function descifrar(el, texto, ms) {
    texto = texto == null ? el.textContent : texto;
    const letras = Array.from(texto);
    if (sobrio()) { el.textContent = texto; return Promise.resolve(); }
    ms = ms || 900;
    return new Promise(fin => {
      const t0 = performance.now();
      const fija = letras.map((c, i) => (i / letras.length) * ms * .75 + Math.random() * ms * .25);
      (function paso(t) {
        const dt = t - t0;
        el.textContent = letras.map((c, i) => (dt >= fija[i] || c === ' ' || /\p{Extended_Pictographic}/u.test(c)) ? c : SIMB[Math.floor(Math.random() * SIMB.length)]).join('');
        if (dt < ms) requestAnimationFrame(paso); else { el.textContent = texto; fin(); }
      })(t0);
    });
  }

  // Entrada a 2º DAW (al venir del menú). Cada estilo tiene la suya:
  //   J.A.R.V.I.S. → salto al hiperespacio con los colores de las asignaturas
  //   GTA VI       → carretera de neón hacia el sol de Leonida, con palmeras que pasan a los lados
  //   Sevilla FC   → paseo bajo una arcada de arcos apuntados (como el Alcázar) hacia la luz, con flashes de la grada
  const ENTRADA = {
    jarvis: {sub: 'Cargando módulos', dur: 1900},
    gta: {sub: 'Rumbo a Leonida', dur: 2600},
    sevilla: {sub: 'Nunca se rinde', dur: 2600},
  };
  function palmera(g, x, y, s, lado) {   // silueta de palmera (dibujo propio): tronco curvo y 7 hojas
    g.save(); g.translate(x, y); g.scale(s * lado, s);
    g.strokeStyle = '#140c26'; g.fillStyle = '#140c26'; g.lineCap = 'round';
    g.lineWidth = 9; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-8, -110, -34, -200); g.stroke();
    const hx = -34, hy = -200;
    [[-95, -10], [-75, -60], [-30, -85], [20, -80], [70, -45], [88, 15], [-70, 30]].forEach(([dx, dy]) => {
      g.beginPath(); g.moveTo(hx, hy);
      g.quadraticCurveTo(hx + dx * .5, hy + dy * .5 - 34, hx + dx, hy + dy);
      g.quadraticCurveTo(hx + dx * .5, hy + dy * .5 - 14, hx, hy); g.fill();
    });
    g.restore();
  }
  function hiperespacio(asigs) {
    if (sobrio()) return Promise.resolve();
    const est = document.documentElement.classList.contains('estilo-gta') ? 'gta' : document.documentElement.classList.contains('estilo-sevilla') ? 'sevilla' : 'jarvis';
    const E = ENTRADA[est];
    return new Promise(fin => {
      const ov = document.createElement('div');
      ov.className = 'hiper h-' + est;
      const IMG = (window.TEMA_IMG || {})[est] || {};
      ov.innerHTML = '<canvas></canvas><div class="hiper-c">' + (IMG.escudo ? '<img class="hiper-escudo" alt="" src="' + IMG.escudo + '">' : '') +
        '<div class="hiper-t">2º DAW</div>' + (est === 'sevilla' ? '<i class="hiper-orna"></i>' : '') + '<div class="hiper-s">' + E.sub + '</div><div class="hiper-m"></div></div>' +
        (est === 'gta' ? '<div class="hiper-banda a"></div><div class="hiper-banda b"></div>' : '');
      document.querySelectorAll('.leo-cine').forEach(x => x.remove());   // la entrada ya hace de telón: no encadenar dos animaciones
      document.body.appendChild(ov);
      const cv = ov.querySelector('canvas'), g = cv.getContext('2d');
      const dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cx = W / 2, cy = H / 2, R = Math.hypot(W, H) / 2;
      const t0 = performance.now(), DUR = E.dur;
      let hecho = false;
      const cerrar = () => {
        if (hecho) return; hecho = true;
        ov.classList.add('sale');
        setTimeout(() => { ov.remove(); fin(); }, est === 'jarvis' ? 420 : 620);
        removeEventListener('keydown', cerrar, true); ov.removeEventListener('pointerdown', cerrar);
      };
      addEventListener('keydown', cerrar, true); ov.addEventListener('pointerdown', cerrar);

      // --- J.A.R.V.I.S.: estrellas de colores que aceleran hasta el salto ---
      const cols = asigs.map(a => rgb(a.c)).concat([[79, 227, 255], [255, 255, 255]]);
      const st = Array.from({length: 260}, () => ({a: Math.random() * 6.283, d: Math.random() * .9 + .02, v: .004 + Math.random() * .01, c: cols[Math.floor(Math.random() * cols.length)]}));
      function jarvis(k) {
        const vel = k < .55 ? 1 + k * 6 : 4.3 + Math.pow((k - .55) / .45, 2) * 40;
        g.fillStyle = 'rgba(3,5,12,' + (k < .55 ? .35 : .22) + ')'; g.fillRect(0, 0, W, H);
        for (const s of st) {
          const d0 = s.d; s.d += s.v * vel * .35;
          if (s.d > 1.05) { s.d = .02; s.a = Math.random() * 6.283; }
          const x0 = cx + Math.cos(s.a) * d0 * R, y0 = cy + Math.sin(s.a) * d0 * R, x1 = cx + Math.cos(s.a) * s.d * R, y1 = cy + Math.sin(s.a) * s.d * R;
          g.strokeStyle = 'rgba(' + s.c[0] + ',' + s.c[1] + ',' + s.c[2] + ',' + Math.min(1, s.d * 1.6).toFixed(2) + ')';
          g.lineWidth = .6 + s.d * 2.2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
        }
        if (k > .9) { g.fillStyle = 'rgba(220,250,255,' + ((k - .9) * 6).toFixed(2) + ')'; g.fillRect(0, 0, W, H); }
      }

      // --- GTA: cielo de atardecer, sol de franjas que sube, suelo de rejilla de neón y palmeras que pasan ---
      const HZ = H * .6;
      const palmas = Array.from({length: 10}, (_, i) => ({z: 1 + i * .45, lado: i % 2 ? 1 : -1, j: Math.random() * .25}));
      let avance = 0, tPrev = t0;
      function gta(k, t) {
        const dt = Math.min(50, t - tPrev); tPrev = t;
        const vel = .5 + Math.pow(k, 2) * 4.5; avance += dt * .0012 * vel;
        const cielo = g.createLinearGradient(0, 0, 0, HZ);
        cielo.addColorStop(0, '#1b0d3a'); cielo.addColorStop(.45, '#5a2384'); cielo.addColorStop(.8, '#d9468f'); cielo.addColorStop(1, '#ff8a5c');
        g.fillStyle = cielo; g.fillRect(0, 0, W, HZ);
        // estrellas arriba
        g.fillStyle = 'rgba(255,240,250,.7)';
        for (let i = 0; i < 40; i++) { const x = (i * 97.3) % W, y = (i * 53.7) % (HZ * .45); g.fillRect(x, y, 1.5, 1.5); }
        // sol
        const rs = Math.min(W, H) * .24, sy = HZ - rs * .25 + (1 - Math.min(1, k * 1.6)) * rs * 1.1;
        g.save(); g.beginPath(); g.rect(0, 0, W, HZ); g.clip();
        const sol = g.createLinearGradient(0, sy - rs, 0, sy + rs);
        sol.addColorStop(0, '#fff2b3'); sol.addColorStop(.5, '#ffd27a'); sol.addColorStop(1, '#ff5f8f');
        g.shadowColor = 'rgba(255,170,90,.8)'; g.shadowBlur = 60;
        g.fillStyle = sol; g.beginPath(); g.arc(cx, sy, rs, 0, 6.283); g.fill(); g.shadowBlur = 0;
        for (let i = 0; i < 6; i++) {   // franjas del sol (se mueven hacia abajo)
          const yy = sy + rs * (.05 + i * .17) + ((avance * 30) % (rs * .17)), hh = 2 + i * 2.2;
          g.fillStyle = cielo; g.fillRect(cx - rs - 2, yy, rs * 2 + 4, hh);
        }
        g.restore();
        // suelo
        const suelo = g.createLinearGradient(0, HZ, 0, H); suelo.addColorStop(0, '#2a1048'); suelo.addColorStop(1, '#0c0618');
        g.fillStyle = suelo; g.fillRect(0, HZ, W, H - HZ);
        g.strokeStyle = 'rgba(255,111,174,.75)'; g.shadowColor = '#ff6fae'; g.shadowBlur = 8;
        for (let i = -14; i <= 14; i++) { g.lineWidth = 1.3; g.beginPath(); g.moveTo(cx + i * 14, HZ); g.lineTo(cx + i * W * .16, H); g.stroke(); }
        const off = avance % 1;
        for (let i = 0; i < 16; i++) {
          const p = (i + off) / 16, y = HZ + (H - HZ) * Math.pow(p, 2.3);
          g.lineWidth = .6 + p * 2; g.globalAlpha = Math.min(1, p * 2.2); g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke();
        }
        g.globalAlpha = 1; g.shadowBlur = 0;
        g.fillStyle = 'rgba(255,200,140,.9)'; g.fillRect(0, HZ - 1, W, 2);
        // palmeras: se acercan y se abren hacia los lados
        for (const pm of palmas) { pm.z -= dt * .0006 * vel; if (pm.z < .12) { pm.z += 4.5; pm.j = Math.random() * .25; } }
        palmas.sort((a, b) => b.z - a.z);
        for (const pm of palmas) {
          if (pm.z > 4) continue;
          const sc = .32 / pm.z, x = cx + pm.lado * (W * .07 + W * (.3 + pm.j) / pm.z), y = HZ + (H - HZ) * Math.min(1.4, .22 / pm.z);
          g.globalAlpha = Math.min(1, (4 - pm.z) * .8);
          palmera(g, x, y, sc * Math.min(W, H) / 260, pm.lado);
        }
        g.globalAlpha = 1;
        if (k > .88) { g.fillStyle = 'rgba(255,215,235,' + ((k - .88) * 7).toFixed(2) + ')'; g.fillRect(0, 0, W, H); }
      }

      // --- Sevilla: arcada de arcos apuntados que pasan a tu lado hacia la luz del fondo (cada arco: muro rojo con filo de oro) ---
      const arcadas = Array.from({length: 9}, (_, i) => ({z: .6 + i * .55}));
      const flashes = [];
      let pasoS = 0, tPrevS = t0;
      function arco(x0, w, ap, base) {   // arco apuntado de luz w con arranque en «ap» y suelo en «base»
        g.moveTo(x0, base); g.lineTo(x0, ap);
        g.arc(x0 + w, ap, w, Math.PI, Math.PI + Math.PI / 3);
        g.arc(x0, ap, w, -Math.PI / 3, 0);
        g.lineTo(x0 + w, base);
      }
      function sevilla(k, t) {
        const dt = Math.min(50, t - tPrevS); tPrevS = t;
        const vel = .6 + k * k * 5; pasoS += dt * .001 * vel;
        // luz cálida al fondo
        const luz = g.createRadialGradient(cx, cy, 0, cx, cy, R);
        luz.addColorStop(0, '#fff6e0'); luz.addColorStop(.12, '#f1d58a'); luz.addColorStop(.35, '#8a0a1f'); luz.addColorStop(1, '#1a0407');
        g.fillStyle = luz; g.fillRect(0, 0, W, H);
        // suelo de losas en perspectiva hacia la luz
        g.fillStyle = 'rgba(60,4,14,.55)'; g.beginPath(); g.moveTo(cx - 6, cy); g.lineTo(cx + 6, cy); g.lineTo(W * 1.4, H); g.lineTo(-W * .4, H); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(241,213,138,.25)'; g.lineWidth = 1;
        for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(cx + i * 2, cy); g.lineTo(cx + i * W * .18, H); g.stroke(); }
        const offS = pasoS % 1;
        for (let i = 0; i < 12; i++) { const p = Math.pow((i + offS) / 12, 2.2), y = cy + (H - cy) * p; g.globalAlpha = p; g.beginPath(); g.moveTo(cx - (W * .9) * p, y); g.lineTo(cx + (W * .9) * p, y); g.stroke(); }
        g.globalAlpha = 1;
        for (const ar of arcadas) { ar.z -= dt * .0011 * vel; if (ar.z < .22) ar.z += arcadas.length * .55; }
        arcadas.sort((a, b) => b.z - a.z);   // del más lejano al más cercano
        for (const ar of arcadas) {
          const s = 1 / ar.z, w = Math.min(W, H) * .5 * s, suelo = cy + Math.min(W, H) * .42 * s, ap = suelo - w * 1.25, base = H + 20;
          if (w < 4) continue;
          const lejos = Math.min(1, (ar.z - .22) / 4.4);
          const r = Math.round(200 - lejos * 150), gg = Math.round(16 - lejos * 12), b = Math.round(46 - lejos * 34);
          g.beginPath(); g.rect(-10, -10, W + 20, H + 20); arco(cx - w / 2, w, ap, base);
          g.fillStyle = 'rgb(' + r + ',' + gg + ',' + b + ')'; g.fill('evenodd');
          // azulejo: zócalo con filete de oro a la altura del arranque
          g.fillStyle = 'rgba(201,162,74,' + (.9 - lejos * .6).toFixed(2) + ')';
          g.fillRect(-10, ap + w * .02, cx - w / 2 + 10, Math.max(1, 3 * s)); g.fillRect(cx + w / 2, ap + w * .02, W, Math.max(1, 3 * s));
          g.beginPath(); arco(cx - w / 2, w, ap, base);
          g.strokeStyle = 'rgba(241,213,138,' + (1 - lejos * .7).toFixed(2) + ')'; g.lineWidth = Math.max(1, 5 * s); g.stroke();
          g.beginPath(); arco(cx - w / 2 - 10 * s, w + 20 * s, ap, base);
          g.strokeStyle = 'rgba(255,255,255,' + (.5 - lejos * .4).toFixed(2) + ')'; g.lineWidth = Math.max(.6, 1.6 * s); g.stroke();
        }
        // suelo de azulejo (franjas en perspectiva bajo el arco más cercano)
        // flashes de cámaras
        if (Math.random() < .25 + k * .8) flashes.push({x: Math.random() * W, y: Math.random() * H * .75, v: 1, r: 2 + Math.random() * 4});
        for (let i = flashes.length - 1; i >= 0; i--) {
          const f = flashes[i]; f.v -= .08; if (f.v <= 0) { flashes.splice(i, 1); continue; }
          if (Math.hypot(f.x - cx, f.y - cy) < Math.min(W, H) * .32) continue;
          g.fillStyle = 'rgba(255,250,235,' + f.v.toFixed(2) + ')'; g.shadowColor = '#fff'; g.shadowBlur = 12;
          g.beginPath(); g.arc(f.x, f.y, f.r * f.v, 0, 6.283); g.fill(); g.shadowBlur = 0;
        }
        if (k > .86) { g.fillStyle = 'rgba(255,248,230,' + ((k - .86) * 7).toFixed(2) + ')'; g.fillRect(0, 0, W, H); }
      }

      // 🖼️ Foto de la intro del tema: se escala una sola vez a un lienzo aparte y luego se pinta encima, suave, en cada fotograma (barato)
      let foto = null;
      if (IMG.intro) {
        const im = new Image();
        im.onload = () => {
          const c2 = document.createElement('canvas'); c2.width = W; c2.height = H;
          const e = Math.max(W / im.naturalWidth, H / im.naturalHeight), w2 = im.naturalWidth * e, h2 = im.naturalHeight * e;
          c2.getContext('2d').drawImage(im, (W - w2) / 2, (H - h2) / 2, w2, h2);
          foto = c2;
        };
        im.src = IMG.intro;
      }
      const pinta0 = {jarvis, gta, sevilla}[est];
      const pinta = (k, t) => { pinta0(k, t); if (foto) { g.globalAlpha = est === 'sevilla' ? .2 : est === 'gta' ? .16 : .05; g.drawImage(foto, 0, 0, W, H); g.globalAlpha = 1; } };
      (function f(t) {
        if (hecho) return;
        const k = Math.min(1, (t - t0) / DUR);
        pinta(k, t);
        if (k < 1) requestAnimationFrame(f); else cerrar();
      })(t0);
      descifrar(ov.querySelector('.hiper-t'), '2º DAW', est === 'jarvis' ? 700 : 900);
      const m = ov.querySelector('.hiper-m');
      asigs.forEach((a, i) => setTimeout(() => {
        if (hecho) return;
        const s = document.createElement('span'); s.textContent = a.k; s.style.setProperty('--c', a.c); m.appendChild(s);
      }, (est === 'jarvis' ? 380 : 650) + i * 150));
    });
  }

  // ================= Sincronización a lo Iron Man (Moodle · iPasen · GitHub) =================
  //   const s = HUD.sincro('moodle'); s.linea('texto'); s.botones([['Ver Moodle', fn]]); s.fin(true, 'Resumen', [['Ver', fn]]);
  const TIPOS = {
    moodle: {c: '#ff8a1f', c2: '#ffd08a', nombre: 'MOODLE', sub: 'Enlace con el aula virtual', icono: 'M'},
    ipasen: {c: '#2fe08a', c2: '#b6ffd9', nombre: 'iPASEN', sub: 'Lectura de faltas de asistencia', icono: 'P'},
    github: {c: '#a57dff', c2: '#e2d4ff', nombre: 'GITHUB', sub: 'Sincronización de repositorios', icono: '⇅'}
  };

  // Decoración de cada estilo en la sincronización (dibujos propios; textos: títulos y nombres)
  const BALON = '<svg class="sx-balon" viewBox="-52 -52 104 104" aria-hidden="true"><circle r="50" fill="#fff" stroke="#121212" stroke-width="3"/>' +
    '<path d="M0-16 15.2-4.9 9.4 12.9H-9.4L-15.2-4.9Z" fill="#121212"/>' +
    [0, 72, 144, 216, 288].map(a => '<g transform="rotate(' + a + ')"><path d="M0-16V-30" stroke="#121212" stroke-width="3"/><path d="M-10-44 0-50 10-44 7-33H-7Z" fill="#121212"/></g>').join('') + '</svg>';
  const DECO = {
    jarvis: '',
    gta: '<div class="sx-sol" aria-hidden="true"></div><div class="sx-palmas" aria-hidden="true"></div>' +
      '<div class="sx-cinta" aria-hidden="true"><span>VICE CITY · LEONIDA · LUCÍA &amp; JASON · GRAND THEFT AUTO VI · VICE CITY · LEONIDA · LUCÍA &amp; JASON · GRAND THEFT AUTO VI · </span></div>',
    sevilla: '<div class="sx-franjas" aria-hidden="true"></div>' +
      '<div class="sx-cinta" aria-hidden="true"><span>SEVILLA FC · DESDE 1890 · 7 UEFA EUROPA LEAGUE · 5 COPAS DEL REY · 1 LIGA · 1 SUPERCOPA DE EUROPA · 1 SUPERCOPA DE ESPAÑA · RAMÓN SÁNCHEZ-PIZJUÁN · '
      + 'NUNCA SE RINDE · QUERER ES PODER · LEYENDAS: ANTONIO PUERTA · JESÚS NAVAS · KANOUTÉ · LUIS FABIANO · DANI ALVES · REYES · PALOP · RAKITIĆ · </span></div>',
  };
  // Pasos del enlace que se ven abajo (avanzan según lo que va diciendo el registro)
  const PASOS = ['ENLACE', 'ACCESO', 'DESCARGA', 'ORDEN'];
  const PISTAS = [null, /sesi[oó]n|login|entr(a|ad)|acceso|autentic|usuario|curso/i, /descarg|archivo|pdf|zip|tarea|recurso|nuevo/i, /orden|clasific|ejercicio|cat[aá]log|guard|listo|termin/i];
  let cssPuesto = false;
  function cssSincro() {
    if (cssPuesto) return; cssPuesto = true;
    const st = document.createElement('style');
    st.textContent = `
.sx{position:fixed;inset:0;z-index:300;display:grid;place-items:center;color:#e8f6ff;font:13px/1.5 "Segoe UI Variable Text","Segoe UI",system-ui,sans-serif;
  background:radial-gradient(60% 60% at 50% 48%,color-mix(in srgb,var(--sx) 16%,rgba(3,7,16,.82)),rgba(2,4,10,.94));backdrop-filter:blur(6px) saturate(1.2);
  animation:sxIn .35s ease both;overflow:hidden}
.sx.sale{animation:sxOut .45s ease both}
@keyframes sxIn{from{opacity:0}}@keyframes sxOut{to{opacity:0;transform:scale(1.04);filter:blur(4px)}}
.sx canvas{position:absolute;inset:0;width:100%;height:100%}
.sx::before{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(255,255,255,.025) 0 1px,transparent 1px 3px);mix-blend-mode:overlay}
.sx::after{content:"";position:absolute;inset:-50%;pointer-events:none;background:linear-gradient(transparent 46%,color-mix(in srgb,var(--sx) 18%,transparent) 50%,transparent 54%);animation:sxBarrido 3.2s linear infinite}
@keyframes sxBarrido{from{transform:translateY(-30%)}to{transform:translateY(30%)}}
.sx-esq{position:absolute;width:56px;height:56px;border:2px solid var(--sx);opacity:.75;filter:drop-shadow(0 0 6px var(--sx))}
.sx-esq.a{top:22px;left:22px;border-right:0;border-bottom:0}.sx-esq.b{top:22px;right:22px;border-left:0;border-bottom:0}
.sx-esq.c{bottom:22px;left:22px;border-right:0;border-top:0}.sx-esq.d{bottom:22px;right:22px;border-left:0;border-top:0}
.sx-c{position:relative;display:grid;grid-template-columns:minmax(0,300px) 300px minmax(0,300px);gap:34px;align-items:center;width:min(1060px,94vw)}
@media (max-width:900px){.sx-c{grid-template-columns:1fr;justify-items:center;gap:16px}.sx-tel{display:none}}
.sx-tit{position:absolute;left:0;right:0;top:-96px;text-align:center}
.sx-tit h2{margin:0;font:700 26px/1.1 "Segoe UI Variable Display","Segoe UI",system-ui;letter-spacing:.28em;color:#fff;text-shadow:0 0 18px var(--sx),0 0 2px #fff}
.sx-tit p{margin:6px 0 0;letter-spacing:.32em;font-size:11px;color:var(--sx2);opacity:.85}
.sx-reactor{position:relative;width:300px;height:300px}
.sx-reactor svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.sx-reactor .g{transform-box:fill-box;transform-origin:center;fill:none;stroke:var(--sx)}
.sx-r1{stroke-width:1.5;stroke-dasharray:2 7;animation:sxGira 14s linear infinite;opacity:.8}
.sx-r2{stroke-width:7;stroke-dasharray:38 14;animation:sxGira 6s linear infinite reverse;opacity:.55;filter:drop-shadow(0 0 6px var(--sx))}
.sx-r3{stroke-width:2;stroke-dasharray:120 40 10 40;animation:sxGira 3.4s linear infinite}
.sx-r4{stroke-width:3;stroke-linecap:round;stroke-dasharray:var(--prog,22) 100;animation:sxGira 1.4s linear infinite;filter:drop-shadow(0 0 8px var(--sx))}
.sx.det .sx-r4{animation:none;transform:rotate(-90deg);transition:stroke-dasharray .5s}
.sx-r5{stroke-width:1;opacity:.35}
@keyframes sxGira{to{transform:rotate(360deg)}}
.sx-radar{position:absolute;inset:34px;border-radius:50%;background:conic-gradient(from 0deg,color-mix(in srgb,var(--sx) 55%,transparent),transparent 22%);animation:sxGira 2.4s linear infinite;mask:radial-gradient(circle,transparent 38%,#000 39%);opacity:.5}
.sx-nucleo{position:absolute;inset:104px;border-radius:50%;display:grid;place-items:center;
  background:radial-gradient(circle,#fff 0,var(--sx2) 22%,var(--sx) 48%,color-mix(in srgb,var(--sx) 30%,#000) 72%);
  box-shadow:0 0 30px var(--sx),0 0 80px color-mix(in srgb,var(--sx) 60%,transparent),inset 0 0 18px rgba(255,255,255,.6);animation:sxLatido 1.6s ease-in-out infinite}
.sx-nucleo b{font:800 34px/1 "Segoe UI Variable Display","Segoe UI",system-ui;color:#04101c;opacity:.82}
@keyframes sxLatido{50%{transform:scale(1.07);box-shadow:0 0 44px var(--sx),0 0 120px color-mix(in srgb,var(--sx) 70%,transparent),inset 0 0 18px rgba(255,255,255,.7)}}
.sx-pct{position:absolute;left:0;right:0;bottom:-34px;text-align:center;font:600 12px/1 ui-monospace,Consolas,monospace;letter-spacing:.25em;color:var(--sx2)}
.sx-log,.sx-tel{position:relative;padding:14px 16px;border:1px solid color-mix(in srgb,var(--sx) 45%,transparent);background:linear-gradient(135deg,color-mix(in srgb,var(--sx) 10%,rgba(4,10,20,.6)),rgba(4,10,20,.35));
  clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px));animation:sxPanel .6s .15s cubic-bezier(.2,.8,.2,1) both}
.sx-tel{animation-delay:.3s}
@keyframes sxPanel{from{opacity:0;transform:translateX(var(--dx,-30px));clip-path:polygon(0 0,0 0,0 100%,0 100%)}}
.sx-tel{--dx:30px}
.sx-log h4,.sx-tel h4{margin:0 0 8px;font-size:10.5px;letter-spacing:.3em;color:var(--sx);font-weight:700}
.sx-lin{font:12px/1.55 ui-monospace,"Cascadia Mono",Consolas,monospace;height:190px;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;
  mask:linear-gradient(transparent,#000 30%)}
.sx-lin div{white-space:pre-wrap;word-break:break-word;animation:sxLinea .3s ease both}
.sx-lin div i{font-style:normal;color:var(--sx);opacity:.75;margin-right:6px}
.sx-lin div.ok{color:#8cffc9}.sx-lin div.ko{color:#ff8f8f}
@keyframes sxLinea{from{opacity:0;transform:translateX(-8px)}}
.sx-cur::after{content:"▋";color:var(--sx);animation:sxCur .8s steps(1) infinite}
@keyframes sxCur{50%{opacity:0}}
.sx-tel dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:6px 12px;font:12px/1.4 ui-monospace,Consolas,monospace}
.sx-tel dt{color:color-mix(in srgb,var(--sx2) 70%,#789)}.sx-tel dd{margin:0;text-align:right;color:#fff}
.sx-barras{display:flex;gap:3px;align-items:flex-end;height:46px;margin-top:14px}
.sx-barras i{flex:1;background:linear-gradient(var(--sx2),var(--sx));opacity:.75;height:20%;transition:height .35s;border-radius:1px}
.sx-pie{position:absolute;left:0;right:0;bottom:-120px;display:flex;flex-direction:column;align-items:center;gap:12px}
.sx-res{min-height:20px;text-align:center;max-width:640px;white-space:pre-line;color:#dff3ff}
.sx-bot{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.sx-bot button{font:600 12px/1 "Segoe UI",system-ui;letter-spacing:.18em;text-transform:uppercase;color:#fff;background:color-mix(in srgb,var(--sx) 18%,rgba(4,10,20,.6));
  border:1px solid var(--sx);padding:11px 18px;cursor:pointer;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);transition:background .15s,box-shadow .15s}
.sx-bot button:hover{background:color-mix(in srgb,var(--sx) 40%,rgba(4,10,20,.6));box-shadow:0 0 18px var(--sx)}
.sx-bot button.pri{background:var(--sx);color:#04101c}
.sx-bot button:focus-visible{outline:2px solid #fff;outline-offset:3px}
.sx-x{position:absolute;top:30px;right:96px;background:none;border:0;color:var(--sx2);font:600 11px/1 "Segoe UI";letter-spacing:.2em;cursor:pointer;opacity:.7;z-index:2}
.sx-x:hover{opacity:1}
/* Final */
.sx.hecho .sx-r1,.sx.hecho .sx-r2,.sx.hecho .sx-r3,.sx.hecho .sx-r4,.sx.hecho .sx-radar{animation-duration:.5s}
.sx.hecho .sx-reactor{animation:sxCierra .9s cubic-bezier(.5,0,.2,1) both}
@keyframes sxCierra{40%{transform:scale(.86)}100%{transform:scale(1)}}
.sx-onda{position:absolute;left:50%;top:50%;width:300px;height:300px;margin:-150px 0 0 -150px;border-radius:50%;border:3px solid var(--sx2);box-shadow:0 0 40px var(--sx);pointer-events:none;animation:sxOnda 1.1s cubic-bezier(.1,.7,.3,1) forwards}
@keyframes sxOnda{from{transform:scale(.4);opacity:1}to{transform:scale(5);opacity:0}}
.sx-flash{position:absolute;inset:0;background:radial-gradient(circle,#fff,transparent 60%);pointer-events:none;animation:sxFlash .7s ease-out forwards}
@keyframes sxFlash{from{opacity:.75}to{opacity:0}}
.sx.error{--sx:#ff4d5e;--sx2:#ffb3ba}
.sx.error .sx-c{animation:sxGlitch .5s steps(2) 2}
@keyframes sxGlitch{25%{transform:translate(-6px,2px);filter:hue-rotate(20deg)}50%{transform:translate(5px,-3px)}75%{transform:translate(-3px,0);filter:none}}
/* ---- 🌴 Estilo GTA: atardecer, sol retro y palmeras ---- */
.sx.sx-gta{background:linear-gradient(180deg,rgba(42,20,80,.96) 0%,rgba(106,42,134,.94) 40%,rgba(217,70,143,.9) 72%,rgba(255,138,92,.9) 100%);color:#fff7ef}
.sx-gta::after{background:linear-gradient(transparent 46%,rgba(255,196,119,.18) 50%,transparent 54%)}
.sx-gta .sx-tit h2{font-family:"Bahnschrift Condensed","Bahnschrift",sans-serif;letter-spacing:.12em;font-size:34px;text-shadow:0 4px 0 rgba(90,20,80,.45),0 0 24px #ff6fae}
.sx-gta .sx-log,.sx-gta .sx-tel{clip-path:none;border-radius:18px;background:rgba(30,10,50,.45);backdrop-filter:blur(8px)}
.sx-gta .sx-bot button{clip-path:none;border-radius:999px}
.sx-gta .sx-bot button.pri{background:linear-gradient(90deg,#ffb3d4,#ffc9a8);color:#2a1450;border:0}
.sx-gta .sx-esq{border-radius:14px}
.sx-sol{position:absolute;left:50%;bottom:-16vh;width:min(70vh,560px);aspect-ratio:1;margin-left:calc(min(70vh,560px) / -2);border-radius:50%;z-index:-1;pointer-events:none;
  background:linear-gradient(180deg,#fff2b3,#ffd27a 45%,#ff8a5c);opacity:.55;animation:sxSol 6s ease-in-out infinite alternate;
  -webkit-mask:linear-gradient(180deg,#000 0 46%,transparent 46% 51%,#000 51% 59%,transparent 59% 64%,#000 64% 72%,transparent 72% 78%,#000 78%);mask:linear-gradient(180deg,#000 0 46%,transparent 46% 51%,#000 51% 59%,transparent 59% 64%,#000 64% 72%,transparent 72% 78%,#000 78%)}
@keyframes sxSol{to{transform:translateY(-4vh)}}
.sx-palmas{position:absolute;left:0;right:0;bottom:0;height:34vh;pointer-events:none;opacity:.8;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 220'%3E%3Cg fill='%23140c26'%3E%3Cpath d='M250 220 Q244.0 137.5 220 70' stroke='%23140c26' stroke-width='8.0' fill='none' stroke-linecap='round'/%3E%3Cpath d='M220.0 70.0 Q193.6 37.3 153.0 70.6 Q193.6 48.6 220.0 70.0Z'/%3E%3Cpath d='M220.0 70.0 Q217.9 21.2 177.1 42.2 Q217.9 32.5 220.0 70.0Z'/%3E%3Cpath d='M220.0 70.0 Q236.1 25.7 215.6 37.3 Q236.1 37.0 220.0 70.0Z'/%3E%3Cpath d='M220.0 70.0 Q214.8 17.9 253.3 35.6 Q214.8 29.2 220.0 70.0Z'/%3E%3Cpath d='M220.0 70.0 Q244.6 34.0 286.7 64.7 Q244.6 45.2 220.0 70.0Z'/%3E%3Cpath d='M220.0 70.0 Q252.2 57.5 278.9 101.3 Q252.2 68.8 220.0 70.0Z'/%3E%3Cpath d='M220.0 70.0 Q188.9 57.3 163.4 100.1 Q188.9 68.6 220.0 70.0Z'/%3E%3Cpath d='M330 220 Q333.6 154.0 348 100' stroke='%23140c26' stroke-width='6.6' fill='none' stroke-linecap='round'/%3E%3Cpath d='M348.0 100.0 Q326.2 73.0 292.7 100.5 Q326.2 82.3 348.0 100.0Z'/%3E%3Cpath d='M348.0 100.0 Q346.3 59.7 312.6 77.1 Q346.3 69.0 348.0 100.0Z'/%3E%3Cpath d='M348.0 100.0 Q361.3 63.4 344.4 73.0 Q361.3 72.7 348.0 100.0Z'/%3E%3Cpath d='M348.0 100.0 Q343.7 57.0 375.6 71.6 Q343.7 66.3 348.0 100.0Z'/%3E%3Cpath d='M348.0 100.0 Q368.3 70.2 403.1 95.6 Q368.3 79.6 348.0 100.0Z'/%3E%3Cpath d='M348.0 100.0 Q374.6 89.7 396.6 125.9 Q374.6 99.0 348.0 100.0Z'/%3E%3Cpath d='M348.0 100.0 Q322.3 89.5 301.2 124.9 Q322.3 98.8 348.0 100.0Z'/%3E%3Cpath d='M372 220 Q374.0 176.0 382 140' stroke='%23140c26' stroke-width='4.9' fill='none' stroke-linecap='round'/%3E%3Cpath d='M382.0 140.0 Q365.9 120.1 341.2 140.3 Q365.9 127.0 382.0 140.0Z'/%3E%3Cpath d='M382.0 140.0 Q380.7 110.3 355.9 123.1 Q380.7 117.2 382.0 140.0Z'/%3E%3Cpath d='M382.0 140.0 Q391.8 113.0 379.3 120.1 Q391.8 119.9 382.0 140.0Z'/%3E%3Cpath d='M382.0 140.0 Q378.8 108.3 402.3 119.0 Q378.8 115.1 382.0 140.0Z'/%3E%3Cpath d='M382.0 140.0 Q397.0 118.1 422.6 136.7 Q397.0 124.9 382.0 140.0Z'/%3E%3Cpath d='M382.0 140.0 Q401.6 132.4 417.8 159.1 Q401.6 139.2 382.0 140.0Z'/%3E%3Cpath d='M382.0 140.0 Q363.1 132.3 347.5 158.3 Q363.1 139.1 382.0 140.0Z'/%3E%3C/g%3E%3C/svg%3E") right bottom/auto 100% no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 220'%3E%3Cg fill='%23140c26'%3E%3Cpath d='M250 220 Q244.0 137.5 220 70' stroke='%23140c26' stroke-width='8.0' fill='none' stroke-linecap='round'/%3E%3Cpath d='M220.0 70.0 Q193.6 37.3 153.0 70.6 Q193.6 48.6 220.0 70.0Z'/%3E%3Cpath d='M220.0 70.0 Q217.9 21.2 177.1 42.2 Q217.9 32.5 220.0 70.0Z'/%3E%3Cpath d='M220.0 70.0 Q236.1 25.7 215.6 37.3 Q236.1 37.0 220.0 70.0Z'/%3E%3Cpath d='M220.0 70.0 Q214.8 17.9 253.3 35.6 Q214.8 29.2 220.0 70.0Z'/%3E%3Cpath d='M220.0 70.0 Q244.6 34.0 286.7 64.7 Q244.6 45.2 220.0 70.0Z'/%3E%3Cpath d='M220.0 70.0 Q252.2 57.5 278.9 101.3 Q252.2 68.8 220.0 70.0Z'/%3E%3Cpath d='M220.0 70.0 Q188.9 57.3 163.4 100.1 Q188.9 68.6 220.0 70.0Z'/%3E%3Cpath d='M330 220 Q333.6 154.0 348 100' stroke='%23140c26' stroke-width='6.6' fill='none' stroke-linecap='round'/%3E%3Cpath d='M348.0 100.0 Q326.2 73.0 292.7 100.5 Q326.2 82.3 348.0 100.0Z'/%3E%3Cpath d='M348.0 100.0 Q346.3 59.7 312.6 77.1 Q346.3 69.0 348.0 100.0Z'/%3E%3Cpath d='M348.0 100.0 Q361.3 63.4 344.4 73.0 Q361.3 72.7 348.0 100.0Z'/%3E%3Cpath d='M348.0 100.0 Q343.7 57.0 375.6 71.6 Q343.7 66.3 348.0 100.0Z'/%3E%3Cpath d='M348.0 100.0 Q368.3 70.2 403.1 95.6 Q368.3 79.6 348.0 100.0Z'/%3E%3Cpath d='M348.0 100.0 Q374.6 89.7 396.6 125.9 Q374.6 99.0 348.0 100.0Z'/%3E%3Cpath d='M348.0 100.0 Q322.3 89.5 301.2 124.9 Q322.3 98.8 348.0 100.0Z'/%3E%3Cpath d='M372 220 Q374.0 176.0 382 140' stroke='%23140c26' stroke-width='4.9' fill='none' stroke-linecap='round'/%3E%3Cpath d='M382.0 140.0 Q365.9 120.1 341.2 140.3 Q365.9 127.0 382.0 140.0Z'/%3E%3Cpath d='M382.0 140.0 Q380.7 110.3 355.9 123.1 Q380.7 117.2 382.0 140.0Z'/%3E%3Cpath d='M382.0 140.0 Q391.8 113.0 379.3 120.1 Q391.8 119.9 382.0 140.0Z'/%3E%3Cpath d='M382.0 140.0 Q378.8 108.3 402.3 119.0 Q378.8 115.1 382.0 140.0Z'/%3E%3Cpath d='M382.0 140.0 Q397.0 118.1 422.6 136.7 Q397.0 124.9 382.0 140.0Z'/%3E%3Cpath d='M382.0 140.0 Q401.6 132.4 417.8 159.1 Q401.6 139.2 382.0 140.0Z'/%3E%3Cpath d='M382.0 140.0 Q363.1 132.3 347.5 158.3 Q363.1 139.1 382.0 140.0Z'/%3E%3C/g%3E%3C/svg%3E") left bottom/auto 72% no-repeat;transform:scaleX(1)}
/* ---- ⚪🔴 Estilo Sevilla: rojo y blanco, balón que gira y cinta de títulos ---- */
.sx.sx-sevilla{background:radial-gradient(70% 70% at 50% 48%,rgba(200,16,46,.95),rgba(110,0,14,.97));color:#fff}
.sx-franjas{position:absolute;inset:-64px;pointer-events:none;opacity:.12;background:var(--azulejoB) 0 0/72px 72px;animation:sxFranjas 16s linear infinite}
.sx-sevilla::before{background:var(--cenefa) 0 0/40px 18px repeat-x,var(--cenefa) 0 100%/40px 18px repeat-x!important;mix-blend-mode:normal!important;opacity:.95}
@keyframes sxFranjas{to{transform:translate(72px,72px)}}
.sx-sevilla::after{background:linear-gradient(transparent 46%,rgba(255,255,255,.14) 50%,transparent 54%)}
.sx-sevilla .sx-tit h2{font-family:"Palatino Linotype","Book Antiqua",Georgia,serif;font-size:32px;letter-spacing:.08em;text-shadow:0 3px 0 rgba(0,0,0,.35)}
.sx-sevilla .sx-tit h2::after{background:var(--orna) center/160px 14px no-repeat;height:14px;width:160px}
.sx-sevilla .sx-tit p{color:#fff}
.sx-sevilla .sx-log,.sx-sevilla .sx-tel{clip-path:none;border-radius:2px;border-color:rgba(241,213,138,.6);background:rgba(40,0,8,.35);box-shadow:inset 0 3px 0 #c9a24a}
.sx-sevilla .sx-esq{border-color:#c9a24a;filter:none;opacity:.95}
.sx-sevilla .sx-bot button{clip-path:none;border-radius:3px;border-color:#fff}
.sx-sevilla .sx-bot button.pri{background:#fff;color:#c8102e;box-shadow:inset 0 -3px 0 #c9a24a}
.sx-sevilla .sx-radar{display:none}
.sx-sevilla .sx-log h4,.sx-sevilla .sx-tel h4{color:#fff}.sx-sevilla .sx-lin div i{color:#ffd0d5}
.sx-final small{text-shadow:0 2px 0 rgba(0,0,0,.45),0 0 14px rgba(0,0,0,.5)!important}
.sx-sevilla .sx-r0{stroke:#f1d58a}
.sx-sevilla .sx-nucleo{background:#fff;box-shadow:0 0 0 6px rgba(255,255,255,.3),0 10px 40px rgba(0,0,0,.35);opacity:0}
.sx-reactor .sx-balon{position:absolute;inset:auto;left:50%;top:50%;width:92px;height:92px;margin:-46px 0 0 -46px;pointer-events:none;z-index:3;filter:drop-shadow(0 8px 16px rgba(0,0,0,.4));animation:sxGira 1.6s linear infinite}
.sx.hecho .sx-balon{animation:sxBote .9s cubic-bezier(.3,0,.3,1) both}
@keyframes sxBote{30%{transform:translateY(-60px) rotate(200deg)}60%{transform:translateY(0) rotate(320deg) scaleY(.92)}100%{transform:rotate(360deg)}}
/* Cinta de abajo (títulos, nombres) */
.sx-cinta{position:absolute;left:0;right:0;bottom:0;height:34px;overflow:hidden;display:flex;align-items:center;background:rgba(0,0,0,.35);border-top:1px solid rgba(255,255,255,.25);
  font:700 13px/1 "Bahnschrift Condensed","Bahnschrift",sans-serif;letter-spacing:.14em;color:#fff;white-space:nowrap}
.sx-cinta span{display:inline-block;padding-left:100%;animation:sxCinta 38s linear infinite}
.sx-gta .sx-cinta{background:rgba(20,8,40,.5);color:#ffe1c2}
@keyframes sxCinta{to{transform:translateX(-100%)}}
/* ===== Entrada por fases: iris desde el centro, esquinas que vuelan, reactor que gira hasta su sitio, anillo que se dibuja ===== */
.sx{animation:sxIris .7s cubic-bezier(.7,0,.25,1) both}
@keyframes sxIris{from{clip-path:circle(0 at 50% 50%)}to{clip-path:circle(150vmax at 50% 50%)}}
.sx-esq{animation:sxEsq .6s .35s cubic-bezier(.2,.8,.2,1) both}
.sx-esq.a{--ex:-60px;--ey:-60px}.sx-esq.b{--ex:60px;--ey:-60px}.sx-esq.c{--ex:-60px;--ey:60px}.sx-esq.d{--ex:60px;--ey:60px}
@keyframes sxEsq{from{opacity:0;transform:translate(var(--ex),var(--ey)) scale(1.5)}}
.sx-reactor{animation:sxReacIn .9s .2s cubic-bezier(.2,.8,.2,1) both}
@keyframes sxReacIn{0%{opacity:0;transform:scale(.25) rotate(-120deg);filter:brightness(3) blur(4px)}70%{opacity:1;filter:brightness(1.6)}100%{transform:none;filter:none}}
.sx-r0{fill:none;stroke:var(--sx2);stroke-width:2.5;stroke-dasharray:100;stroke-dashoffset:100;transform:rotate(-90deg);transform-origin:150px 150px;
  filter:drop-shadow(0 0 8px var(--sx));animation:sxTraza 1.1s .45s cubic-bezier(.6,0,.2,1) forwards}
@keyframes sxTraza{to{stroke-dashoffset:0}}
.sx-tit h2::after{content:"";display:block;height:2px;margin:10px auto 0;width:min(420px,70%);background:linear-gradient(90deg,transparent,var(--sx),transparent);transform:scaleX(0);animation:sxRaya .8s .5s ease forwards}
@keyframes sxRaya{to{transform:scaleX(1)}}
/* ===== Ruta del enlace: 4 pasos con paquetes de datos viajando por el tramo activo ===== */
.sx-pie{bottom:-196px}
.sx-c{z-index:2}
.sx-pasos{position:absolute;left:50%;bottom:-98px;transform:translateX(-50%);display:flex;align-items:center;width:min(720px,92vw);animation:sxPasosIn .6s .6s ease both}
@keyframes sxPasosIn{from{opacity:0;transform:translate(-50%,14px)}}
.sx-paso{position:relative;display:flex;flex-direction:column;align-items:center;gap:7px;flex:none;width:92px;font:600 10px/1 ui-monospace,Consolas,monospace;letter-spacing:.2em;color:color-mix(in srgb,var(--sx2) 55%,#7a8899)}
.sx-paso i{width:26px;height:26px;display:grid;place-items:center;font-style:normal;font-size:12px;color:transparent;
  border:2px solid color-mix(in srgb,var(--sx) 45%,transparent);clip-path:polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%);background:rgba(4,10,20,.5);transition:all .35s}
.sx-paso.vivo{color:#fff}.sx-paso.vivo i{border-color:var(--sx);background:color-mix(in srgb,var(--sx) 35%,rgba(4,10,20,.6));animation:sxPasoVivo 1s ease-in-out infinite}
@keyframes sxPasoVivo{50%{box-shadow:0 0 0 6px color-mix(in srgb,var(--sx) 25%,transparent);transform:scale(1.12)}}
.sx-paso.hecho{color:var(--sx2)}.sx-paso.hecho i{background:var(--sx);border-color:var(--sx);color:#04101c;animation:sxPasoOk .4s cubic-bezier(.2,1.6,.4,1)}
@keyframes sxPasoOk{from{transform:scale(1.6)}}
.sx-tramo{position:relative;flex:1;height:2px;margin-bottom:17px;background:color-mix(in srgb,var(--sx) 22%,transparent);overflow:hidden}
.sx-tramo::before{content:"";position:absolute;inset:0;background:var(--sx);transform:scaleX(0);transform-origin:left;transition:transform .5s ease}
.sx-tramo.hecho::before{transform:scaleX(1)}
.sx-tramo.vivo::after{content:"";position:absolute;top:-2px;height:6px;width:40%;background:linear-gradient(90deg,transparent,var(--sx2),transparent);animation:sxPaquete .9s linear infinite}
@keyframes sxPaquete{from{left:-40%}to{left:100%}}
.sx.error .sx-paso.vivo i{background:#ff4d5e;border-color:#ff4d5e;animation:none;color:#fff}
.sx-gta .sx-paso i{clip-path:none;border-radius:50%}
.sx-sevilla .sx-paso i{clip-path:none;border-radius:2px;border-color:rgba(255,255,255,.55)}
.sx-sevilla .sx-paso{color:rgba(255,255,255,.65)}.sx-sevilla .sx-paso.hecho i{background:#fff;color:#d8001d}
.sx-sevilla .sx-tramo{background:rgba(255,255,255,.22)}.sx-sevilla .sx-tramo::before{background:#fff}
/* ===== Final: cartel propio de cada estilo ===== */
.sx-final{position:absolute;left:50%;top:50%;z-index:6;pointer-events:none;text-align:center;transform:translate(-50%,-50%)}
.sx-final b,.sx-final small{display:block}
.sx-final.jarvis b{white-space:nowrap;font:700 clamp(20px,3.4vw,40px)/1 "Segoe UI Variable Display","Segoe UI",system-ui;letter-spacing:.32em;color:#fff;text-shadow:0 0 22px var(--sx),0 0 2px #fff;
  padding:16px 28px;border-top:2px solid var(--sx);border-bottom:2px solid var(--sx);background:linear-gradient(90deg,transparent,rgba(4,10,20,.85) 15% 85%,transparent);animation:fJarvis 2.1s cubic-bezier(.2,.8,.2,1) forwards}
@keyframes fJarvis{0%{opacity:0;clip-path:inset(50% 0 50% 0)}15%{opacity:1;clip-path:inset(0)}80%{opacity:1;clip-path:inset(0)}100%{opacity:0;clip-path:inset(50% 0 50% 0)}}
.sx-final.gta{transform:translate(-50%,-50%) rotate(-4deg)}
.sx-final.gta b{white-space:nowrap;font:700 clamp(46px,8vw,96px)/.95 "Bahnschrift Condensed","Bahnschrift",sans-serif;letter-spacing:.04em;text-transform:uppercase;
  color:#ffd166;-webkit-text-stroke:2px #2a1450;text-shadow:0 6px 0 #2a1450,0 0 40px rgba(255,111,174,.8);animation:fGta 2.3s cubic-bezier(.2,.8,.2,1) forwards}
.sx-final.gta small{margin-top:10px;font:700 18px/1 "Bahnschrift",sans-serif;letter-spacing:.4em;color:#fff;text-shadow:0 2px 0 #2a1450;animation:fGta 2.3s .12s cubic-bezier(.2,.8,.2,1) both}
@keyframes fGta{0%{opacity:0;transform:scale(2.2)}12%{opacity:1;transform:scale(.95)}18%{transform:scale(1)}82%{opacity:1;transform:scale(1.04)}100%{opacity:0;transform:scale(1.1)}}
.sx-final.sevilla b{white-space:nowrap;display:inline-block;padding:.22em .6em .24em;background:#fff;color:#c8102e;font:700 clamp(44px,7.5vw,92px)/1 "Palatino Linotype","Book Antiqua",Georgia,serif;letter-spacing:.03em;
  box-shadow:inset 0 0 0 6px #fff,inset 0 0 0 8px #c9a24a,inset 0 0 0 11px #fff,inset 0 0 0 12px #c9a24a,0 20px 50px rgba(40,0,8,.5);animation:fSev 2.3s cubic-bezier(.2,1.4,.4,1) forwards}
.sx-final.sevilla small{margin-top:20px;font:700 17px/1 "Bahnschrift",sans-serif;letter-spacing:.45em;color:#fff;animation:fSev 2.3s .1s cubic-bezier(.2,1.4,.4,1) both}
@keyframes fSev{0%{opacity:0;transform:scale(.4)}16%{opacity:1;transform:scale(1.06)}24%{transform:scale(1)}82%{opacity:1}100%{opacity:0;transform:scale(.92)}}
.sx-final small{transform:none}
.sx-sello{position:absolute;left:50%;top:50%;z-index:6;transform:translate(-50%,-50%) rotate(-8deg);padding:10px 26px;border:4px solid #ff4d5e;color:#ff4d5e;
  font:800 40px/1 "Segoe UI Variable Display","Segoe UI",system-ui;letter-spacing:.2em;background:rgba(20,0,4,.6);animation:sxSello .45s cubic-bezier(.2,1.6,.4,1) both;pointer-events:none}
@keyframes sxSello{from{opacity:0;transform:translate(-50%,-50%) rotate(-8deg) scale(2.4)}}
.sx-reactor .sx-check{position:absolute;inset:104px;width:auto;height:auto;z-index:4;pointer-events:none;overflow:visible}
.sx-check path{fill:none;stroke:#fff;stroke-width:9;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:100;stroke-dashoffset:100;filter:drop-shadow(0 0 8px var(--sx));animation:sxTraza .55s .15s ease-out forwards}
.sx-sevilla .sx-check{display:none}
.sx.hecho:not(.error) .sx-c{animation:sxTiembla .35s .1s}
@keyframes sxTiembla{25%{transform:translate(-5px,3px)}50%{transform:translate(4px,-3px)}75%{transform:translate(-2px,1px)}}
.sx-reactor .sx-escudo{position:absolute;inset:auto;left:50%;top:50%;width:auto;height:96px;transform:translate(-50%,-50%);z-index:3;filter:drop-shadow(0 8px 18px rgba(0,0,0,.45));animation:sxEscudo 2.4s ease-in-out infinite}
@keyframes sxEscudo{50%{transform:translate(-50%,-50%) scale(1.07)}}
.sx.hecho .sx-reactor .sx-escudo{animation:sxEscOk .9s cubic-bezier(.3,0,.3,1)}
@keyframes sxEscOk{35%{transform:translate(-50%,calc(-50% - 46px)) scale(1.15)}70%{transform:translate(-50%,-50%) scale(.95)}100%{transform:translate(-50%,-50%)}}
.sx.hecho .sx-check{display:none}
.sx-foto{position:absolute;inset:0;pointer-events:none;background:var(--sx-img) center/cover no-repeat;opacity:.22}
html.sobrio .sx::after,html.sobrio .sx-radar{display:none}
@media (prefers-reduced-motion: reduce){.sx *,.sx::after{animation:none!important}}
`;
    document.head.appendChild(st);
  }

  function sincro(tipo) {
    cssSincro();
    // 🎨 Cada estilo tiene su propia sincronización (colores, dibujo central y cinta de abajo)
    const est = document.documentElement.classList.contains('estilo-gta') ? 'gta' : document.documentElement.classList.contains('estilo-sevilla') ? 'sevilla' : 'jarvis';
    let T = TIPOS[tipo] || TIPOS.moodle;
    if (est === 'gta') T = Object.assign({}, T, {c: '#ff6fae', c2: '#ffc477'});
    if (est === 'sevilla') T = Object.assign({}, T, {c: '#e0182d', c2: '#ffffff'});
    const ov = document.createElement('div');
    ov.className = 'sx sx-' + est; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Sincronizando ' + T.nombre);
    ov.style.setProperty('--sx', T.c); ov.style.setProperty('--sx2', T.c2);
    ov.innerHTML = '<canvas></canvas><i class="sx-esq a"></i><i class="sx-esq b"></i><i class="sx-esq c"></i><i class="sx-esq d"></i>' +
      '<button type="button" class="sx-x" title="Ocultar (sigue en segundo plano)">OCULTAR ✕</button>' +
      '<div class="sx-c">' +
        '<div class="sx-tit"><h2></h2><p></p></div>' +
        '<section class="sx-log"><h4>REGISTRO</h4><div class="sx-lin" aria-live="polite"></div></section>' +
        '<div class="sx-reactor"><div class="sx-radar"></div><svg viewBox="0 0 300 300">' +
          '<circle class="sx-r0" cx="150" cy="150" r="148" pathLength="100"/><circle class="g sx-r5" cx="150" cy="150" r="148"/><circle class="g sx-r1" cx="150" cy="150" r="140"/><circle class="g sx-r2" cx="150" cy="150" r="122"/>' +
          '<circle class="g sx-r3" cx="150" cy="150" r="102"/><circle class="g sx-r4" cx="150" cy="150" r="86" pathLength="100"/>' +
          Array.from({length: 24}, (_, i) => '<line x1="150" y1="2" x2="150" y2="' + (i % 6 ? 9 : 16) + '" stroke="var(--sx)" stroke-width="' + (i % 6 ? 1 : 2) + '" opacity=".7" transform="rotate(' + i * 15 + ' 150 150)"/>').join('') +
          '</svg><div class="sx-nucleo"><b></b></div><div class="sx-pct">ENLAZANDO</div></div>' +
        '<section class="sx-tel"><h4>TELEMETRÍA</h4><dl><dt>OBJETIVO</dt><dd class="t-obj"></dd><dt>ESTADO</dt><dd class="t-est">EN CURSO</dd><dt>TIEMPO</dt><dd class="t-t">00:00</dd><dt>EVENTOS</dt><dd class="t-n">0</dd></dl>' +
          '<div class="sx-barras">' + '<i></i>'.repeat(18) + '</div></section>' +
        '<div class="sx-pasos">' + PASOS.map((p, i) => (i ? '<span class="sx-tramo"></span>' : '') + '<span class="sx-paso"><i>✓</i>' + p + '</span>').join('') + '</div>' +
        '<div class="sx-pie"><div class="sx-res"></div><div class="sx-bot"></div></div>' +
      '</div>' + DECO[est];
    document.body.appendChild(ov);
    const $ = q => ov.querySelector(q);
    const IMGS = (window.TEMA_IMG || {})[est] || {};
    if (IMGS.escudo) $('.sx-reactor').insertAdjacentHTML('beforeend', '<img class="sx-escudo" alt="" src="' + IMGS.escudo + '">');   // tu escudo en el centro
    else if (est === 'sevilla') $('.sx-reactor').insertAdjacentHTML('beforeend', BALON);   // el balón gira en el centro
    if (IMGS.intro) { ov.style.setProperty('--sx-img', 'url("' + IMGS.intro + '")'); ov.insertAdjacentHTML('afterbegin', '<div class="sx-foto"></div>'); }
    $('.sx-nucleo b').textContent = T.icono;
    $('.t-obj').textContent = T.nombre;
    $('.sx-tit p').textContent = T.sub.toUpperCase();
    descifrar($('.sx-tit h2'), 'ENLAZANDO CON ' + T.nombre, 900);
    const lin = $('.sx-lin'), t0 = Date.now();
    let n = 0, vivo = true, cerrado = false;
    // Lluvia de datos hacia el núcleo
    const cv = $('canvas'), g = cv.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
    let W, H;
    const medir = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
    medir(); addEventListener('resize', medir);
    const col = rgb(T.c), col2 = rgb(T.c2);
    const ps = sobrio() ? [] : Array.from({length: 140}, () => nueva());
    function nueva() { const a = Math.random() * 6.283, d = .55 + Math.random() * .6; return {a, d, v: .002 + Math.random() * .006, l: .02 + Math.random() * .06, k: Math.random() > .7}; }
    let vel = 1;
    const trozos = [];
    (function f() {
      if (!vivo) return;
      requestAnimationFrame(f);
      g.clearRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2, R = Math.hypot(W, H) / 2;
      for (const p of ps) {
        p.d -= p.v * vel;
        if (p.d < .13) Object.assign(p, nueva());
        const x0 = cx + Math.cos(p.a) * p.d * R, y0 = cy + Math.sin(p.a) * p.d * R, x1 = cx + Math.cos(p.a) * (p.d + p.l) * R, y1 = cy + Math.sin(p.a) * (p.d + p.l) * R;
        const c = p.k ? col2 : col;
        g.strokeStyle = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + Math.min(.8, (1.1 - p.d) * .9).toFixed(2) + ')';
        g.lineWidth = p.k ? 1.4 : .8; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
      }
      if (trozos.length) pintaTrozos();
    })();
    const barras = [...ov.querySelectorAll('.sx-barras i')];
    const pasos = [...ov.querySelectorAll('.sx-paso')], tramos = [...ov.querySelectorAll('.sx-tramo')];
    let etapa = -1;
    function avanza(k) {
      k = Math.min(PASOS.length - 1, k);
      if (k <= etapa) return;
      etapa = k;
      pasos.forEach((p, i) => { p.classList.toggle('hecho', i < k); p.classList.toggle('vivo', i === k); });
      tramos.forEach((t, i) => { t.classList.toggle('hecho', i < k); t.classList.toggle('vivo', i === k - 1 || i === k); });
    }
    setTimeout(() => avanza(0), 700);
    setTimeout(() => { if (etapa < 1 && !ov.classList.contains('hecho')) avanza(1); }, 2600);
    const reloj = setInterval(() => {
      const s = Math.floor((Date.now() - t0) / 1000);
      $('.t-t').textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
      if (!ov.classList.contains('hecho')) barras.forEach(b => { b.style.height = (15 + Math.random() * 85) + '%'; });
    }, 400);
    const ocultar = () => {
      if (cerrado) return; cerrado = true;
      ov.classList.add('sale'); clearInterval(reloj);
      setTimeout(() => { vivo = false; ov.remove(); removeEventListener('resize', medir); }, 450);
      removeEventListener('keydown', tecla, true);
    };
    const tecla = e => { if (e.key === 'Escape') { e.preventDefault(); ocultar(); } };
    addEventListener('keydown', tecla, true);
    $('.sx-x').onclick = ocultar;
    const hora = () => new Date().toTimeString().slice(0, 8);
    function linea(texto, cls) {
      String(texto).split('\n').filter(Boolean).forEach(t => {
        const d = document.createElement('div');
        if (cls) d.className = cls;
        d.innerHTML = '<i>' + hora() + '</i>';
        d.appendChild(document.createTextNode(t));
        lin.querySelectorAll('.sx-cur').forEach(x => x.classList.remove('sx-cur'));
        d.classList.add('sx-cur');
        lin.appendChild(d); n++;
        while (lin.children.length > 40) lin.firstChild.remove();
      });
      $('.t-n').textContent = n;
      PISTAS.forEach((re, i) => { if (re && re.test(texto)) avanza(i); });
      if (n >= 3) avanza(Math.max(etapa, 1));
      vel = 2.2; setTimeout(() => { vel = 1; }, 500);
    }
    function botones(lista) {
      const b = $('.sx-bot'); b.innerHTML = '';
      (lista || []).forEach(([t, fn, pri]) => { const x = document.createElement('button'); x.type = 'button'; x.textContent = t; if (pri) x.className = 'pri'; x.onclick = fn; b.appendChild(x); });
    }
    function progreso(p) {
      if (p == null) { ov.classList.remove('det'); return; }
      ov.classList.add('det'); ov.style.setProperty('--prog', Math.max(2, Math.min(100, p * 100)));
      avanza(Math.floor(p * PASOS.length));
      $('.sx-pct').textContent = Math.round(p * 100) + ' %';
    }
    // 💥 Estallido final en el lienzo: chispas que salen del núcleo (y confeti blanco y rojo en el Sevilla, papelitos de neón en GTA)
    function estallido() {
      const cs = est === 'sevilla' ? ['#ffffff', '#ffffff', '#d8001d', '#121212'] : est === 'gta' ? ['#ff6fae', '#ffc477', '#7fd3ff', '#ffd166', '#fff1e6'] : [T.c, T.c2, '#ffffff'];
      for (let i = 0; i < 170; i++) {
        const a = Math.random() * 6.283, v = 4 + Math.random() * 11;
        trozos.push({x: W / 2, y: H / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3, c: cs[i % cs.length], r: Math.random() * 6.283, vr: (Math.random() - .5) * .4,
          w: est === 'jarvis' ? 2 : 6 + Math.random() * 6, h: est === 'jarvis' ? 10 + Math.random() * 14 : 4 + Math.random() * 5, vida: 1});
      }
    }
    function pintaTrozos() {
      for (let i = trozos.length - 1; i >= 0; i--) {
        const p = trozos[i];
        p.vx *= .975; p.vy = p.vy * .975 + (est === 'jarvis' ? 0 : .22); p.x += p.vx; p.y += p.vy; p.r += p.vr; p.vida -= est === 'jarvis' ? .022 : .009;
        if (p.vida <= 0 || p.y > H + 40) { trozos.splice(i, 1); continue; }
        g.save(); g.globalAlpha = Math.max(0, Math.min(1, p.vida * 1.4)); g.translate(p.x, p.y);
        g.rotate(est === 'jarvis' ? Math.atan2(p.vy, p.vx) + 1.571 : p.r);
        g.fillStyle = p.c; if (est === 'jarvis') { g.shadowColor = p.c; g.shadowBlur = 8; }
        g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * (est === 'jarvis' ? 1 : Math.abs(Math.cos(p.r * 2)) + .2)); g.restore();
      }
    }
    function fin(ok, resumen, lista) {
      ov.classList.add('hecho');
      if (!ok) ov.classList.add('error');
      ov.style.setProperty('--prog', 100); ov.classList.add('det');
      vel = ok ? 6 : .3;
      $('.t-est').textContent = ok ? 'COMPLETADO' : 'FALLO';
      $('.sx-pct').textContent = ok ? 'SINCRONIZADO' : 'ERROR';
      descifrar($('.sx-tit h2'), ok ? T.nombre + ' · SINCRONIZADO' : 'FALLO EN ' + T.nombre, 700);
      if (ok) {
        etapa = -1; avanza(PASOS.length - 1);
        pasos.forEach(p => { p.classList.remove('vivo'); p.classList.add('hecho'); }); tramos.forEach(t => { t.classList.remove('vivo'); t.classList.add('hecho'); });
      } else {
        const s2 = document.createElement('div'); s2.className = 'sx-sello'; s2.textContent = 'FALLO'; ov.appendChild(s2);
        setTimeout(() => s2.remove(), 2200);
      }
      if (ok && !sobrio()) {
        const o = document.createElement('div'); o.className = 'sx-onda'; ov.appendChild(o);
        const o2 = document.createElement('div'); o2.className = 'sx-onda'; o2.style.animationDelay = '.18s'; ov.appendChild(o2);
        const fl = document.createElement('div'); fl.className = 'sx-flash'; ov.appendChild(fl);
        $('.sx-reactor').insertAdjacentHTML('beforeend', '<svg class="sx-check" viewBox="0 0 100 100"><path pathLength="100" d="M26 52 L44 69 L76 33"/></svg>');
        // Cartel final de cada estilo
        const f = document.createElement('div'); f.className = 'sx-final ' + est;
        f.innerHTML = est === 'gta' ? '<b>Misión cumplida</b><small>' + T.nombre + ' AL DÍA</small>'
          : est === 'sevilla' ? '<b>¡GOLAZO!</b><small>' + T.nombre + ' SINCRONIZADO</small>'
          : '<b>ENLACE ESTABLECIDO</b>';
        setTimeout(() => ov.appendChild(f), 650);
        setTimeout(() => f.remove(), 3100);
        estallido();
        setTimeout(() => { o.remove(); o2.remove(); fl.remove(); vel = 1; }, 1400);
      }
      $('.sx-res').textContent = resumen || '';
      botones((lista || []).concat([['Cerrar', ocultar]]));
      const b1 = ov.querySelector('.sx-bot button'); if (b1) b1.focus();
    }
    return {linea, botones, progreso, fin, cerrar: ocultar, get abierto() { return !cerrado; }};
  }

  window.HUD = {particulas, descifrar, hiperespacio, sincro, efectos: () => !sobrio(), sobrio};
})();
