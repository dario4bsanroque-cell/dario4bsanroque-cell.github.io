/* Portfolio · idioma (ES/EN), demos del proyecto y email protegido */
(function () {
  'use strict';
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));

  // ---------- Textos en inglés (el español va escrito en el HTML) ----------
  const EN = {
    'saltar': 'Skip to content',
    'nav.proyectos': 'Projects', 'nav.trayectoria': 'Background', 'nav.contacto': 'Contact',
    'rol': 'Junior web developer · Seville, Spain',
    'titulo': 'I build web tools that get used every day.',
    'entradilla': 'I’m in my second year of Web Application Development. My strength is <strong>front-end</strong> (HTML, CSS, JavaScript and React), and I can handle <strong>back-end</strong> work with PHP, Node.js and Python. The best proof is the app I study with every day: I designed it and built it with the help of Claude, Anthropic’s AI.',
    'cta.proyecto': 'Try my study app', 'cta.cv': 'Download CV (PDF)',
    'ahora.estudio.t': 'Studying', 'ahora.estudio.d': 'Web Application Development (2nd year), IES Isidro de Arcenegui',
    'ahora.busco.t': 'Looking for', 'ahora.busco.d': 'An internship or first job, remote or in Seville',
    'hub.seccion': 'Main project', 'hub.titulo': 'My study hub for the Web Development course',
    'hub.resumen': 'A PHP website plus a Python desktop app that bring the whole course together: subjects, exercises, deadlines, attendance, notes and revision. It syncs with the school’s virtual classroom and tells me what to do each day.',
    'demo.inicio': 'Home', 'demo.asig': 'Subject', 'demo.agenda': 'Planner', 'demo.biblio': 'Library', 'demo.tarjetas': 'Flashcards', 'demo.sincro': 'Moodle sync', 'demo.entrada': 'App intro', 'demo.abrir': 'Open the full demo',
    'demo.pie': 'This is the real app (in Spanish): click around, move between pages, search and switch themes with the 🎨 button. Personal data has been removed, and anything that needs the server or my PC (saving, opening files, running tests) shows a note instead.',
    'hub.p.t': 'The problem', 'hub.p.d': 'Six subjects, each with its own virtual classroom, PDFs, assignments and dates. I wasted time looking for things and missed deadlines.',
    'hub.s.t': 'What I built', 'hub.s.d': 'A tool that gathers and organises everything: it opens each exercise with its brief, warns me about what’s due, tests my PHP and Laravel assignments and keeps track of absences.',
    'hub.c.t': 'How it’s built', 'hub.c.d': 'Over 17,000 lines of code written with the help of Claude (AI): I decide what it does and how it looks, test it every day and maintain it. Framework-free PHP for the website, JavaScript and CSS for the interface and animations, Python with pywebview for the desktop app, and Git to keep it in sync across two computers.',
    'hub.funciones': 'What it does',
    'f1.t': 'Syncs with Moodle.', 'f1.d': 'I log in myself; the app downloads what’s new, files it under the right unit and updates the planner.',
    'f2.t': 'Tests and reviews exercises.', 'f2.d': 'Runs test cases against my PHP and Laravel assignments and tells me what fails, without giving away the answer.',
    'f3.t': 'Plans the week.', 'f3.d': 'Timetable, deadlines and exams, a daily study plan and spaced-repetition flashcards.',
    'f4.t': 'Organises course material.', 'f4.d': 'A library of every PDF and example in the course, sorted by type, searchable and without duplicates.',
    'f5.t': 'Lives in the taskbar.', 'f5.d': 'A Windows panel with the current class, a study timer and what’s due next.',
    'f6.t': 'Changes its look.', 'f6.d': 'Three complete visual themes, each with its own light and dark mode and its own animations.',
    'tec': 'Tech',
    'barb.seccion': 'Built with my AI agents',
    'barb.resumen': 'A booking app for a neighbourhood barber shop (the business is made up). Customers book in four steps from their phone and the shop runs its schedule, takings and clients from a dashboard. I built it with my “web factory”: five Claude Code agents that design, code, test, check privacy and prepare the release. I set them up and directed the process.',
    'barb.l1': 'Four-step booking with real free slots and no double bookings.',
    'barb.l2': 'Dashboard with daily and weekly schedule, daily takings and client records.',
    'barb.l3': 'WhatsApp notice and an appointment you can add to your calendar.',
    'barb.l4': 'Security: CSRF, prepared statements, hashed passwords and rate limiting.',
    'barb.demo': 'Try the demo',
    'barb.codigo': 'View the code',
    'barb.nota': 'The demo shows the real screens with made-up data. You can book and open the dashboard, but nothing is saved.',
    'forja.seccion': 'Another project',
    'forja.resumen': 'A gym app I use with two friends, each on our own phone (iPhone and Android). It installs from the browser like any other app and stores data in the cloud, so progress is the same on phone and PC. I designed it and built it with the help of Claude.',
    'forja.l1': 'An account for each of us, an initial assessment and a personal plan.',
    'forja.l2': 'Rest timer, set logging and body weight.',
    'forja.l3': 'Heat map of the muscles worked.',
    'forja.l4': 'Levels, achievements and a leaderboard to compete with each other.',
    'forja.l5': 'Strength ranks for every exercise: compound lifts count the weight, isolation lifts mix strength and consistency in the ratio each one needs.',
    'forja.demo': 'Try the demo',
    'forja.codigo': 'View the code',
    'forja.nota': 'The demo is the real app with a sample user and no cloud connection: whatever you do stays in your browser.',
    'tray.titulo': 'Background',
    'tray.intro': 'I started with computer systems and networking and moved into web development. I’m used to balancing studies and work.',
    't2.f': 'May 2026 – now', 't2.t': 'Delivery driver · El Quijote', 't2.d': 'Home delivery by motorbike, alongside my studies.',
    't3.f': '2025 – now', 't3.t': 'Advanced Diploma in Web Application Development', 't3.d': 'IES Isidro de Arcenegui, Seville. In progress.',
    't4.t': 'IT technician (internship)', 't4.d': 'IES Isidro de Arcenegui. Computer maintenance and repair, user support and network troubleshooting.',
    't5.t': 'Diploma in Computer Systems and Networks', 't5.d': 'IES Isidro de Arcenegui, Seville.',
    'hab.titulo': 'Skills', 'hab.back': 'Back-end', 'hab.diseno': 'Design', 'hab.diseno.d': 'Figma, style guides, colour and accessible contrast',
    'hab.herr': 'Tools', 'hab.sis': 'Systems', 'hab.sis.d': 'PC assembly, Windows and Linux, networking',
    'hab.idiomas': 'Languages', 'hab.idiomas.d': 'Spanish (native), English (basic)',
    'contacto.titulo': 'Let’s talk', 'contacto.txt': 'I’m open to internships and a first job.',
    'contacto.email': 'Show my email',
    'pie': 'Hand-made with HTML, CSS and JavaScript',
  };
  const ES = {};
  $$('[data-i18n]').forEach(el => { ES[el.dataset.i18n] = el.textContent; });
  $$('[data-i18n-html]').forEach(el => { ES[el.dataset.i18nHtml] = el.innerHTML; });

  let lang = 'es';
  try { lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang') || (navigator.language || 'es').slice(0, 2); } catch (e) {}
  if (lang !== 'en') lang = 'es';

  function idioma(l) {
    lang = l;
    const D = l === 'en' ? EN : ES;
    document.documentElement.lang = l;
    $$('[data-i18n]').forEach(el => { const t = D[el.dataset.i18n]; if (t) el.textContent = t; });
    $$('[data-i18n-html]').forEach(el => { const t = D[el.dataset.i18nHtml]; if (t) el.innerHTML = t; });
    const b = $('#idioma');
    b.textContent = l === 'en' ? 'ES' : 'EN';
    b.setAttribute('aria-label', l === 'en' ? 'Cambiar idioma: español' : 'Change language: English');
    $$('#cv-boton, #cv-boton-2').forEach(a => { a.href = 'cv/cv-' + l + '.pdf'; });
    document.title = l === 'en' ? 'Darío García Gallego · Junior web developer' : 'Darío García Gallego · Desarrollador web junior';
    try { localStorage.setItem('lang', l); } catch (e) {}
    const aviso = $('#email-aviso'); if (aviso.dataset.ok) mostrarEmail();
  }
  $('#idioma').addEventListener('click', () => idioma(lang === 'en' ? 'es' : 'en'));
  if (lang === 'en') idioma('en');

  // ---------- Cabecera con borde al bajar ----------
  const cab = $('.cab');
  const borde = () => cab.classList.toggle('con-borde', scrollY > 8);
  addEventListener('scroll', borde, {passive: true}); borde();

  // ---------- Demos del proyecto: tamaño de la app (1280×800) escalado al hueco ----------
  const caja = $('.pantalla-marco');
  const escalar = () => {
    const w = caja.clientWidth;
    caja.classList.add('escala');
    caja.style.setProperty('--k', (w / 1280).toFixed(4));
  };
  if ('ResizeObserver' in window) new ResizeObserver(escalar).observe(caja); else addEventListener('resize', escalar);
  escalar();

  // ---------- Demos del proyecto: arrancan cuando se ven ----------
  const marco = $('#demo'), abrir = $('#demo-abrir');
  const play = () => { try { marco.contentWindow.postMessage('demo:play', '*'); } catch (e) {} };
  let visible = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => es.forEach(e => {
      visible = e.isIntersecting && e.intersectionRatio >= .5;
      if (visible) play();
    }), {threshold: [0, .5]}).observe(marco);
  } else { visible = true; }
  marco.addEventListener('load', () => { if (visible) play(); });
  const pest = $$('.pestanas button');
  pest.forEach(b => b.addEventListener('click', () => {
    pest.forEach(x => x.setAttribute('aria-selected', String(x === b)));
    marco.src = b.dataset.src;
    marco.title = 'Demo: ' + b.textContent;
    abrir.href = b.dataset.src.startsWith('2daw-hub/') ? '2daw-hub/menu.html' : b.dataset.src;
  }));
  // Flechas para moverse entre pestañas
  $('.pestanas').addEventListener('keydown', e => {
    const i = pest.indexOf(document.activeElement);
    if (i < 0 || !/Arrow(Left|Right)/.test(e.key)) return;
    const n = pest[(i + (e.key === 'ArrowRight' ? 1 : pest.length - 1)) % pest.length];
    n.focus(); n.click();
  });

  // ---------- Email: no está escrito en la página (así no lo recogen los robots de spam) ----------
  const partes = ['moc.liamg', 'euqornasb4oirad'];
  const email = () => partes.map(p => p.split('').reverse().join('')).reverse().join('@');
  function mostrarEmail() {
    const aviso = $('#email-aviso'), e = email();
    aviso.dataset.ok = '1';
    aviso.innerHTML = '';
    const a = document.createElement('a'); a.href = 'mailto:' + e; a.textContent = e;
    aviso.append(a, document.createTextNode(lang === 'en' ? ' · copied to the clipboard' : ' · copiado al portapapeles'));
  }
  $('#email').addEventListener('click', () => {
    const e = email();
    const fin = () => mostrarEmail();
    if (navigator.clipboard) navigator.clipboard.writeText(e).then(fin, () => { fin(); $('#email-aviso').lastChild.remove(); });
    else { fin(); $('#email-aviso').lastChild.remove(); }
  });
})();

// Demo de la barbería dentro del móvil: el iframe se dibuja a 390 px y se escala al ancho de la pantalla
(function () {
  var p = document.querySelector('.movil-vivo .movil-pantalla');
  if (!p || !('ResizeObserver' in window)) return;
  new ResizeObserver(function () { p.style.setProperty('--kb', (p.clientWidth / 390).toFixed(4)); }).observe(p);
})();
