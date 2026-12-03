// Enlace «Volver al portfolio»: la demo vive en <portfolio>/2daw-hub/ (en GitHub Pages y en PROYECTOS\portfolio)
function volverA() {
  var p = location.pathname, i = p.indexOf('/2daw-hub/');
  var base = i >= 0 ? p.slice(0, i + 1) : '/';
  return /\/PROYECTOS\/$/.test(base) ? base + 'portfolio/' : base;
}
/*
 * Demo pública de mi centro de estudio de 2º DAW.
 * Son las páginas reales de la app, guardadas como HTML estático: aquí no hay servidor PHP,
 * así que este archivo sustituye lo que en la app hace el servidor (guardar, buscar, abrir archivos…)
 * por avisos, para que se pueda navegar por todo sin que nada falle.
 */
(function () {
  'use strict';
  // Errores de la página (para revisar la demo)
  window.__demoErr = [];
  addEventListener('error', e => window.__demoErr.push(String(e.message || (e.target && e.target.src) || e)), true);
  addEventListener('unhandledrejection', e => window.__demoErr.push('promesa: ' + String(e.reason)));
  const AVISOS = {
    archivo: 'En la app real esto abre el archivo del curso (PDF, ZIP o código). Los archivos del instituto no se incluyen en la demo.',
    vscode: 'En la app real esto abre el ejercicio en VS Code.',
    externo: 'En la app real esto abre el aula virtual del instituto. En la demo está desactivado.',
    privado: 'Esta página tiene datos personales (faltas y notas), así que no está en la demo.',
    forja: 'Forja Gym es otra app mía; en la demo solo está la de estudio.',
    accion: 'En la app real esto lo hace el servidor (PHP) o la app de escritorio. En la demo se ve, pero no se ejecuta.',
    guardar: 'En la demo no se guardan los cambios: no hay servidor detrás.',
  };

  // ---------- Aviso flotante ----------
  let caja = null, temp = 0;
  function demoAviso(tipo) {
    const texto = AVISOS[tipo] || AVISOS.accion;
    if (!caja) {
      caja = document.createElement('div');
      caja.className = 'demo-aviso';
      caja.setAttribute('role', 'status');
      document.body.appendChild(caja);
    }
    caja.textContent = texto;
    caja.classList.add('ver');
    clearTimeout(temp);
    temp = setTimeout(() => caja.classList.remove('ver'), 3800);
    return false;
  }
  window.demoAviso = demoAviso;

  // ---------- Sin servidor: fetch a .php ----------
  const fetchReal = window.fetch.bind(window);
  window.fetch = function (u, op) {
    const url = String((u && u.url) || u);
    if (/version\.php/.test(url)) return new Promise(() => {});          // la app real se recarga sola al actualizarse
    if (/\/buscar\.php/.test(url)) {                                       // el buscador usa un índice guardado
      const q = (url.match(/[?&]q=([^&]*)/) || [])[1];
      return fetchReal('assets/buscar.json').then(r => r.json()).then(lista => {
        const t = decodeURIComponent(q || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
        const sale = t ? lista.filter(x => (x.t + ' ' + (x.k || '')).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(t)) : lista;
        return new Response(JSON.stringify(sale), {headers: {'Content-Type': 'application/json'}});
      });
    }
    if (/\.php(\?|$)/.test(url)) {
      if (op && op.method && op.method.toUpperCase() === 'POST') demoAviso('guardar');
      return Promise.resolve(new Response(JSON.stringify({ok: true, demo: true}), {headers: {'Content-Type': 'application/json'}}));
    }
    return fetchReal(u, op);
  };

  // ---------- Formularios y enlaces desactivados ----------
  document.addEventListener('submit', e => { e.preventDefault(); e.stopPropagation(); demoAviso('guardar'); }, true);
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[data-demo]');
    if (a) { e.preventDefault(); e.stopPropagation(); demoAviso(a.dataset.demo); }
  }, true);

  // ---------- Franja de la demo ----------
  const css = document.createElement('style');
  css.textContent = `
    .demo-franja{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:12px;
      padding:8px 10px 8px 14px;border-radius:999px;background:rgba(10,14,24,.92);color:#e8eef6;font:600 13px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;
      box-shadow:0 10px 30px rgba(0,0,0,.35),0 0 0 1px rgba(255,255,255,.08);backdrop-filter:blur(8px);max-width:calc(100vw - 24px)}
    .demo-franja b{color:#4fe3ff;font-weight:700}
    .demo-franja a{color:#0a0e18;background:#e8eef6;text-decoration:none;padding:7px 12px;border-radius:999px;white-space:nowrap}
    .demo-franja a:hover{background:#fff}
    .demo-franja button{all:unset;cursor:pointer;color:#9aa6b8;padding:4px 6px;border-radius:6px}
    .demo-franja button:hover{color:#fff}
    .demo-franja :focus-visible{outline:2px solid #4fe3ff;outline-offset:2px}
    .demo-aviso{position:fixed;left:50%;bottom:70px;transform:translate(-50%,12px);z-index:2147483001;max-width:min(560px,calc(100vw - 32px));
      padding:12px 16px;border-radius:12px;background:#0a0e18;color:#e8eef6;font:500 14px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;
      box-shadow:0 12px 30px rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
    .demo-aviso.ver{opacity:1;transform:translate(-50%,0)}
    @media (max-width:640px){.demo-franja span.largo{display:none}}
    html.es-panel .demo-franja{display:none}
  `;
  document.head.appendChild(css);
  function franja() {
    if (window.top !== window || sessionStorage.getItem('demo-sin-franja')) return;
    const d = document.createElement('div');
    d.className = 'demo-franja';
    d.innerHTML = '<span><b>Demo</b> <span class="largo">· app real con datos personales quitados</span></span>' +
      '<a href="' + volverA() + '">Volver al portfolio</a><button type="button" aria-label="Ocultar esta franja">✕</button>';
    d.querySelector('button').onclick = () => { d.remove(); try { sessionStorage.setItem('demo-sin-franja', '1'); } catch (e) {} };
    document.body.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', franja); else franja();
})();
