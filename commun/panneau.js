/* Panneau caché : tout modifier sans code. */
(function () {
  'use strict';
  const Demo = window.Demo;
  const el = Demo.el;
  let boite, corps, onglet = 0, retourFocus;

  const changer = (chemin, valeur) => { Demo.ecrire(chemin, valeur); Demo.appliquer(); Demo.enregistrer(); };

  function champ(label, chemin, type = 'text') {
    const id = 'p-' + chemin.replace(/\./g, '-');
    const saisie = type === 'zone' ? el('textarea', { id, rows: 3 }) : el('input', { id, type });
    saisie.value = Demo.lire(chemin) || '';
    saisie.addEventListener('input', () => changer(chemin, saisie.value));
    return el('div', { class: 'p-champ' }, el('label', { for: id }, label), saisie);
  }

  function reduire(fichier) {
    return new Promise((ok, non) => {
      const url = URL.createObjectURL(fichier);
      const img = new Image();
      img.onload = () => {
        const k = Math.min(1, 1600 / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k);
        c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        ok(c.toDataURL('image/jpeg', 0.84));
      };
      img.onerror = () => { URL.revokeObjectURL(url); non(); };
      img.src = url;
    });
  }

  function photo(label, chemin) {
    const vue = el('img', { alt: '', src: Demo.lire(chemin) || null });
    const entree = el('input', { type: 'file', accept: 'image/*', 'aria-label': 'Choisir une photo : ' + label });
    entree.addEventListener('change', async () => {
      if (!entree.files[0]) return;
      try {
        const data = await reduire(entree.files[0]);
        vue.src = data;
        changer(chemin, data);
      } catch (e) { alert('Cette image ne peut pas être lue.'); }
    });
    return el('div', { class: 'p-photo' }, vue, el('div', {}, el('span', {}, label), entree));
  }

  /* Liste modifiable : ajouter, supprimer, remplir. */
  function liste(chemin, champs, vierge, nomElement) {
    const zone = el('div', {});
    const dessiner = () => {
      const items = Demo.lire(chemin);
      zone.replaceChildren(
        ...items.map((_, i) => el('fieldset', { class: 'p-bloc' },
          el('legend', {}, nomElement + ' ' + (i + 1)),
          champs.map(([cle, lab, type]) => type === 'photo'
            ? photo(lab, `${chemin}.${i}.${cle}`)
            : champ(lab, `${chemin}.${i}.${cle}`, type || 'text')),
          el('button', { type: 'button', class: 'p-lien', onclick: () => {
            if (!confirm('Supprimer « ' + nomElement + ' ' + (i + 1) + ' » ?')) return;
            items.splice(i, 1); Demo.appliquer(); Demo.enregistrer(); dessiner();
          } }, 'Supprimer'))),
        el('button', { type: 'button', class: 'p-btn', onclick: () => {
          items.push(JSON.parse(JSON.stringify(vierge))); Demo.appliquer(); Demo.enregistrer(); dessiner();
        } }, 'Ajouter'));
    };
    dessiner();
    return zone;
  }

  function couleurs() {
    const noms = { fond: 'Fond', surface: 'Encadrés', texte: 'Texte', accent: 'Accent (boutons)', bordure: 'Traits' };
    const zone = el('div', {});
    const dessiner = () => zone.replaceChildren(
      el('p', {}, 'Palettes prêtes'),
      el('div', { class: 'p-palettes' }, Demo.config.palettes.map((p) => el('button', {
        type: 'button', class: 'p-btn', onclick: () => {
          const { nom, ...c } = p;
          Object.assign(Demo.config.couleurs, c); Demo.appliquer(); Demo.enregistrer(); dessiner();
        }
      }, el('span', { class: 'p-pastille', style: `background:${p.fond};border-color:${p.accent}` }), p.nom))),
      el('p', {}, 'Ou une par une'),
      ...Object.entries(noms).map(([k, l]) => champ(l, 'couleurs.' + k, 'color')));
    dessiner();
    return zone;
  }

  function horaires() {
    const jours = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
    const actif = el('input', { type: 'checkbox', id: 'p-conges' });
    actif.checked = Demo.config.conges.actif;
    actif.addEventListener('change', () => changer('conges.actif', actif.checked));
    return el('div', {},
      el('p', {}, 'Écris comme « 9h00-12h00, 14h00-19h00 ». Vide = fermé.'),
      jours.map((j, i) => champ(j, 'horaires.' + i)),
      el('div', { class: 'p-case' }, actif, el('label', { for: 'p-conges' }, 'Fermé pour congés')),
      champ('Message de congés', 'conges.texte', 'zone'));
  }

  function sauvegarde() {
    const importer = el('input', { type: 'file', accept: '.json,application/json', 'aria-label': 'Importer un fichier de réglages' });
    importer.addEventListener('change', async () => {
      try {
        const lu = JSON.parse(await importer.files[0].text());
        if (lu.id !== Demo.defaut.id) throw new Error('autre site');
        Demo.config = Demo.fusionner(Demo.defaut, lu);
        Demo.appliquer(); Demo.enregistrer(); dessinerCorps();
      } catch (e) { alert('Ce fichier ne convient pas à ce site.'); }
    });
    return el('div', {},
      el('p', {}, 'Les réglages restent dans le navigateur de cet appareil. Pour les passer sur un autre appareil : exporter ici, puis importer là-bas.'),
      el('button', { type: 'button', class: 'p-btn', onclick: () => {
        const a = el('a', { href: URL.createObjectURL(new Blob([JSON.stringify(Demo.config)], { type: 'application/json' })),
          download: Demo.config.nom.replace(/[^\p{L}\p{N} ]/gu, '').trim() + ' - réglages.json' });
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      } }, 'Exporter les réglages'),
      el('p', {}, 'Importer un fichier'), importer,
      el('p', {}, 'Revenir à l’exemple de départ'),
      el('button', { type: 'button', class: 'p-btn', onclick: () => {
        if (confirm('Effacer tes changements et remettre l’exemple ?')) Demo.remettre();
      } }, 'Remettre l’exemple'));
  }

  const ONGLETS = [
    ['Commerce', () => el('div', {},
      champ('Nom', 'nom'), champ('Ville', 'ville'), champ('Téléphone', 'contact.tel', 'tel'),
      champ('Lien de réservation (facultatif)', 'contact.reservation', 'url'),
      champ('Adresse', 'contact.adresse'), champ('Code postal', 'contact.cp'),
      champ('Instagram (lien, facultatif)', 'contact.instagram', 'url'),
      champ('Éditeur du site (mentions)', 'mentions.editeur'), champ('SIRET', 'mentions.siret'),
      champ('Hébergeur', 'mentions.hebergeur'))],
    ['Textes', () => el('div', {}, Demo.config.libellesTextes.map(([k, l, t]) => champ(l, 'textes.' + k, t || 'text')))],
    ['Couleurs', couleurs],
    ['Prestations', () => el('div', {}, Demo.config.prestations.map((groupe, g) => el('div', {},
      champ('Titre du groupe ' + (g + 1), `prestations.${g}.titre`),
      liste(`prestations.${g}.items`, [['nom', 'Nom'], ['prix', 'Prix'], ['desc', 'Description'], ['photo', 'Photo', 'photo']], { nom: 'Nouvelle prestation', prix: '', desc: '', photo: '' }, 'Prestation'))))],
    ['Équipe', () => liste('equipe', [['nom', 'Prénom'], ['role', 'Métier'], ['photo', 'Photo', 'photo']], { nom: '', role: '', photo: '' }, 'Personne')],
    ['Galerie', () => liste('galerie', [['photo', 'Photo', 'photo'], ['legende', 'Légende']], { photo: '', legende: '' }, 'Photo')],
    ...(Demo.defaut.nuancier ? [['Nuancier', () => liste('nuancier', [['nom', 'Couleur'], ['texte', 'Texte', 'zone'], ['photo', 'Photo', 'photo']], { nom: '', texte: '', photo: '' }, 'Teinte')]] : []),
    ['Avis', () => liste('avis', [['texte', 'Avis', 'zone'], ['auteur', 'Signé']], { texte: '', auteur: '' }, 'Avis')],
    ['Horaires', horaires],
    ['Sauvegarde', sauvegarde]
  ];

  function dessinerCorps() {
    corps.replaceChildren(ONGLETS[onglet][1]());
    corps.scrollTop = 0;
  }

  function construire() {
    const onglets = el('div', { class: 'p-onglets', role: 'tablist' }, ONGLETS.map(([nom], i) => el('button', {
      type: 'button', role: 'tab', 'aria-selected': String(i === onglet),
      onclick: (e) => {
        onglet = i;
        onglets.querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', String(b === e.currentTarget)));
        dessinerCorps();
      }
    }, nom)));
    corps = el('div', { class: 'p-corps' });
    boite = el('aside', { class: 'panneau', 'aria-label': 'Réglages du site', hidden: true },
      el('div', { class: 'p-tete' },
        el('strong', {}, 'Réglages'),
        el('button', { type: 'button', class: 'p-btn p-fort', onclick: () => { fermer(); Demo.presenter(true); } }, 'Présenter'),
        el('button', { type: 'button', class: 'p-btn', onclick: fermer }, 'Fermer')),
      onglets, corps);
    document.body.append(boite);
  }

  function ouvrir() {
    if (!boite) construire();
    retourFocus = document.activeElement;
    boite.hidden = false;
    dessinerCorps();
    boite.querySelector('.p-tete button').focus();
  }
  function fermer() {
    boite.hidden = true;
    if (retourFocus && retourFocus.focus) retourFocus.focus();
  }
  Demo.ouvrirPanneau = ouvrir;

  document.addEventListener('demo:pret', () => {
    const roue = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/></svg>';
    const bouton = el('button', { type: 'button', class: 'p-ouvrir', 'aria-label': 'Ouvrir les réglages', onclick: ouvrir });
    bouton.innerHTML = roue;
    document.body.append(bouton);
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && boite && !boite.hidden) fermer(); });
  });
})();
