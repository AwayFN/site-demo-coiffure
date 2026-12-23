/* Exemple fictif « Comptoir Léon ». Tout se change dans le panneau du site. */
window.SITE_DEFAUT = {
  id: 'barbier2',
  metier: 'barbier',
  nom: 'Comptoir Léon',
  ville: 'Tours',
  contact: { tel: '02 61 91 24 18', reservation: '', adresse: '12 rue des Artisans', cp: '37000', instagram: '' },
  couleurs: { fond: '#171210', surface: '#231C18', texte: '#F1E9DC', accent: '#A8412C', bordure: '#43362D' },
  palettes: [
    { nom: 'Atelier', fond: '#171210', surface: '#231C18', texte: '#F1E9DC', accent: '#A8412C', bordure: '#43362D' },
    { nom: 'Vert bouteille', fond: '#111A16', surface: '#1A2620', texte: '#EDEFE6', accent: '#9DB59A', bordure: '#31443A' },
    { nom: 'Ardoise', fond: '#14181C', surface: '#1F252B', texte: '#ECEFF1', accent: '#7E9BB0', bordure: '#36404A' },
    { nom: 'Clair', fond: '#F4EFE7', surface: '#E8E0D3', texte: '#1C1714', accent: '#7F2E22', bordure: '#CFC3B2' }
  ],
  libellesTextes: [
    ['heroPhrase', 'Phrase sous le nom', 'zone'],
    ['f1Titre', 'Film, plan 2 : titre'], ['f1Texte', 'Film, plan 2 : texte', 'zone'],
    ['f2Titre', 'Film, plan 3 : titre'], ['f2Texte', 'Film, plan 3 : texte', 'zone'],
    ['f3Titre', 'Film, plan 4 : titre'], ['f3Texte', 'Film, plan 4 : texte', 'zone'],
    ['f4Titre', 'Film, plan 5 : titre'], ['f4Texte', 'Film, plan 5 : texte', 'zone'],
    ['prestationsTitre', 'Titre de la visite à composer'], ['prestationsTexte', 'Texte de la visite', 'zone'],
    ['galerieTitre', 'Titre des miroirs'],
    ['equipeTitre', 'Titre de l’équipe'], ['equipeTexte', 'Texte de l’équipe', 'zone'],
    ['avisTitre', 'Titre des avis'], ['infosTitre', 'Titre des horaires'], ['venirTitre', 'Titre de l’adresse']
  ],
  textes: {
    heroPhrase: 'La coupe nette, à l’ancienne.',
    f1Titre: 'Poussez la porte',
    f1Texte: 'Ici, on vous écoute avant de toucher à un seul cheveu.',
    f2Titre: 'La barbe, avec soin',
    f2Texte: 'Notre passion du métier se voit dans chaque contour.',
    f3Titre: 'La coupe juste',
    f3Texte: 'L’expérience d’une main sûre, et le goût du détail.',
    f4Titre: 'Repartez net',
    f4Texte: 'Et revenez quand vous voulez : votre fauteuil vous attend.',
    prestationsTitre: 'Composez votre visite',
    prestationsTexte: 'Touchez ce qui vous fait envie, le total se fait tout seul.',
    galerieTitre: 'Choisissez votre reflet',
    equipeTitre: 'Derrière le fauteuil',
    equipeTexte: 'Notre équipe aime son métier, et cela se voit à chaque finition.',
    avisTitre: 'Ils en parlent',
    infosTitre: 'Horaires',
    venirTitre: 'Nous trouver'
  },
  prestations: [
    { titre: 'La coupe', items: [
      { nom: 'Coupe homme', prix: '22 €', desc: 'Ciseaux et tondeuse, coiffage compris.', photo: 'barbier/images/g3.jpg' },
      { nom: 'Dégradé', prix: '25 €', desc: 'Un fondu propre, des contours dessinés.', photo: 'barbier/images/g1.jpg' },
      { nom: 'Coupe enfant', prix: '16 €', desc: 'Jusqu’à 12 ans.', photo: '' }
    ] },
    { titre: 'La barbe', items: [
      { nom: 'Taille de barbe', prix: '16 €', desc: 'Forme, longueur et contours.', photo: 'barbier/images/g7.jpg' },
      { nom: 'Rasage à l’ancienne', prix: '28 €', desc: 'Serviette chaude, mousse au blaireau, coupe-chou.', photo: 'barbier/images/g5.jpg' },
      { nom: 'Coupe et barbe', prix: '36 €', desc: 'La formule complète.', photo: 'barbier/images/g6.jpg' }
    ] }
  ],
  galerie: [
    { photo: 'barbier/images/g1.jpg', legende: 'Dégradé bas' },
    { photo: 'barbier/images/g3.jpg', legende: 'Coupe coiffée sur le côté' },
    { photo: 'barbier/images/g5.jpg', legende: 'Barbe pleine' },
    { photo: 'barbier/images/g4.jpg', legende: 'Contours à la tondeuse' },
    { photo: 'barbier/images/g2.jpg', legende: 'Dégradé à blanc' },
    { photo: 'barbier/images/g7.jpg', legende: 'Barbe aux ciseaux' },
    { photo: 'barbier/images/g6.jpg', legende: 'Finitions' },
    { photo: 'barbier/images/g8.jpg', legende: 'Coupe aux ciseaux' }
  ],
  equipe: [
    { nom: 'Léon', role: 'Barbier et fondateur', photo: 'barbier/images/equipe3.jpg' },
    { nom: 'Karim', role: 'Barbier', photo: 'barbier/images/equipe1.jpg' },
    { nom: 'Tom', role: 'Barbier', photo: 'barbier/images/equipe2.jpg' }
  ],
  avis: [
    { texte: 'Le rasage à la serviette chaude, je ne peux plus m’en passer.', auteur: 'Julien' },
    { texte: 'Coupe exactement comme sur la photo que j’avais montrée.', auteur: 'Mehdi' },
    { texte: 'Accueil simple, travail précis. J’y emmène aussi mon fils.', auteur: 'Nicolas' }
  ],
  horaires: ['', '9h00-19h00', '9h00-19h00', '9h00-20h00', '9h00-19h00', '9h00-18h00', ''],
  conges: { actif: false, texte: '' },
  mentions: { editeur: '', siret: '', hebergeur: '' }
};
