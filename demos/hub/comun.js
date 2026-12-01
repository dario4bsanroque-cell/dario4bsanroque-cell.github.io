// Demo pública del HUD de mi app de estudio (datos inventados).
// Evita que el foco de los botones mueva la página que contiene esta demo.
(function () {
  const f = HTMLElement.prototype.focus;
  HTMLElement.prototype.focus = function () { return f.call(this, {preventScroll: true}); };
})();
// Arranca cuando la página que la contiene avisa de que se ve (o sola si se abre aparte)
window.alVerse = function (arrancar) {
  let hecho = false;
  const ir = () => { if (!hecho) { hecho = true; arrancar(); } };
  if (window.top === window) { setTimeout(ir, 300); return; }
  addEventListener('message', e => { if (e.data === 'demo:play') ir(); });
};
