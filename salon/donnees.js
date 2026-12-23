/* Exemple fictif « Maison Célestine ». Tout se change dans le panneau du site. */
window.SITE_DEFAUT = {
  id: 'salon2',
  metier: 'coiffeuse',
  nom: 'Maison Célestine',
  ville: 'Tours',
  contact: { tel: '02 61 91 57 03', reservation: '', adresse: '8 rue des Tisserands', cp: '37000', instagram: '' },
  couleurs: { fond: '#F7F3EE', surface: '#ECE4DB', texte: '#231A1E', accent: '#6E2F4F', bordure: '#D5C8BC' },
  palettes: [
    { nom: 'Prune', fond: '#F7F3EE', surface: '#ECE4DB', texte: '#231A1E', accent: '#6E2F4F', bordure: '#D5C8BC' },
    { nom: 'Sauge', fond: '#F4F4EF', surface: '#E5E7DD', texte: '#1D221D', accent: '#44604A', bordure: '#CBD0C2' },
    { nom: 'Terre', fond: '#F8F2EC', surface: '#EFE2D6', texte: '#271C17', accent: '#8A3F2B', bordure: '#DCCABB' },
    { nom: 'Nuit', fond: '#171317', surface: '#241D23', texte: '#F3ECEF', accent: '#D9B8C6', bordure: '#433640' }
  ],
  libellesTextes: [
    ['heroPhrase', 'Phrase sous le nom', 'zone'],
    ['f1Titre', 'Film, plan 2 : titre'], ['f1Texte', 'Film, plan 2 : texte', 'zone'],
    ['f2Titre', 'Film, plan 3 : titre'], ['f2Texte', 'Film, plan 3 : texte', 'zone'],
    ['f3Titre', 'Film, plan 4 : titre'], ['f3Texte', 'Film, plan 4 : texte', 'zone'],
    ['f4Titre', 'Film, plan 5 : titre'], ['f4Texte', 'Film, plan 5 : texte', 'zone'],
    ['prestationsTitre', 'Titre de la visite à composer'], ['prestationsTexte', 'Texte de la visite', 'zone'],
    ['galerieTitre', 'Titre des miroirs'],
    ['nuancierTitre', 'Titre du nuancier'], ['nuancierTexte', 'Texte du nuancier', 'zone'],
    ['equipeTitre', 'Titre de l’équipe'], ['equipeTexte', 'Texte de l’équipe', 'zone'],
    ['avisTitre', 'Titre des avis'], ['infosTitre', 'Titre des horaires'], ['venirTitre', 'Titre de l’adresse']
  ],
  textes: {
    heroPhrase: 'Vos cheveux, révélés avec douceur.',
    f1Titre: 'Installez-vous',
    f1Texte: 'La tête qui se détend au bac : votre moment commence ici.',
    f2Titre: 'La coupe',
    f2Texte: 'Notre goût du détail, mèche après mèche.',
    f3Titre: 'Le brushing',
    f3Texte: 'Du mouvement, de la lumière, et notre savoir-faire au bout des doigts.',
    f4Titre: 'Et voilà',
    f4Texte: 'Notre plus belle récompense : votre sourire dans le miroir.',
    prestationsTitre: 'Composez votre visite',
    prestationsTexte: 'Chaque rendez-vous commence par un échange sur ce que vous aimez.',
    galerieTitre: 'Sorties du salon',
    nuancierTitre: 'Trouvez votre couleur',
    nuancierTexte: 'Touchez une teinte pour la voir en grand.',
    equipeTitre: 'Vos coiffeuses',
    equipeTexte: 'Une équipe à l’écoute, qui aime voir repartir des sourires.',
    avisTitre: 'Elles racontent',
    infosTitre: 'Horaires',
    venirTitre: 'Passez nous voir'
  },
  prestations: [
    { titre: 'Coupes', items: [
      { nom: 'Coupe et brushing', prix: '45 €', desc: 'Shampoing, coupe et mise en forme.', photo: 'salon/images/g5.jpg' },
      { nom: 'Coupe courte', prix: '38 €', desc: 'Carré, garçonne, dégradé.', photo: 'salon/images/g1.jpg' },
      { nom: 'Coupe enfant', prix: '22 €', desc: 'Jusqu’à 12 ans.', photo: '' }
    ] },
    { titre: 'Couleurs', items: [
      { nom: 'Couleur racines', prix: '48 €', desc: 'Brushing en option.', photo: 'salon/images/brun.jpg' },
      { nom: 'Balayage', prix: 'dès 95 €', desc: 'Un éclat naturel, adapté à votre base.', photo: 'salon/images/balayage.jpg' },
      { nom: 'Mèches', prix: '80 €', desc: 'Pour éclaircir avec précision.', photo: 'salon/images/blond.jpg' },
      { nom: 'Gloss', prix: '35 €', desc: 'Brillance et reflets.', photo: 'salon/images/cuivre.jpg' }
    ] },
    { titre: 'Coiffage', items: [
      { nom: 'Brushing', prix: '28 €', desc: 'Lisse, ondulé ou bouclé.', photo: 'salon/film/s3-p-affiche.jpg' },
      { nom: 'Chignon', prix: '55 €', desc: 'Pour une soirée ou une fête.', photo: 'salon/images/g3.jpg' },
      { nom: 'Coiffure de mariée', prix: 'sur devis', desc: 'Essai et jour J.', photo: 'salon/images/g4.jpg' }
    ] },
    { titre: 'Soins', items: [
      { nom: 'Soin profond', prix: '25 €', desc: 'Selon la nature de vos cheveux.', photo: 'salon/film/s1-p-affiche.jpg' },
      { nom: 'Lissage', prix: 'sur devis', desc: 'Après un diagnostic au salon.', photo: 'salon/images/g6.jpg' }
    ] }
  ],
  nuancier: [
    { nom: 'Blond', texte: 'Du miel au polaire, avec un soin adapté.', photo: 'salon/images/blond.jpg' },
    { nom: 'Cuivré', texte: 'Des reflets chauds qui attrapent la lumière.', photo: 'salon/images/cuivre.jpg' },
    { nom: 'Brun', texte: 'Profond et brillant, du châtain au noir.', photo: 'salon/images/brun.jpg' },
    { nom: 'Balayage', texte: 'Des longueurs éclaircies en douceur.', photo: 'salon/images/balayage.jpg' }
  ],
  galerie: [
    { photo: 'salon/images/g1.jpg', legende: 'Carré net' },
    { photo: 'salon/images/g4.jpg', legende: 'Chignon fleuri' },
    { photo: 'salon/images/g2.jpg', legende: 'Carré flou' },
    { photo: 'salon/images/g5.jpg', legende: 'Longueurs brillantes' },
    { photo: 'salon/images/g3.jpg', legende: 'Chignon bas' },
    { photo: 'salon/images/g6.jpg', legende: 'Carré plongeant' }
  ],
  equipe: [
    { nom: 'Célestine', role: 'Coiffeuse et fondatrice', photo: 'salon/images/equipe1.jpg' },
    { nom: 'Inès', role: 'Coloriste', photo: 'salon/images/equipe2.jpg' },
    { nom: 'Margaux', role: 'Coiffeuse', photo: 'salon/images/equipe3.jpg' }
  ],
  avis: [
    { texte: 'Mon balayage est exactement comme je l’imaginais, en plus naturel.', auteur: 'Camille' },
    { texte: 'On m’écoute avant de couper. Je ne change plus de salon.', auteur: 'Sophie' },
    { texte: 'Coiffure de mariée tenue toute la journée, sous le vent.', auteur: 'Léa' }
  ],
  horaires: ['', '9h30-18h30', '9h30-18h30', '9h30-19h30', '9h30-19h00', '9h00-17h00', ''],
  conges: { actif: false, texte: '' },
  mentions: { editeur: '', siret: '', hebergeur: '' }
};
