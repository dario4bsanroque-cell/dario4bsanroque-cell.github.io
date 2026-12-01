/*
 * Iconos propios de 2º DAW (estilo línea fina, como un HUD), en lugar de los emojis de Windows.
 * Cambia solo cada emoji del texto de la página por su icono (también lo que aparece después: avisos, paneles…).
 * No toca títulos, placeholders, <option> ni código. Si un emoji no tiene icono, se queda como está.
 *   ICONOS.svg('libro')  → el SVG de un icono, para usarlo a mano
 */
(function () {
  if (window.ICONOS) return;
  // Cada icono: dibujo en 24×24 (trazo = currentColor). «c» = color fijo (ok, ko, warn, oro, azul)
  const I = {
    ok: ['<circle cx="12" cy="12" r="9"/><path d="M7.5 12.5l3 3 6-6.5"/>', 'ok'],
    ko: ['<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>', 'ko'],
    alerta: ['<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.3v.2"/>', 'warn'],
    doc: ['<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 15.5h6M9 9h2.5"/>'],
    sync: ['<path d="M20 11a8 8 0 0 0-14.6-4.4M4 13a8 8 0 0 0 14.6 4.4"/><path d="M5 3v4h4M19 21v-4h-4"/>'],
    nota: ['<path d="M5 4h10v6"/><path d="M5 4v16h8"/><path d="M8 8h4M8 11.5h3"/><path d="M14.5 20l.6-3 5.4-5.4a1.6 1.6 0 0 1 2.3 2.3L17.4 19.3z"/>'],
    libro: ['<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/>'],
    calendario: ['<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h2M14 14h2M8 17h2"/>'],
    tarjetas: ['<rect x="7" y="3.5" width="11" height="15" rx="1.8" transform="rotate(8 12 11)"/><rect x="4" y="5.5" width="11" height="15" rx="1.8"/><path d="M7.5 10h4M7.5 13h4"/>'],
    lupa: ['<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5"/>'],
    subir: ['<path d="M4 15v4h16v-4"/><path d="M12 15V4M7.5 8.5L12 4l4.5 4.5"/>'],
    bajar: ['<path d="M4 15v4h16v-4"/><path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/>'],
    bandeja: ['<path d="M3.5 13l2.5-8h12l2.5 8v6.5h-17z"/><path d="M3.5 13H8l1.5 2.5h5L16 13h4.5"/>'],
    matraz: ['<path d="M9.5 3h5M10.5 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2l-5.5-10V3"/><path d="M7.5 15h9"/>'],
    prohibido: ['<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>', 'ko'],
    birrete: ['<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.5c3 2.2 8 2.2 11 0v-4.5M21.5 9.5v5"/>'],
    destellos: ['<path d="M10 3.5l1.6 4.4L16 9.5l-4.4 1.6L10 15.5l-1.6-4.4L4 9.5l4.4-1.6z"/><path d="M17.5 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>', 'azul'],
    diana: ['<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.2"/><circle cx="12" cy="12" r="1.6"/>'],
    crono: ['<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M10 3h4M18.5 6.5L20 5"/>'],
    carpeta: ['<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/>'],
    baja: ['<path d="M3.5 4v16.5H20"/><path d="M7 8l4 4.5 3-2.5 5 5.5"/><path d="M19 12v3.5h-3.5"/>'],
    sube: ['<path d="M3.5 4v16.5H20"/><path d="M7 16l4-4.5 3 2.5 5-5.5"/><path d="M19 12V8.5h-3.5"/>'],
    barras: ['<path d="M3.5 20.5H20.5"/><rect x="5.5" y="11" width="3" height="7"/><rect x="10.5" y="6" width="3" height="12"/><rect x="15.5" y="13.5" width="3" height="4.5"/>'],
    bombilla: ['<path d="M9 17.5h6M10 20.5h4"/><path d="M8.2 14.5A6 6 0 1 1 15.8 14.5c-.8.7-1.3 1.6-1.3 3H9.5c0-1.4-.5-2.3-1.3-3z"/>', 'warn'],
    portapapeles: ['<rect x="5" y="4.5" width="14" height="16.5" rx="2"/><rect x="9" y="3" width="6" height="3.5" rx="1"/><path d="M8.5 11h7M8.5 14.5h7M8.5 18h4"/>'],
    casa: ['<path d="M3.5 11L12 4l8.5 7"/><path d="M6 9.5V20h4.5v-5.5h3V20H18V9.5"/>'],
    micro: ['<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>'],
    libros: ['<path d="M4 4.5h4v15H4zM8 6.5h4v13H8z"/><path d="M13 7.3l3.6-1.2 4.4 12.5-3.6 1.2z"/>'],
    codigo: ['<path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5l-3 14"/>', 'azul'],
    llama: ['<path d="M12 21c-3.9 0-6.5-2.6-6.5-6 0-3.5 2.6-5.2 3.4-8.5 1.8 1.2 2.6 3 2.6 4.6 1-.8 1.6-2.1 1.6-3.6 2.8 1.8 5.4 4.6 5.4 7.5 0 3.4-2.6 6-6.5 6z"/><path d="M12 21c-1.6 0-2.7-1.1-2.7-2.6 0-1.6 1.3-2.5 1.9-3.9 1.8 1 3.5 2.3 3.5 3.9 0 1.5-1.1 2.6-2.7 2.6z"/>', 'fuego'],
    copa: ['<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4.5c0 3 1.2 4.5 3.4 4.8M16.5 6h3c0 3-1.2 4.5-3.4 4.8M12 13.5v3.5M8.5 20.5h7M9.5 17h5v3.5h-5z"/>', 'oro'],
    bd: ['<ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>'],
    enlace: ['<path d="M10 14a4 4 0 0 0 5.7.3l3-3a4 4 0 0 0-5.7-5.7l-1.4 1.4"/><path d="M14 10a4 4 0 0 0-5.7-.3l-3 3a4 4 0 0 0 5.7 5.7l1.4-1.4"/>'],
    movil: ['<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M10.5 18.5h3"/>'],
    alarma: ['<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M4 5.5L6.5 3M20 5.5L17.5 3"/>'],
    luna: ['<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5 8 8 0 1 0 19.5 14.5z"/>'],
    mitad: ['<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17a8.5 8.5 0 0 0 0-17z" fill="currentColor"/>'],
    sol: ['<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>'],
    monitor: ['<rect x="3" y="4" width="18" height="12.5" rx="1.8"/><path d="M9 20.5h6M12 16.5v4"/>'],
    disquete: ['<path d="M4 4h12.5L20 7.5V20H4z"/><path d="M8 4v5h7V4M7.5 20v-6h9v6"/>'],
    arena: ['<path d="M6.5 3h11M6.5 21h11M7.5 3c0 5 9 5 9 9s-9 4-9 9M16.5 3c0 5-9 5-9 9s9 4 9 9"/>'],
    llave: ['<circle cx="8" cy="15" r="4.5"/><path d="M11.2 11.8L20 3M16.5 6.5l2.5 2.5M14 9l2 2"/>', 'oro'],
    chincheta: ['<path d="M9 3.5h6l-1 5.5 3.5 3.5h-11L10 9z"/><path d="M12 12.5V21"/>', 'ko'],
    claqueta: ['<rect x="3.5" y="9" width="17" height="11.5" rx="1.5"/><path d="M3.5 9l1-4.5 16 3.5M8 5.2l2.5 4M13 6.3l2.5 4"/>'],
    camara: ['<rect x="3" y="6.5" width="13" height="11" rx="2"/><path d="M16 10.5l5-3v9l-5-3z"/>'],
    sofa: ['<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5.5H3zM5.5 17.5V20M18.5 17.5V20"/>'],
    cohete: ['<path d="M14.5 4.5c3-1.5 5-1 5-1s.5 2-1 5L13 14l-3-3z"/><path d="M10 11l-4 .5-2.5 2.5 4 1M13 14l-.5 4-2.5 2.5-1-4M8 16l-3.5 3.5"/><circle cx="15.5" cy="8.5" r="1.3"/>', 'azul'],
    ventana: ['<rect x="3.5" y="4.5" width="17" height="15" rx="1.8"/><path d="M3.5 9h17M6.5 6.8h.1M9 6.8h.1"/>'],
    puno: ['<path d="M7 10.5V8a1.5 1.5 0 0 1 3 0v1.5V7a1.5 1.5 0 0 1 3 0v2.5V7.8a1.5 1.5 0 0 1 3 0v2.7-1a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1a6 6 0 0 1-6-6v-2.5a1.5 1.5 0 0 1 3 0"/>'],
    pregunta: ['<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.8 2.1c-.8.5-1.3 1-1.3 2M12 16.8v.2"/>'],
    bandera: ['<path d="M5 21V4M5 4.5h12l-2.5 4 2.5 4H5"/>'],
    herramientas: ['<path d="M14.5 6.5a4 4 0 0 0 5 5L20 12l-8.5 8.5a2.1 2.1 0 0 1-3-3L17 9l.5-.5a4 4 0 0 1-3-2z"/><path d="M4 4l4 4M3.5 7.5l4-4"/>'],
    lapiz: ['<path d="M4 20l1-4.5L16 4.5a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="M14 6.5l3 3"/>'],
    paleta: ['<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.5-1.8-.4-1.4.4-2.7 1.9-2.7H17a3.5 3.5 0 0 0 3.5-3.5C20.5 7.3 16.7 3.5 12 3.5z"/><circle cx="8" cy="11" r="1"/><circle cx="11" cy="7.5" r="1"/><circle cx="15.5" cy="8.5" r="1"/>'],
    py: ['<path d="M12 3.5c-4 0-4.5 1.5-4.5 3V9h5v1H5.5C3.8 10 3 11.5 3 13.5s.8 3.5 2.5 3.5H7.5v-2.5c0-1.6 1.3-3 3-3h5c1.4 0 2.5-1.1 2.5-2.5v-2c0-1.5-1.5-3-6-3z"/><path d="M12 20.5c4 0 4.5-1.5 4.5-3V15h-5v-1h7c1.7 0 2.5-1.5 2.5-3.5"/><circle cx="10" cy="6" r=".6"/>'],
    php: ['<ellipse cx="12" cy="12" rx="9.5" ry="6"/><path d="M6.5 14.5l1-5h2a1.2 1.2 0 0 1 1 1.6c-.3 1-1 1.4-2 1.4H7M11.5 8l-1.3 6.5M11 11.2h2.5l-.6 3.3M15.5 14.5l1-5h2a1.2 1.2 0 0 1 1 1.6c-.3 1-1 1.4-2 1.4H16"/>'],
    rayo: ['<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>', 'warn'],
    campana: ['<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'],
    marcador: ['<path d="M6.5 3.5h11V21L12 17l-5.5 4z"/>'],
    numeros: ['<path d="M4 8l2-1.5V17M9.5 9a2 2 0 0 1 4 0c0 2-4 4-4 8h4M16 7.5h3.5l-2 3a2.8 2.8 0 1 1-2 4.8"/>'],
    ojo: ['<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'],
    nuevo: ['<path d="M12 2.5l2.4 3.5 4.1-.9-.9 4.1 3.4 2.4-3.4 2.4.9 4.1-4.1-.9L12 21.5l-2.4-3.5-4.1.9.9-4.1L3 12.4l3.4-2.4-.9-4.1 4.1.9z"/><path d="M9.5 12.5l1.8 1.8 3.2-3.6"/>', 'azul'],
    zip: ['<path d="M6 3h8l4 4v14H6z"/><path d="M11 3v2h1.5v2H11v2h1.5v2H11v2.5h1.5V16H11"/>'],
    globo: ['<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z"/>'],
    imagen: ['<rect x="3.5" y="4.5" width="17" height="15" rx="1.8"/><circle cx="9" cy="9.5" r="1.7"/><path d="M3.5 17l5-4.5 4 3.5 3-2.5 5 4"/>'],
    letras: ['<path d="M3.5 18L8 6l4.5 12M5.2 14h5.6M15 12.5a2.8 2.8 0 1 1 0 4.3M20.5 11v7"/>'],
    fiesta: ['<path d="M4 20l4.5-12L16 15.5z"/><path d="M13 5.5c.5-1 1.5-1.5 2.5-1M18 9c1-.6 2-.4 2.5.2M15.5 3.5v.1M20.5 5.5v.1M19 13v.1"/>', 'oro'],
    altavoz: ['<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>'],
    silencio: ['<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'],
    taza: ['<path d="M4.5 9h11v6a4 4 0 0 1-4 4h-3a4 4 0 0 1-4-4z"/><path d="M15.5 10.5h1.5a2.5 2.5 0 0 1 0 5h-1.5M8 3.5c-.6 1 .6 1.7 0 2.7M11.5 3.5c-.6 1 .6 1.7 0 2.7"/>'],
    recibo: ['<path d="M5.5 3h13v18l-2.2-1.5-2.1 1.5-2.2-1.5-2.1 1.5-2.2-1.5-2.2 1.5z"/><path d="M8.5 8h7M8.5 11.5h7M8.5 15h4"/>'],
    papelera: ['<path d="M4.5 6.5h15M9.5 6.5V4h5v2.5M6.5 6.5l1 14h9l1-14M10 10.5v6M14 10.5v6"/>'],
    robot: ['<rect x="5" y="8" width="14" height="11" rx="2.5"/><path d="M12 4.5V8M9.5 12.5v.5M14.5 12.5v.5M9.5 16h5M3 12.5v3M21 12.5v3"/><circle cx="12" cy="3.8" r="1"/>', 'azul'],
    antena: ['<path d="M12 13v8M8.5 21h7"/><circle cx="12" cy="11" r="2"/><path d="M8 7a5.6 5.6 0 0 0 0 8M16 7a5.6 5.6 0 0 1 0 8M5.2 4.5a9.5 9.5 0 0 0 0 13M18.8 4.5a9.5 9.5 0 0 1 0 13"/>'],
    corazon: ['<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>', 'ok'],
    roto: ['<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/><path d="M12 7.4l-1.5 4 3 2-1.5 3.5"/>', 'ko'],
    fugaz: ['<path d="M15 8.5l1.2 2.6 2.8.4-2 2 .5 2.8-2.5-1.4-2.5 1.4.5-2.8-2-2 2.8-.4z"/><path d="M3 21l6.5-6.5M3.5 16.5L8 12M7.5 20.5L12 16"/>', 'oro'],
    escudo: ['<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'],
    caja: ['<path d="M3.5 7.5L12 3.5l8.5 4v9L12 20.5l-8.5-4z"/><path d="M3.5 7.5L12 11.5l8.5-4M12 11.5v9"/>'],
    engranaje: ['<circle cx="12" cy="12" r="3"/><path d="M12 2.8l1.5 2.4 2.8-.6.6 2.8 2.4 1.5-1.2 2.6 1.2 2.6-2.4 1.5-.6 2.8-2.8-.6L12 21.2l-1.5-2.4-2.8.6-.6-2.8-2.4-1.5 1.2-2.6-1.2-2.6 2.4-1.5.6-2.8 2.8.6z"/>'],
    candado: ['<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5"/>'],
    escoba: ['<path d="M19.5 3.5l-7 7M12.5 10.5l1.5 1.5-1 3.5L7 21.5 3 17.5l6-6 3.5-1z"/><path d="M6 19l2-2M8 20.5l1.5-1.5"/>'],
    clip: ['<path d="M19 11.5l-7.2 7.2a4.5 4.5 0 0 1-6.4-6.4l7.8-7.8a3 3 0 0 1 4.3 4.3l-7.6 7.6a1.5 1.5 0 0 1-2.1-2.1l7-7"/>'],
    cubiertos: ['<path d="M6 3v6a2 2 0 0 0 4 0V3M8 3v18M17.5 3c-1.8 0-3 2.5-3 6s1 4 3 4V3zM17.5 13v8"/>'],
    mano: ['<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11V4a1.5 1.5 0 0 1 3 0v7-5.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.8 0-4.5-1.5-6-4l-2-3.5a1.5 1.5 0 0 1 2.6-1.5z"/>'],
    power: ['<path d="M12 3v8M7 6a8 8 0 1 0 10 0"/>'],
    pausa: ['<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>'],
    galleta: ['<path d="M20.5 12.5A8.5 8.5 0 1 1 11.5 3.5a3 3 0 0 0 3.5 3.5 3 3 0 0 0 3 3 2.5 2.5 0 0 0 2.5 2.5z"/><path d="M8.5 9.5h.1M7.5 14h.1M11.5 13h.1M12 17h.1M16 15.5h.1"/>'],
    cerebro: ['<path d="M9.5 4.5A3 3 0 0 0 6.5 7a3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3 2.5 2.5 0 0 0 2.5-2.5V7a2.5 2.5 0 0 0-2.5-2.5zM14.5 4.5A3 3 0 0 1 17.5 7a3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3A2.5 2.5 0 0 1 12 17.5"/><path d="M8.5 10.5h1.5M14 13.5h1.5"/>'],
    megafono: ['<path d="M4 10v4h3l8 4.5v-13L7 10z"/><path d="M7 14l1 5h2.5l-1-4.4M18.5 9.5a3 3 0 0 1 0 5"/>'],
    satelite: ['<path d="M9 9l6 6M7.5 10.5l3-3 6 6-3 3z"/><path d="M4.5 7.5l3-3 3 3-3 3zM13.5 16.5l3-3 3 3-3 3zM14.5 20.5a6 6 0 0 0 6-6"/>', 'azul'],
    orbita: ['<circle cx="12" cy="12" r="2.5"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(-25 12 12)"/><circle cx="20" cy="8.5" r="1.1" fill="currentColor"/>', 'azul'],
    reactor: ['<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.2"/><path d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21M5.6 5.6l2.5 2.5M15.9 15.9l2.5 2.5M5.6 18.4l2.5-2.5M15.9 8.1l2.5-2.5"/>', 'azul'],
    punto_verde: ['<circle cx="12" cy="12" r="6.5" fill="currentColor"/>', 'ok'],
    punto_naranja: ['<circle cx="12" cy="12" r="6.5" fill="currentColor"/>', 'warn'],
    punto_amarillo: ['<rect x="5.5" y="5.5" width="13" height="13" rx="2" fill="currentColor"/>', 'oro'],
    punto_verde_c: ['<rect x="5.5" y="5.5" width="13" height="13" rx="2" fill="currentColor"/>', 'ok'],
    tomate: ['<circle cx="12" cy="13.5" r="7.5"/><path d="M12 6V3.5M9 5.5c1 1 2 1.2 3 .5 1 .7 2 .5 3-.5"/>', 'ko'],
    volcan: ['<path d="M3 20.5l5-9h2.5l1.5-2 1.5 2H16l5 9z"/><path d="M11 6.5L10 3.5M13 6.5l1-3M12 6V3"/>', 'ko'],
    flecha_v: ['<path d="M9 15l-5-5 5-5"/><path d="M4 10h10a6 6 0 0 1 0 12h-2"/>'],
    estrella: ['<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/>', 'oro'],
    info: ['<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8v.2"/>', 'azul'],
  };
  const MAPA = {
    '✅': 'ok', '❌': 'ko', '⚠️': 'alerta', '⚠': 'alerta', '📄': 'doc', '🔄': 'sync', '🔁': 'sync', '📝': 'nota', '📖': 'libro', '📘': 'libro', '📙': 'libro', '📗': 'libro', '📕': 'libro',
    '📅': 'calendario', '🗓️': 'calendario', '🗓': 'calendario', '📆': 'calendario', '🃏': 'tarjetas', '🔍': 'lupa', '🔎': 'lupa', '📤': 'subir', '📥': 'bandeja', '⬇️': 'bajar', '⬇': 'bajar',
    '🧪': 'matraz', '🚫': 'prohibido', '🎓': 'birrete', '✨': 'destellos', '🎯': 'diana', '⏱': 'crono', '⏱️': 'crono', '📂': 'carpeta', '📁': 'carpeta', '🗂': 'carpeta', '🗂️': 'carpeta',
    '📉': 'baja', '📈': 'sube', '📊': 'barras', '💡': 'bombilla', '📋': 'portapapeles', '🏠': 'casa', '🎙': 'micro', '🎙️': 'micro', '📚': 'libros', '🧩': 'codigo', '🔥': 'llama', '🏆': 'copa',
    '🗄️': 'bd', '🗄': 'bd', '🔗': 'enlace', '📱': 'movil', '⏰': 'alarma', '🌓': 'mitad', '🌗': 'mitad', '🌙': 'luna', '☀️': 'sol', '☀': 'sol', '🖥': 'monitor', '🖥️': 'monitor', '💾': 'disquete',
    '⏳': 'arena', '⌛': 'arena', '🔑': 'llave', '📌': 'chincheta', '🎬': 'claqueta', '🎥': 'camara', '🛋️': 'sofa', '🛋': 'sofa', '🚀': 'cohete', '🪟': 'ventana', '✊': 'puno', '❓': 'pregunta',
    '🏁': 'bandera', '🛠': 'herramientas', '🛠️': 'herramientas', '⚙️': 'engranaje', '⚙': 'engranaje', '✏️': 'lapiz', '✒️': 'lapiz', '🎨': 'paleta', '🐍': 'py', '🐘': 'php', '⚡': 'rayo',
    '🔔': 'campana', '🔖': 'marcador', '🔢': 'numeros', '👁': 'ojo', '👁️': 'ojo', '👀': 'ojo', '🆕': 'nuevo', '🗜️': 'zip', '🗜': 'zip', '📦': 'caja', '🌐': 'globo', '🖼️': 'imagen', '🖼': 'imagen',
    '🔤': 'letras', '🎉': 'fiesta', '🔊': 'altavoz', '🔇': 'silencio', '☕': 'taza', '🧾': 'recibo', '🗑': 'papelera', '🗑️': 'papelera', '🤖': 'robot', '📡': 'antena', '💚': 'corazon', '💔': 'roto',
    '🌠': 'fugaz', '🛡': 'escudo', '🛡️': 'escudo', '🔒': 'candado', '🧹': 'escoba', '📎': 'clip', '🍽️': 'cubiertos', '🍽': 'cubiertos', '👋': 'mano', '⏻': 'power', '⏸': 'pausa', '⏸️': 'pausa',
    '🍪': 'galleta', '🧠': 'cerebro', '📢': 'megafono', '🛰': 'satelite', '🛰️': 'satelite', '💫': 'orbita', '🟢': 'punto_verde', '🟠': 'punto_naranja', '🟨': 'punto_amarillo', '🟩': 'punto_verde_c',
    '🍅': 'tomate', '🌋': 'volcan', '↩': 'flecha_v', '↩️': 'flecha_v', '⭐': 'estrella', '★': 'estrella', 'ℹ️': 'info', '⇅': 'sync',
  };
  const COLOR = {ok: '#22c55e', ko: '#ef4444', warn: '#f59e0b', oro: '#f5b301', azul: 'var(--c,#1aa7ff)', fuego: '#ff7a18'};

  const svg = (id, extra = '') => {
    const d = I[id]; if (!d) return '';
    const c = d[1] ? ` style="color:${COLOR[d[1]]}"` : '';
    return `<svg class="ico${extra}" viewBox="0 0 24 24" aria-hidden="true"${c}>${d[0]}</svg>`;
  };
  const st = document.createElement('style');
  st.textContent = `svg.ico{width:1.15em;height:1.15em;vertical-align:-.2em;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none;overflow:visible}
.ti svg.ico,.ic svg.ico{width:1.35em;height:1.35em}
h1 svg.ico,h2 svg.ico{stroke-width:1.6}
@media (prefers-color-scheme: dark){svg.ico{filter:drop-shadow(0 0 2px rgba(92,225,255,.25))}}
:root[data-theme=dark] svg.ico{filter:drop-shadow(0 0 2px rgba(92,225,255,.25))}
:root[data-theme=light] svg.ico{filter:none}`;
  document.head.appendChild(st);

  const claves = Object.keys(MAPA).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const RX = new RegExp('(' + claves.join('|') + ')\\uFE0F?', 'gu');
  const NO = /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|SELECT|CODE|PRE|SVG|TITLE|NOSCRIPT|CANVAS)$/;

  function cambiar(raiz) {
    if (!raiz) return;
    const textos = [];
    if (raiz.nodeType === 3) textos.push(raiz);
    else {
      if (raiz.nodeType !== 1 || NO.test(raiz.nodeName) || raiz.closest && raiz.closest('svg, [data-sin-iconos], textarea, pre, code, select')) return;
      const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {acceptNode: n => {
        const p = n.parentElement;
        if (!p || NO.test(p.nodeName) || p.closest('svg, [data-sin-iconos], pre, code, select, textarea')) return NodeFilter.FILTER_REJECT;
        RX.lastIndex = 0; return RX.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }});
      while (w.nextNode()) textos.push(w.currentNode);
    }
    for (const n of textos) {
      const p = n.parentElement;
      if (!p || NO.test(p.nodeName) || p.closest('svg, [data-sin-iconos], pre, code, select, textarea')) continue;
      RX.lastIndex = 0;
      if (!RX.test(n.nodeValue)) continue;
      RX.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let ult = 0, m;
      const t = n.nodeValue;
      while ((m = RX.exec(t))) {
        if (m.index > ult) frag.appendChild(document.createTextNode(t.slice(ult, m.index)));
        const tmp = document.createElement('span'); tmp.innerHTML = svg(MAPA[m[1]]);
        const s = tmp.firstChild; if (s) { s.setAttribute('data-e', m[1]); frag.appendChild(s); } else frag.appendChild(document.createTextNode(m[0]));
        ult = m.index + m[0].length;
      }
      if (ult < t.length) frag.appendChild(document.createTextNode(t.slice(ult)));
      n.replaceWith(frag);
    }
  }
  let ocupado = false;
  const obs = new MutationObserver(ms => {
    if (ocupado) return;
    ocupado = true;
    try { for (const m of ms) { if (m.type === 'characterData') cambiar(m.target); else m.addedNodes.forEach(cambiar); } }
    finally { ocupado = false; }
  });
  function empezar() {
    cambiar(document.body);
    obs.observe(document.body, {childList: true, subtree: true, characterData: true});
  }
  window.ICONOS = {svg, mapa: MAPA, cambiar};
  if (document.body) empezar(); else document.addEventListener('DOMContentLoaded', empezar);
})();
