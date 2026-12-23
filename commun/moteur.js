/* Moteur commun aux deux démos : données, couleurs, textes, photos, horaires, mode présentation. */
(function () {
  'use strict';
  const defaut = window.SITE_DEFAUT;
  const copie = (o) => JSON.parse(JSON.stringify(o));
  const racine = document.documentElement;
  const params = new URLSearchParams(location.search);
  const calme = params.has('calme') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  racine.classList.add('js');
  if (calme) racine.classList.add('calme');

  const Demo = window.Demo = { config: copie(defaut), rendus: [], calme, defaut };

  /* ---------- enregistrement dans le navigateur ---------- */
  const CLE = 'demo-coiffure:' + defaut.id;
  function base() {
    return new Promise((ok, non) => {
      const r = indexedDB.open('demo-coiffure', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('sites');
      r.onsuccess = () => ok(r.result);
      r.onerror = () => non(r.error);
    });
  }
  async function operation(mode, faire) {
    const db = await base();
    return new Promise((ok, non) => {
      const tx = db.transaction('sites', mode);
      const req = faire(tx.objectStore('sites'));
      tx.oncomplete = () => { db.close(); ok(req.result); };
      tx.onerror = () => { db.close(); non(tx.error); };
    });
  }
  async function lire() {
    try { return await operation('readonly', (s) => s.get(CLE)); }
    catch (e) { try { return JSON.parse(localStorage.getItem(CLE)); } catch (e2) { return null; } }
  }
  let attente;
  Demo.enregistrer = function () {
    clearTimeout(attente);
    attente = setTimeout(async () => {
      const donnees = copie(Demo.config);
      try { await operation('readwrite', (s) => s.put(donnees, CLE)); }
      catch (e) {
        try { localStorage.setItem(CLE, JSON.stringify(donnees)); }
        catch (e2) { alert('Impossible d’enregistrer : trop de photos pour ce navigateur.'); }
      }
    }, 300);
  };
  Demo.remettre = async function () {
    clearTimeout(attente);
    try { await operation('readwrite', (s) => s.delete(CLE)); } catch (e) {}
    try { localStorage.removeItem(CLE); } catch (e) {}
    location.reload();
  };
  /* Les réglages enregistrés complètent les valeurs de départ (champs ajoutés plus tard compris). */
  Demo.fusionner = function fusion(def, val) {
    if (val === undefined) return copie(def);
    if (Array.isArray(def) || def === null || typeof def !== 'object') return val;
    const out = {};
    for (const k of new Set([...Object.keys(def), ...Object.keys(val || {})])) {
      out[k] = k in def ? fusion(def[k], val ? val[k] : undefined) : val[k];
    }
    return out;
  };

  /* ---------- accès par chemin « a.b.0.c » ---------- */
  Demo.lire = (chemin) => chemin.split('.').reduce((o, k) => (o == null ? o : o[k]), Demo.config);
  Demo.ecrire = (chemin, valeur) => {
    const cles = chemin.split('.');
    const dernier = cles.pop();
    const cible = cles.reduce((o, k) => o[k], Demo.config);
    cible[dernier] = valeur;
  };

  Demo.el = function (nom, attrs, ...enfants) {
    const n = document.createElement(nom);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) n.setAttribute(k, v === true ? '' : v);
    }
    for (const e of enfants.flat()) if (e != null && e !== false) n.append(e);
    return n;
  };
  const el = Demo.el;

  /* ---------- couleurs ---------- */
  function luminance(hex) {
    const c = [1, 3, 5].map((i) => parseInt(hex.substr(i, 2), 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function couleurs() {
    const c = Demo.config.couleurs;
    for (const k of ['fond', 'surface', 'texte', 'accent', 'bordure']) racine.style.setProperty('--' + k, c[k]);
    const l = luminance(c.accent);
    racine.style.setProperty('--sur-accent', (1.05 / (l + 0.05)) >= ((l + 0.05) / 0.05) ? '#FFFFFF' : '#000000');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = c.fond;
  }

  /* ---------- téléphone, rendez-vous, itinéraire ---------- */
  function liens() {
    const c = Demo.config.contact;
    const tel = (c.tel || '').replace(/[^\d+]/g, '');
    const adresse = [c.adresse, c.cp, Demo.config.ville].filter(Boolean).join(', ');
    const cibles = {
      appel: tel ? 'tel:' + tel : '',
      rdv: c.reservation && /^https?:\/\//i.test(c.reservation) ? c.reservation : (tel ? 'tel:' + tel : ''),
      itineraire: c.adresse ? 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(adresse) : '',
      instagram: c.instagram && /^https?:\/\//i.test(c.instagram) ? c.instagram : ''
    };
    document.querySelectorAll('[data-action]').forEach((a) => {
      const u = cibles[a.dataset.action];
      a.hidden = !u;
      if (!u) return;
      a.href = u;
      if (u.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
      else { a.removeAttribute('target'); a.removeAttribute('rel'); }
    });
  }

  /* ---------- horaires ---------- */
  const JOURS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
  function plages(texte) {
    const out = [];
    const re = /(\d{1,2})\s*[h:]\s*(\d{0,2})\s*(?:-|–|à)\s*(\d{1,2})\s*[h:]\s*(\d{0,2})/g;
    let m;
    while ((m = re.exec(texte || ''))) out.push([+m[1] * 60 + +(m[2] || 0), +m[3] * 60 + +(m[4] || 0)]);
    return out;
  }
  const heure = (min) => Math.floor(min / 60) + ' h' + (min % 60 ? ' ' + String(min % 60).padStart(2, '0') : '');
  Demo.etat = function (maintenant = new Date()) {
    const h = Demo.config.horaires;
    if (Demo.config.conges.actif) return 'Fermé pour congés';
    const jour = (maintenant.getDay() + 6) % 7;
    const min = maintenant.getHours() * 60 + maintenant.getMinutes();
    const ouvert = plages(h[jour]).find(([a, b]) => min >= a && min < b);
    if (ouvert) return 'Ouvert jusqu’à ' + heure(ouvert[1]);
    for (let d = 0; d <= 7; d++) {
      const p = plages(h[(jour + d) % 7]).find(([a]) => d > 0 || a > min);
      if (p) {
        const quand = d === 0 ? 'aujourd’hui' : d === 1 ? 'demain' : JOURS[(jour + d) % 7].toLowerCase();
        return 'Fermé, ouvre ' + quand + ' à ' + heure(p[0]);
      }
    }
    return 'Fermé';
  };
  function horaires() {
    const corps = document.querySelector('[data-horaires]');
    if (!corps) return;
    const jour = (new Date().getDay() + 6) % 7;
    corps.replaceChildren(...JOURS.map((nom, i) => el('tr', { class: i === jour ? 'aujourdhui' : null },
      el('th', { scope: 'row' }, nom),
      el('td', {}, Demo.config.horaires[i] || 'Fermé'))));
    document.querySelectorAll('[data-etat]').forEach((e) => { e.textContent = Demo.etat(); });
  }

  /* ---------- apparitions au défilement ---------- */
  const vigie = 'IntersectionObserver' in window && !calme
    ? new IntersectionObserver((entrees) => entrees.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('vu'); vigie.unobserve(e.target); }
    }), { rootMargin: '0px 0px -6% 0px' })
    : null;
  function apparitions() {
    document.querySelectorAll('.reveal:not(.vu)').forEach((n) => (vigie ? vigie.observe(n) : n.classList.add('vu')));
  }

  /* ---------- application des réglages à la page ---------- */
  Demo.appliquer = function () {
    couleurs();
    document.querySelectorAll('[data-t]').forEach((n) => {
      const v = Demo.lire(n.dataset.t);
      n.textContent = v || '';
      n.hidden = !v;
    });
    document.querySelectorAll('[data-img]').forEach((img) => {
      const v = Demo.lire(img.dataset.img);
      img.hidden = !v;
      if (v && img.getAttribute('src') !== v) img.src = v;
    });
    document.querySelectorAll('[data-si]').forEach((n) => {
      const v = Demo.lire(n.dataset.si);
      n.hidden = Array.isArray(v) ? !v.length : !v;
    });
    liens();
    horaires();
    Demo.rendus.forEach((r) => r(Demo.config));
    document.title = Demo.config.nom + (Demo.config.ville ? ', ' + Demo.config.metier + ' à ' + Demo.config.ville : '');
    apparitions();
    document.dispatchEvent(new CustomEvent('demo:maj'));
  };

  /* ---------- mode présentation ---------- */
  const CLE_P = CLE + ':presentation';
  Demo.presenter = function (oui) {
    racine.classList.toggle('presentation', oui);
    try { sessionStorage.setItem(CLE_P, oui ? '1' : ''); } catch (e) {}
  };
  function retourReglages() {
    Demo.presenter(false);
    if (Demo.ouvrirPanneau) Demo.ouvrirPanneau();
  }

  async function demarrer() {
    const sauve = await lire();
    if (sauve) Demo.config = Demo.fusionner(defaut, sauve);
    let presentation = params.has('presentation');
    try { presentation = presentation || sessionStorage.getItem(CLE_P) === '1'; } catch (e) {}
    Demo.presenter(presentation);
    Demo.appliquer();

    let touches = 0, minuteur;
    const copieLigne = document.querySelector('.ligne-copie');
    if (copieLigne) copieLigne.addEventListener('click', () => {
      clearTimeout(minuteur);
      minuteur = setTimeout(() => { touches = 0; }, 2000);
      if (++touches >= 5) { touches = 0; retourReglages(); }
    });
    let frappe = '';
    addEventListener('keydown', (e) => {
      if (e.key.length !== 1 || /input|textarea|select/i.test(e.target.tagName)) return;
      frappe = (frappe + e.key.toLowerCase()).slice(-7);
      if (frappe === 'panneau') retourReglages();
    });

    const boite = document.querySelector('dialog.mentions');
    document.querySelectorAll('[data-mentions]').forEach((b) => b.addEventListener('click', () => boite.showModal()));
    setInterval(horaires, 60000);
    document.dispatchEvent(new CustomEvent('demo:pret'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();
