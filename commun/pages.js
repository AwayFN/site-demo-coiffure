/* Ce que les deux sites partagent : nom en géant, visite à composer, miroirs, équipe, avis. */
(function () {
  'use strict';
  const Demo = window.Demo;
  const el = Demo.el;
  const choisies = new Set();
  let photoActive = '', affichee = '', miroir = 0;

  /* ---------- le nom en géant : chaque mot sur sa ligne, à la largeur du bloc ---------- */
  function ajuster() {
    document.querySelectorAll('[data-geant]').forEach((bloc) => {
      if (!bloc.clientWidth) return;
      bloc.style.fontSize = '100px';
      const mots = [...bloc.children];
      const enLigne = mots[0] && getComputedStyle(mots[0]).display !== 'block';
      const large = enLigne
        ? Math.max(mots[mots.length - 1].getBoundingClientRect().right - mots[0].getBoundingClientRect().left, 1)
        : Math.max(...mots.map((m) => m.scrollWidth), 1);
      const max = innerHeight * (+bloc.dataset.geant || 0.22);
      bloc.style.fontSize = Math.min((bloc.clientWidth / large) * 100 * 0.985, max) + 'px';
    });
  }
  /* les flèches ne servent que s'il reste des photos hors de l'écran */
  function fleches() {
    const r = document.querySelector('[data-ruban]');
    const f = document.querySelector('.fleches');
    if (r && f && r.clientWidth) f.hidden = r.scrollWidth <= r.clientWidth + 4;
  }
  function geant(nom) {
    document.querySelectorAll('[data-geant]').forEach((bloc) => {
      bloc.replaceChildren(...String(nom || '').split(/\s+/).filter(Boolean).map((m, i) =>
        el('span', {}, (i ? ' ' : '') + m)));
    });
    ajuster();
  }

  /* ---------- composer sa visite ---------- */
  const cle = (g, i) => g + '.' + i;
  function montant(prix) {
    const m = String(prix || '').replace(/\s/g, '').match(/\d+(?:[.,]\d+)?/);
    return m ? parseFloat(m[0].replace(',', '.')) : null;
  }
  function composer() {
    const liste = document.querySelector('[data-carte]');
    if (!liste) return;
    const groupes = Demo.config.prestations;
    const toutes = [];
    groupes.forEach((gr, g) => gr.items.forEach((p, i) => toutes.push({ ...p, k: cle(g, i) })));
    [...choisies].forEach((k) => { if (!toutes.some((p) => p.k === k)) choisies.delete(k); });
    const vue = toutes.find((p) => p.k === photoActive && p.photo)
      || toutes.find((p) => affichee && p.photo === affichee) || toutes.find((p) => p.photo);
    affichee = vue ? vue.photo : '';

    liste.replaceChildren(...groupes.map((gr, g) => gr.items.length ? el('div', { class: 'famille' },
      el('h3', {}, gr.titre),
      el('ul', {}, gr.items.map((p, i) => {
        const k = cle(g, i);
        return el('li', {}, el('button', {
          type: 'button', class: 'choix', 'aria-pressed': String(choisies.has(k)), 'data-cle': k,
          onclick: () => {
            if (choisies.has(k)) choisies.delete(k); else choisies.add(k);
            photoActive = k;
            composer();
            const b = liste.querySelector('[data-cle="' + k + '"]');
            if (b) b.focus({ preventScroll: true });
          }
        },
        el('span', { class: 'coche', 'aria-hidden': 'true' }),
        el('span', { class: 'nom' }, p.nom),
        el('span', { class: 'prix' }, p.prix),
        p.desc ? el('span', { class: 'desc' }, p.desc) : null));
      }))) : null).filter(Boolean));

    const cadre = document.querySelector('[data-carte-photo]');
    if (vue) {
      const actuelle = cadre.querySelector('img');
      if (!actuelle || actuelle.getAttribute('src') !== vue.photo) {
        cadre.replaceChildren(el('img', { src: vue.photo, alt: vue.nom }));
      }
    }
    cadre.hidden = !vue;

    const prises = toutes.filter((p) => choisies.has(p.k));
    let total = 0, depuis = false, devis = false;
    prises.forEach((p) => {
      const m = montant(p.prix);
      if (m === null) devis = true; else total += m;
      if (/dès|partir/i.test(p.prix)) depuis = true;
    });
    const somme = String(total).replace('.', ',') + ' €';
    const texte = !prises.length ? '' : !total ? 'Sur devis'
      : (depuis || devis ? 'À partir de ' : '') + somme;
    /* sur téléphone, le total reste sous les yeux, posé sur la photo */
    const badge = cadre.querySelector('.photo-total');
    if (badge) badge.remove();
    if (prises.length) cadre.append(el('span', { class: 'photo-total', 'aria-hidden': 'true' }, texte));

    document.querySelector('[data-ticket]').replaceChildren(...[
      prises.length
        ? el('ul', {}, prises.map((p) => el('li', {}, el('span', {}, p.nom), el('span', {}, p.prix))))
        : el('p', {}, 'Touchez ce qui vous fait envie : votre visite s’écrit ici.'),
      prises.length ? el('p', { class: 'total' }, el('span', {}, 'Total'), el('strong', {}, texte)) : null].filter(Boolean));
  }

  /* ---------- miroirs et suite de la galerie ---------- */
  function miroirs() {
    const zone = document.querySelector('[data-miroirs]');
    if (!zone) return;
    const photos = Demo.config.galerie.filter((p) => p.photo);
    const devant = photos.slice(0, 4), suite = photos.slice(4);
    miroir = Math.min(miroir, Math.max(0, devant.length - 1));
    const choisir = (n) => {
      miroir = n;
      [...zone.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));
    };
    zone.replaceChildren(...devant.map((p, i) => el('button', {
      type: 'button', class: 'miroir', 'aria-pressed': String(i === miroir), 'aria-label': p.legende || 'Photo ' + (i + 1),
      onclick: () => choisir(i), onpointerenter: (e) => { if (e.pointerType === 'mouse') choisir(i); }
    },
    el('img', { src: p.photo, alt: '', loading: 'lazy' }),
    p.legende ? el('span', {}, p.legende) : null)));
    const ruban = document.querySelector('[data-ruban]');
    ruban.parentElement.hidden = !suite.length;
    ruban.replaceChildren(...suite.map((p) => el('figure', {},
      el('img', { src: p.photo, alt: p.legende || 'Coiffure réalisée chez nous', loading: 'lazy' }),
      p.legende ? el('figcaption', {}, p.legende) : null)));
  }

  Demo.rendus.push((c) => {
    geant(c.nom);
    composer();
    miroirs();
    const equipe = document.querySelector('[data-equipe]');
    if (equipe) equipe.replaceChildren(...c.equipe.filter((p) => p.nom || p.photo).map((p) =>
      el('figure', { class: 'reveal' },
        p.photo ? el('img', { src: p.photo, alt: 'Portrait de ' + (p.nom || 'notre équipe'), loading: 'lazy' }) : null,
        el('figcaption', {}, el('strong', {}, p.nom), el('span', {}, p.role)))));
    const avis = document.querySelector('[data-avis]');
    if (avis) avis.replaceChildren(...c.avis.filter((a) => a.texte).map((a) =>
      el('figure', { class: 'reveal' }, el('blockquote', {}, '« ' + a.texte + ' »'), el('figcaption', {}, a.auteur))));
  });

  const vider = document.querySelector('[data-vider]');
  if (vider) vider.addEventListener('click', () => { choisies.clear(); composer(); });

  /* flèches de la suite de galerie */
  document.querySelectorAll('[data-glisser]').forEach((b) => b.addEventListener('click', () => {
    const r = document.querySelector('[data-ruban]');
    r.scrollBy({ left: +b.dataset.glisser * r.clientWidth * 0.8, behavior: Demo.calme ? 'auto' : 'smooth' });
  }));

  addEventListener('resize', () => { ajuster(); fleches(); });
  if (document.fonts) document.fonts.ready.then(ajuster);
  document.addEventListener('demo:pret', () => { ajuster(); fleches(); });
  document.addEventListener('demo:maj', () => requestAnimationFrame(fleches));
})();
