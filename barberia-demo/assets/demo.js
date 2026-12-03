/* Demo estática de Barbería Contrapelo para el portfolio.
 * La app real es PHP + MySQL; aquí cada pantalla es una página ya generada,
 * así que lo que necesita el servidor se simula o muestra un aviso. */
(function () {
  'use strict';
  var yo = document.currentScript;
  var RAIZ = (yo && yo.getAttribute('data-raiz')) || '';
  var MAPA = window.DEMO_MAPA || {};
  var enMarco = window.self !== window.top;   // dentro del móvil del portfolio
  var CITA_EJEMPLO = 'cita.php?t=7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d';

  // Sin servidor: que el JavaScript de la app use su versión sin fetch (navegar de página en página)
  window.fetch = function () { return Promise.reject(new Error('demo')); };

  function ir(clave, aviso) {
    if (aviso) { try { sessionStorage.setItem('demo-aviso', aviso); } catch (e) {} }
    location.href = RAIZ + MAPA[clave];
  }
  function claveDe(ruta, params) {
    var p = new URLSearchParams();
    Object.keys(params).sort().forEach(function (k) { p.append(k, params[k]); });
    var q = p.toString();
    return ruta + (q ? '?' + q : '');
  }
  function leer(clave) {
    var i = clave.indexOf('?'), o = {};
    new URLSearchParams(i < 0 ? '' : clave.slice(i + 1)).forEach(function (v, k) { o[k] = v; });
    return { ruta: i < 0 ? clave : clave.slice(0, i), p: o };
  }
  // Busca la página más parecida que sí está en la demo (mismo paso, mismo servicio…)
  function parecida(clave) {
    var b = leer(clave), mejor = null, puntos = -1;
    Object.keys(MAPA).forEach(function (k) {
      var c = leer(k);
      if (c.ruta !== b.ruta) return;
      var s = 0;
      ['paso', 'servicio', 'barbero', 'fecha', 'hora', 'vista', 'id'].forEach(function (n, i) {
        if (b.p[n] !== undefined && c.p[n] === b.p[n]) s += 10 - i;
      });
      if (b.p.paso && c.p.paso !== b.p.paso) s -= 100;
      if (s > puntos) { puntos = s; mejor = k; }
    });
    return mejor;
  }
  function navegar(clave) {
    if (MAPA[clave]) return ir(clave);
    var otra = parecida(clave);
    if (otra) return ir(otra, 'En la demo solo están algunas combinaciones: te enseño una parecida.');
    aviso('Esta pantalla no está en la demo.');
  }

  // ---------- Aviso flotante ----------
  var caja;
  function aviso(texto) {
    if (!caja) {
      caja = document.createElement('div');
      caja.setAttribute('role', 'status');
      caja.style.cssText = 'position:fixed;left:50%;bottom:76px;transform:translateX(-50%);z-index:10000;max-width:min(92vw,460px);' +
        'background:#2A2A2A;color:#fff;padding:12px 16px;border-radius:12px;font:500 15px/1.4 system-ui,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.3);transition:opacity .3s';
      document.body.appendChild(caja);
    }
    caja.textContent = texto; caja.style.opacity = '1';
    clearTimeout(caja._t); caja._t = setTimeout(function () { caja.style.opacity = '0'; }, 3800);
  }

  // ---------- Franja de la demo ----------
  function franja() {
    var f = document.createElement('div');
    f.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:9999;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;' +
      'padding:8px 12px;background:#16233A;color:#fff;font:600 14px/1.3 system-ui,sans-serif';
    f.innerHTML = '<span>Demo · app PHP + MySQL con datos inventados. Los cambios no se guardan.</span>' +
      (enMarco ? '' : '<a style="color:#16233A;background:#fff;border-radius:999px;padding:5px 12px;text-decoration:none" href="' + RAIZ + '../">Volver al portfolio</a>') +
      '<button type="button" aria-label="Ocultar esta franja" style="background:none;border:0;color:#fff;font:inherit;cursor:pointer;padding:4px 8px">✕</button>';
    f.querySelector('button').onclick = function () { f.remove(); document.body.style.paddingBottom = ''; };
    document.body.appendChild(f);
    document.body.style.paddingBottom = '56px';
  }

  document.addEventListener('DOMContentLoaded', function () {
    franja();
    try {
      var a = sessionStorage.getItem('demo-aviso');
      if (a) { sessionStorage.removeItem('demo-aviso'); setTimeout(function () { aviso(a); }, 300); }
    } catch (e) {}
  });

  // ---------- Enlaces ----------
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-demo]');
    if (!a) return;
    e.preventDefault();
    var t = a.getAttribute('data-demo');
    if (t === 'whatsapp') aviso('En la app real se abre WhatsApp con el mensaje ya escrito.');
    else if (t === 'ics') aviso('En la app real se descarga la cita para añadirla al calendario (.ics).');
    else navegar(a.getAttribute('data-demo-clave'));
  }, true);

  // ---------- Formularios ----------
  document.addEventListener('submit', function (e) {
    var f = e.target, ruta = f.getAttribute('data-demo-accion');
    if (!ruta) return;
    e.preventDefault();
    var metodo = (f.getAttribute('method') || 'get').toLowerCase();
    if (metodo === 'get') {
      var datos = {}, fd = new FormData(f);
      fd.forEach(function (v, k) { if (typeof v === 'string') datos[k] = v; });
      if (e.submitter && e.submitter.name) datos[e.submitter.name] = e.submitter.value;
      Object.keys(datos).forEach(function (k) { if (datos[k] === '') delete datos[k]; });
      return navegar(claveDe(ruta, datos));
    }
    if (ruta === 'reservar.php') return ir(CITA_EJEMPLO, 'Cita reservada (en la demo te enseño una de ejemplo).');
    if (ruta === 'panel/login.php') return ir('panel/agenda.php', 'Has entrado como admin (en la demo no hace falta contraseña).');
    if (ruta === 'cancelar.php') return aviso('En la app real aquí se busca la cita por código y móvil y se cancela. En la demo no se cancela nada.');
    aviso('En la demo no se guardan los cambios. En la app real esto se guarda en la base de datos.');
  }, true);
})();
