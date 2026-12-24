/* ==========================================================
   La Entrevista con Toñito Camargo · «ON AIR»
   Única fuente del número de WhatsApp (lada 52 + 10 dígitos).
   Si queda vacío, el botón flotante y el formulario se ocultan.
   ========================================================== */
const WHATSAPP_NUMBER = "526391062260";

(() => {
  'use strict';
  window.__ok = true;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const TAU = Math.PI * 2;
  if (window.anime) root.classList.add('anime-on');

  /* ---------- WhatsApp ---------- */
  const waLink = (m) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(m)}`;
  if (!WHATSAPP_NUMBER) {
    root.classList.add('sin-wa');
  } else {
    $$('[data-wa]').forEach((a) => { a.href = waLink(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener noreferrer'; });
  }

  /* ---------- Utilidades de interfaz ---------- */
  const toastEl = $('#toast');
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 2600);
  }

  /* Barras decorativas (ondas) */
  $$('[data-bars]').forEach((el) => {
    const n = +el.dataset.bars;
    for (let k = 0; k < n; k++) {
      const i = document.createElement('i');
      i.style.setProperty('--k', k);
      i.style.setProperty('--h', (0.28 + 0.72 * Math.abs(Math.sin(k * 0.7) * Math.cos(k * 0.23 + 1))).toFixed(2));
      el.appendChild(i);
    }
  });

  /* Marquesinas: se duplica el set para el bucle infinito */
  const mqs = $$('[data-mq]');
  if (!reduce) {
    mqs.forEach((mq) => {
      const track = $('.mq__track', mq); const set = track.firstElementChild;
      const copia = set.cloneNode(true);
      copia.setAttribute('aria-hidden', 'true');
      $$('img', copia).forEach((im) => im.setAttribute('alt', ''));
      track.appendChild(copia);
      mq.classList.add('mq-on');
    });
  }

  /* ---------- Titular: letras con degradado continuo ---------- */
  const marca = $('.h1-marca[data-split]');
  if (marca) {
    const txt = marca.textContent;
    marca.setAttribute('aria-label', txt);
    marca.textContent = '';
    [...txt].forEach((c, i) => {
      const s = document.createElement('span');
      s.className = 'ch'; s.textContent = c; s.style.setProperty('--i', i); s.setAttribute('aria-hidden', 'true');
      marca.appendChild(s);
    });
    marca.classList.add('dividido');
    const medir = () => {
      const w = marca.getBoundingClientRect().width;
      const x0 = marca.getBoundingClientRect().left;
      $$('.ch', marca).forEach((s) => {
        s.style.setProperty('--cw', w + 'px');
        s.style.setProperty('--cx', (s.getBoundingClientRect().left - x0) + 'px');
      });
    };
    medir();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(medir);
    addEventListener('resize', medir);
    addEventListener('load', medir);
  }

  /* ---------- Cargador ---------- */
  const cargador = $('#cargador'), cpct = $('#cpct'), ctxt = $('#ctxt');
  root.classList.add('lock');
  let abierto = false;
  function abrir() {
    if (abierto) return; abierto = true;
    cargador.classList.add('abre'); root.classList.add('listo'); root.classList.remove('lock');
    setTimeout(() => cargador.classList.add('fin'), 650);
    if (window.anime && marca) {
      try {
        window.anime({ targets: '.h1-marca .ch', translateY: [48, 0], opacity: [0, 1], delay: window.anime.stagger(45), duration: 900, easing: 'easeOutExpo' });
      } catch (e) { /* el CSS ya deja las letras visibles */ }
    }
  }
  setTimeout(() => { abrir(); root.classList.remove('lock'); }, 2300);
  (function contar() {
    const dur = reduce ? 300 : 1500, ini = performance.now();
    (function paso(ts) {
      const k = clamp((ts - ini) / dur);
      const v = Math.round(47 + 53 * (1 - Math.pow(1 - k, 2)));
      cpct.textContent = String(v).padStart(3, '0') + '%';
      if (k < 1) requestAnimationFrame(paso);
      else {
        ctxt.textContent = '● ON AIR'; cpct.textContent = ''; cargador.classList.add('on');
        setTimeout(abrir, reduce ? 150 : 200);
      }
    })(ini);
  })();

  /* ---------- Revelado al hacer scroll (con respaldo por geometría) ---------- */
  const rvs = $$('.rv, .mask');
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { threshold: 0.15, rootMargin: '0px 0px -8% 0px' })
    : null;
  rvs.forEach((el) => { if (io) io.observe(el); else el.classList.add('visto'); });
  function geo() {
    const vh = innerHeight;
    rvs.forEach((el) => {
      if (el.classList.contains('visto')) return;
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.95 && r.bottom > 0) el.classList.add('visto');
    });
  }

  /* ---------- Navegación ---------- */
  const nav = $('#nav'), burger = $('#burger'), menu = $('#menu');
  function menuToggle(abrirMenu) {
    root.classList.toggle('menu-open', abrirMenu);
    burger.setAttribute('aria-expanded', String(abrirMenu));
    burger.setAttribute('aria-label', abrirMenu ? 'Cerrar menú' : 'Abrir menú');
    menu.setAttribute('aria-hidden', String(!abrirMenu));
  }
  burger.addEventListener('click', () => menuToggle(!root.classList.contains('menu-open')));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => menuToggle(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') menuToggle(false); });

  /* ---------- Scroll: pineados y efectos por progreso ---------- */
  const manif = $('#manifiesto'), pals = $$('.pal'), ondas = $$('.manif__ondas i');
  const epsSec = $('#episodios'), epsTrack = $('#epsTrack'), epsCount = $('#epsCount');
  const cab = $('#cabina'), marco = $('#marco');
  const zoom = $('#estudio'), zoomTc = $('#zoomTc');
  const caminoList = $('#caminoList'), riel = $('.camino__riel'), pasos = $$('.paso');
  const foot = $('#pie');
  let pinOn = false, epsDist = 0, lastY = scrollY, pend = 0, ticking = false;

  function setupPin() {
    const on = !reduce && matchMedia('(min-width: 1024px)').matches;
    pinOn = on;
    epsSec.classList.toggle('pin-on', on);
    if (on) {
      epsDist = Math.max(0, epsTrack.offsetWidth - innerWidth);
      epsSec.style.height = (innerHeight + epsDist) + 'px';
    } else {
      epsSec.style.height = ''; epsTrack.style.removeProperty('--tx');
    }
  }
  const prog = (el) => { const r = el.getBoundingClientRect(); return { r, p: clamp(-r.top / Math.max(1, r.height - innerHeight)) }; };

  function update() {
    ticking = false;
    const y = scrollY, vh = innerHeight;
    const dy = y - lastY; pend += dy;
    root.style.setProperty('--sp', (y / Math.max(1, root.scrollHeight - vh)).toFixed(4));
    if (!root.classList.contains('menu-open')) {
      if (y > 100 && dy > 2) nav.classList.add('oculta'); else if (dy < -2 || y < 100) nav.classList.remove('oculta');
    }
    lastY = y;

    /* Manifiesto: se enciende palabra por palabra */
    { const { r, p } = prog(manif);
      if (r.bottom > 0 && r.top < vh) {
        const k = (p - 0.06) / 0.78 * pals.length;
        pals.forEach((w, i) => w.classList.toggle('on', i < k));
        ondas.forEach((el, i) => el.style.setProperty('--ox', ((i % 2 ? 1 : -1) * y * 0.12 * (1 + i * 0.2)).toFixed(1)));
      } }

    /* Episodios: pineado horizontal en escritorio */
    if (pinOn) {
      const { p } = prog(epsSec);
      epsTrack.style.setProperty('--tx', (-p * epsDist).toFixed(1) + 'px');
      epsSec.style.setProperty('--ep', p.toFixed(3));
      epsCount.textContent = '0' + Math.min(4, Math.floor(p * 4) + 1) + ' / 04';
    }

    /* Cabina en video: el marco crece y el titular se desplaza al revés */
    { const r = marco.getBoundingClientRect();
      if (r.bottom > -100 && r.top < vh + 100) {
        const p = clamp((vh - r.top) / (vh * 0.85));
        marco.style.setProperty('--p', p.toFixed(3));
        marco.style.setProperty('--mr', (8 + 20 * (1 - p)).toFixed(1) + 'px');
        cab.style.setProperty('--cp', p.toFixed(3));
      } }

    /* Estudio: zoom de imagen */
    if (!reduce) {
      const { r, p } = prog(zoom);
      if (r.bottom > -50 && r.top < vh + 50) {
        const pp = clamp((p - 0.04) / 0.8);
        zoom.style.setProperty('--p', pp.toFixed(4));
        const s = Math.round(pp * 42);
        zoomTc.textContent = '00:00:' + String(s).padStart(2, '0');
      }
    }

    /* Camino: línea que se llena y pasos que se encienden */
    { const r = caminoList.getBoundingClientRect();
      if (r.bottom > -50 && r.top < vh + 50) {
        riel.style.setProperty('--p', clamp((vh * 0.55 - r.top) / r.height).toFixed(3));
        pasos.forEach((el) => el.classList.toggle('on', el.getBoundingClientRect().top < vh * 0.62));
      } }

    /* Pie: el ON AIR se llena */
    { const r = foot.getBoundingClientRect();
      if (r.top < vh) foot.style.setProperty('--p', clamp((vh - r.top) / (r.height * 0.85)).toFixed(3)); }

    geo();
  }
  function pedir() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', () => { setupPin(); pedir(); });
  addEventListener('load', () => { setupPin(); update(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { setupPin(); pedir(); });
  setupPin(); update();
  setTimeout(() => { setupPin(); geo(); update(); }, 2000);

  /* ---------- Hero: disco, marquesinas y parallax ---------- */
  const disc = $('#disc'), hero = $('#inicio');
  let rot = 0, spinV = 0, boost = 0, heroVis = true, lastT = performance.now();
  if (disc && !reduce) disc.style.animation = 'none';
  const rates = new Map();
  function bucle(ts) {
    const dt = Math.min(0.05, (ts - lastT) / 1000); lastT = ts;
    const d = pend; pend = 0;
    spinV += (d * 0.25 - spinV) * 0.15;
    boost = boost * 0.93 + Math.abs(d) * 0.07;
    if (disc && !reduce && heroVis) { rot += (360 / 14) * dt + spinV; disc.style.transform = `rotate(${rot.toFixed(2)}deg)`; }
    if (!reduce) mqs.forEach((mq) => {
      const tr = $('.mq__track', mq); if (!tr) return;
      const rate = 1 + Math.min(boost * 0.12, 5);
      if (Math.abs((rates.get(mq) || 1) - rate) > 0.05) {
        const a = tr.getAnimations()[0];
        if (a) { a.updatePlaybackRate(rate); rates.set(mq, rate); }
      }
    });
    requestAnimationFrame(bucle);
  }
  if (!reduce) requestAnimationFrame(bucle);
  if ('IntersectionObserver' in window) new IntersectionObserver((es) => { heroVis = es[0].isIntersecting; }).observe(hero);

  /* Parallax 3D de la funda con el puntero */
  const stage = $('#stage');
  const funda = $('.sleeve__in');
  if (fine && stage && funda && !reduce) {
    hero.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      const nx = clamp((e.clientX - r.left) / r.width, -0.3, 1.3), ny = clamp((e.clientY - r.top) / r.height, -0.3, 1.3);
      funda.style.setProperty('--rx', ((nx - 0.5) * 16).toFixed(1) + 'deg');
      funda.style.setProperty('--ry', (-(ny - 0.5) * 16).toFixed(1) + 'deg');
    });
    hero.addEventListener('pointerleave', () => { funda.style.setProperty('--rx', '0deg'); funda.style.setProperty('--ry', '0deg'); });
  }

  /* ---------- Ecualizador radial + polvo de estudio (canvas) ---------- */
  (function eq() {
    const cv = $('#eq'); if (!cv || !cv.getContext) return;
    const ctx = cv.getContext('2d');
    let W = 0, H = 0, N = innerWidth < 700 ? 64 : 96, running = false, t0 = performance.now(), mx = -1e4, my = -1e4;
    const polvo = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), s: Math.random() * 1.6 + 0.4, v: Math.random() * 0.0004 + 0.00012, a: Math.random() * 0.6 + 0.2, ph: Math.random() * 6 }));
    function size() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      N = innerWidth < 700 ? 64 : 96;
    }
    function dibujar(t) {
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2, R0 = W * 0.27, maxL = W * 0.2;
      const beat = Math.exp(-(t % 0.62) * 5.5);
      ctx.lineCap = 'round'; ctx.lineWidth = Math.max(2, W * 0.0072);
      for (let i = 0; i < N; i++) {
        const a = i / N * TAU - Math.PI / 2, c = Math.cos(a), s = Math.sin(a);
        let v = 0.5 + 0.5 * (Math.sin(i * 0.31 + t * 1.7) * 0.5 + Math.sin(i * 0.13 - t * 1.1) * 0.3 + Math.sin(i * 0.7 + t * 2.9) * 0.2);
        v = 0.12 + 0.88 * v * (0.62 + 0.38 * beat);
        const px = cx + c * R0, py = cy + s * R0;
        const d = Math.hypot(px - mx, py - my);
        v += Math.max(0, 1 - d / (W * 0.18)) * 0.55;
        v = Math.min(v, 1.2);
        const L = maxL * v;
        const m = Math.abs(Math.sin(a * 1.5 + t * 0.2));
        ctx.strokeStyle = `rgba(${Math.round(242 - 120 * m)},${Math.round(61 - 17 * m)},${Math.round(232 + 23 * m)},.9)`;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(cx + c * (R0 + L), cy + s * (R0 + L)); ctx.stroke();
        if (i % 11 === 0 || i % 29 === 0) {
          ctx.fillStyle = i % 29 === 0 ? '#38D9F5' : '#FFC83D';
          ctx.beginPath(); ctx.arc(cx + c * (R0 + L + 5), cy + s * (R0 + L + 5), ctx.lineWidth * 0.8, 0, TAU); ctx.fill();
        }
      }
      polvo.forEach((p) => {
        p.y -= p.v * 16; if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        const tw = 0.5 + 0.5 * Math.sin(t * 1.4 + p.ph);
        ctx.fillStyle = `rgba(255,220,255,${(p.a * tw).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.s, 0, TAU); ctx.fill();
      });
    }
    function frame(ts) { if (!running) return; dibujar((ts - t0) / 1000); requestAnimationFrame(frame); }
    function iniciar() { if (running || reduce) return; running = true; requestAnimationFrame(frame); }
    function parar() { running = false; }
    size(); dibujar(2);
    addEventListener('resize', () => { size(); if (!running) dibujar(2); });
    if (fine) hero.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    if (fine) hero.addEventListener('pointerleave', () => { mx = my = -1e4; });
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => (es[0].isIntersecting ? iniciar() : parar())).observe(hero); else iniciar();
    document.addEventListener('visibilitychange', () => (document.hidden ? parar() : iniciar()));
  })();

  /* ---------- Cursor-spotlight, tilt y puertas ---------- */
  if (fine) {
    const spot = $('.spot');
    addEventListener('pointermove', (e) => {
      spot.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      const claro = e.target.closest && e.target.closest('.sec--claro, .form, .menu');
      spot.classList.toggle('on', !claro);
    }, { passive: true });
    $$('.tilt').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--try', ((x - 0.5) * 12).toFixed(1) + 'deg');
        el.style.setProperty('--trx', ((0.5 - y) * 12).toFixed(1) + 'deg');
        el.style.setProperty('--gx', (x * 100).toFixed(0) + '%'); el.style.setProperty('--gy', (y * 100).toFixed(0) + '%');
      });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--try', '0deg'); el.style.setProperty('--trx', '0deg'); });
    });
    $$('.puerta').forEach((el) => el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }));
  }

  /* ---------- Video de la cabina ---------- */
  const vid = $('#vid'), play = $('#play'), pantalla = $('#pantalla'), recT = $('#recT');
  if (vid) {
    vid.addEventListener('loadedmetadata', () => { if (vid.videoHeight > vid.videoWidth) pantalla.classList.add('vertical'); });
    play.addEventListener('click', () => {
      vid.controls = true; pantalla.classList.add('reproduciendo');
      const pr = vid.play(); if (pr && pr.catch) pr.catch(() => { vid.controls = true; });
    });
    vid.addEventListener('timeupdate', () => {
      const s = Math.floor(vid.currentTime);
      recT.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    });
    vid.addEventListener('ended', () => { pantalla.classList.remove('reproduciendo'); vid.controls = false; });
  }

  /* ---------- Plataformas: copiar nombre ---------- */
  const copiar = $('#copiar');
  if (copiar) copiar.addEventListener('click', async () => {
    const nombre = $('#nombrePod').textContent.trim();
    try { await navigator.clipboard.writeText(nombre); toast('¡Copiado! Pégalo en tu app favorita'); }
    catch (e) { toast('Búscalo como: ' + nombre); }
  });

  /* ---------- FAQ con animación de altura ---------- */
  $$('.q').forEach((d) => {
    let tm;
    $('summary', d).addEventListener('click', (e) => {
      e.preventDefault(); clearTimeout(tm);
      if (d.open && d.classList.contains('abierto')) {
        d.classList.remove('abierto'); tm = setTimeout(() => { d.open = false; }, 460);
      } else {
        d.open = true; requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('abierto')));
      }
    });
  });

  /* ---------- Formulario → WhatsApp ---------- */
  const form = $('#form');
  function ondasWA(x, y) {
    for (let i = 0; i < 4; i++) {
      const o = document.createElement('i'); o.className = 'onda-conf'; o.style.left = x + 'px'; o.style.top = y + 'px';
      document.body.appendChild(o);
      const a = o.animate([{ transform: 'scale(1)', opacity: 0.9 }, { transform: 'scale(18)', opacity: 0 }], { duration: 1200, delay: i * 160, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both' });
      a.onfinish = () => o.remove();
    }
  }
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!WHATSAPP_NUMBER) return;
    const nombre = form.nombre.value.trim(), err = $('#ferr'), ok = $('#fok');
    if (!nombre) { err.hidden = false; form.nombre.focus(); return; }
    err.hidden = true;
    const motivo = form.motivo.value, hist = form.historia.value.trim();
    const msg = `Hola, soy ${nombre}. Vi La Entrevista con Toñito Camargo y ${motivo}. ${hist ? hist + ' ' : ''}¿Platicamos?`;
    ok.hidden = false;
    const b = $('#enviar').getBoundingClientRect();
    if (!reduce) ondasWA(b.left + b.width / 2, b.top + b.height / 2);
    window.open(waLink(msg), '_blank', 'noopener,noreferrer');
  });
  if (form) form.nombre.addEventListener('input', () => { $('#ferr').hidden = true; });

  /* ---------- Botón flotante: burbuja a los 5 s ---------- */
  const bub = $('#waBub');
  if (WHATSAPP_NUMBER && bub) {
    setTimeout(() => { bub.classList.add('on'); setTimeout(() => bub.classList.remove('on'), 5000); }, 5000);
  }
})();
