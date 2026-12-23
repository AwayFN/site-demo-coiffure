/* Le film au défilement : de vraies vidéos découpées en images. Le doigt fait avancer le film,
   rien ne bouge tout seul. 24 images par plan, rangées 4 par planche (2 x 2). */
(function () {
  'use strict';
  const Demo = window.Demo;
  const film = document.querySelector('.film');
  if (!film || Demo.calme) return;

  const toile = film.querySelector('.film-toile');
  const g = toile.getContext('2d');
  const plans = [...film.querySelectorAll('.plan')];
  const N = plans.length, IMAGES = 24, PLANCHES = 6;
  const base = film.dataset.film;
  const jeux = film.dataset.jeux.split(',');
  const jeu = () => (jeux.length > 1 && matchMedia('(max-aspect-ratio: 4/5)').matches ? jeux[1] : jeux[0]);

  film.style.setProperty('--plans', N);

  /* ---------- chargement ---------- */
  const caches = {};
  function planche(k, s, j) {
    const cle = k + '-' + j + '-' + s;
    if (!caches[cle]) {
      const img = new Image();
      const c = { img, pret: false };
      c.fin = new Promise((ok) => {
        img.onload = () => { c.pret = true; demander(true); ok(); };
        img.onerror = ok;
      });
      img.decoding = 'async';
      img.src = base + '/' + plans[k].dataset.plan + '-' + j + '-' + s + '.jpg';
      caches[cle] = c;
    }
    return caches[cle];
  }
  const charger = (k, j) => Promise.all(Array.from({ length: PLANCHES }, (_, s) => planche(k, s, j).fin));
  async function toutCharger() {
    const j = jeu();
    for (let k = 0; k < N; k++) await charger(k, j);
  }

  /* l'image i du plan k, ou la plus proche déjà arrivée */
  function image(k, i, j) {
    for (let e = 0; e < IMAGES; e++) {
      for (const n of e ? [i - e, i + e] : [i]) {
        if (n < 0 || n >= IMAGES) continue;
        const c = caches[k + '-' + j + '-' + (n >> 2)];
        if (c && c.pret) return { img: c.img, x: n % 2, y: (n % 4) >> 1 };
      }
    }
    return null;
  }

  /* ---------- dessin ---------- */
  function dessiner(k, i, zoom, opacite, j) {
    const f = image(k, i, j);
    if (!f) return false;
    const w = f.img.naturalWidth / 2, h = f.img.naturalHeight / 2;
    const e = Math.max(toile.width / w, toile.height / h) * zoom;
    g.globalAlpha = opacite;
    g.drawImage(f.img, f.x * w, f.y * h, w, h, (toile.width - w * e) / 2, (toile.height - h * e) / 2, w * e, h * e);
    g.globalAlpha = 1;
    return true;
  }

  const borne = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  let actif = -1, dernier = '', demande = false, force = false;

  function placer() {
    demande = false;
    const r = film.getBoundingClientRect();
    const p = borne(-r.top / Math.max(1, r.height - innerHeight));
    const f = Math.min(p * N, N - 0.0001);
    const k = Math.floor(f), u = f - k;
    const fondu = k < N - 1 ? borne((u - 0.84) / 0.16) : 0;

    if (k !== actif) {
      actif = k;
      plans.forEach((n, i) => n.classList.toggle('actif', i === k));
      document.documentElement.dataset.plan = k;
    }
    document.documentElement.classList.toggle('sur-film', r.bottom > innerHeight * 0.5);

    const j = jeu();
    const i = Math.round(borne(u / 0.92) * (IMAGES - 1));
    const signature = [k, i, fondu.toFixed(2), u.toFixed(3), toile.width, toile.height, j].join();
    if (signature === dernier && !force) return;
    charger(k, j);
    if (k < N - 1) charger(k + 1, j);
    if (dessiner(k, i, 1.09 - 0.09 * u, 1, j)) {
      if (fondu > 0) dessiner(k + 1, 0, 1.09, fondu, j);
      film.classList.add('pret');
      dernier = signature;
      force = false;
    }
  }
  function demander(redessiner) {
    if (redessiner === true) force = true;
    if (!demande) { demande = true; requestAnimationFrame(placer); }
  }

  function taille() {
    const d = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(toile.clientWidth * d), h = Math.round(toile.clientHeight * d);
    if (w && h && (toile.width !== w || toile.height !== h)) { toile.width = w; toile.height = h; }
    demander(true);
  }
  addEventListener('scroll', () => demander(), { passive: true });
  addEventListener('resize', taille);
  if ('ResizeObserver' in window) new ResizeObserver(taille).observe(toile);
  taille();
  placer();
  if (document.readyState === 'complete') toutCharger();
  else addEventListener('load', toutCharger);
  window.__film = { placer, plans: N };
})();
