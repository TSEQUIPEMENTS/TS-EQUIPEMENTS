/* =====================================================================
   TS EQUIPEMENTS – CATALOGUE (fichier unique)
   ---------------------------------------------------------------------
   C'est ICI qu'on modifie les produits, les prix, les images et les
   tailles. Les pages Accueil, Football et Basketball se construisent
   toutes à partir de ce fichier : un prix changé ici change partout.

   Règles simples :
   - Les prix sont des nombres en F CFA, sans espace : 12000 (pas "12 000").
   - Les images sont dans le dossier assets/ : on écrit seulement le nom
     du fichier, par exemple 'adidas.webp'.
   - surDevis: true  → pas de prix affiché, bouton "Demander un devis".
   - cadre: 'pi-land' → cadre en largeur, pour les photos plus larges que hautes.
   - Garder les virgules entre les éléments et les apostrophes autour
     des textes. Pour une apostrophe DANS un texte, écrire \' (exemple :
     'Cônes d\'Entraînement').
   ===================================================================== */

window.TS_CATALOGUE = {

  /* ─────────────────────────────────────────────────────────────────
     1. LES PRODUITS
     Chaque produit a un identifiant (le texte avant les deux-points).
     ───────────────────────────────────────────────────────────────── */
  produits: {

    /* ── FOOTBALL ─────────────────────────────────────────────────── */

    'ballon-ts': {
      categorie: 'ballons', emoji: '⚽',
      nom: 'Ballon TS Équipements', prix: 25000, image: 'ballon-ts-equipements.webp',
      description: 'Ballon de football à l\'effigie de TS Équipements, design rouge et noir'
    },

    'protege-tibias-ts': {
      categorie: 'protections', emoji: '🛡️',
      nom: 'Protège-tibias TS Équipements', prix: 15000, image: 'protege-tibias-ts-equipements.webp', cadre: 'pi-land',
      description: 'Protège-tibias personnalisés TS Équipements, coque légère et chaussettes de maintien',
      options: [ { nom: 'Taille', valeurs: ['Enfant', 'Femme', 'Homme'] } ]
    },

    'ballon-fifa': {
      categorie: 'ballons', emoji: '⚽',
      choixVariante: 'Taille',
      variantes: [
        { code: '3', option: 'Taille 3 – Enfant', nom: 'Ballon FIFA – Taille 3 (Enfant)', prix: 18000,
          description: 'Ballon initiation T3, idéal pour les 5-8 ans', image: 'ballon-de-football-taille-3-enfant.webp' },
        { code: '4', option: 'Taille 4 – Junior', nom: 'Ballon FIFA – Taille 4 (Junior)', prix: 20000,
          description: 'Ballon compétition T4, pour joueurs 8-12 ans', image: 'ballon-de-football-taille-4-junior.webp' },
        { code: '5', option: 'Taille 5 – Match', nom: 'Ballon FIFA – Taille 5 (Match)', prix: 25000,
          description: 'Ballon match officiel T5, homologué FIFA Basic', image: 'ballon-de-football-taille-5-match.webp' }
      ],
      varianteParDefaut: '5'
    },

    'chaussures-football': {
      categorie: 'chaussures', emoji: '👟',
      choixVariante: 'Modèle',
      variantes: [
        { code: 'predator-elite', option: 'Adidas Predator Elite', nom: 'Chaussures Football – Adidas Predator Elite', prix: 12000,
          description: 'Crampons terrain naturel & synthétique – contrôle exceptionnel', image: 'adidas-predator-elite.webp' },
        { code: 'predator', option: 'Adidas Predator Standard', nom: 'Chaussures Football – Adidas Predator Standard', prix: 13000,
          description: 'Adhérence et précision sur terrain mixte', image: 'adidas-predator.webp', cadre: 'pi-land' },
        { code: 'x-speedportal', option: 'Adidas X Speedportal', nom: 'Chaussures Football – Adidas X Speedportal', prix: 14000,
          description: 'Légèreté extrême pour attaquants – semelle Speedskin', image: 'adidas-x-speedportal.webp', cadre: 'pi-land' },
        { code: 'mercurial', option: 'Nike Air Zoom Mercurial', nom: 'Chaussures Football – Nike Air Zoom Mercurial', prix: 17000,
          description: 'Vitesse et réactivité maximales – technologie Air Zoom', image: 'nike-air-zoom-mercurial.webp', cadre: 'pi-land' },
        { code: 'golden-goose', option: 'Nike Golden Goose', nom: 'Chaussures Football – Nike Golden Goose', prix: 19000,
          description: 'Style et performance sur tout terrain – toucher ballon premium', image: 'nike-golden-goose.webp', cadre: 'pi-land' }
      ],
      options: [ { nom: 'Pointure', valeurs: ['39', '40', '41', '42', '43', '44', '45'] } ]
    },

    'maillot-club': {
      categorie: 'maillots', emoji: '👕',
      choixVariante: 'Modèle',
      variantes: [
        { code: 'adidas', option: 'Adidas', nom: 'Maillot Club – Adidas', prix: 7500,
          description: 'Maillot Adidas, tissu respirant, personnalisable', image: 'adidas.webp' },
        { code: 'adidas-premium', option: 'Adidas Premium', nom: 'Maillot Club – Adidas Premium', prix: 8000,
          description: 'Adidas haut de gamme, coupe athlétique', image: 'adidas1.webp' },
        { code: 'cma', option: 'CMA', nom: 'Maillot Club – CMA', prix: 6500,
          description: 'CMA, confort optimal longue durée', image: 'cma.webp' },
        { code: 'emirates', option: 'Emirates', nom: 'Maillot Club – Emirates', prix: 7500,
          description: 'Emirates, style pro, tissu léger', image: 'emirates.webp' },
        { code: 'italie-2', option: 'Italie 2', nom: 'Maillot Club – Italie 2', prix: 8500,
          description: 'Azzurri 2ème équipement, qualité premium', image: 'italie-2.webp' },
        { code: 'italie', option: 'Italie Classic', nom: 'Maillot Club – Italie Classic', prix: 6500,
          description: 'Azzurri classique, tissu respirant', image: 'italie.webp' },
        { code: 'nike', option: 'Nike', nom: 'Maillot Club – Nike', prix: 9500,
          description: 'Nike Dri-FIT, technologie régulation thermique', image: 'nike.webp' },
        { code: 'om', option: 'Olympique Marseille', nom: 'Maillot Club – Olympique Marseille', prix: 7500,
          description: 'OM réplique, coupe pro, personnalisable', image: 'olympique-marseille.webp' },
        { code: 'qatar', option: 'Qatar', nom: 'Maillot Club – Qatar', prix: 8500,
          description: 'Qatar Stars League, qualité officielle', image: 'qatar.webp' },
        { code: 'ts', option: 'TS Equipements', nom: 'Maillot Club – TS Equipements', prix: 5500,
          description: 'Maillot TS exclusif, logo brodé, pour vos équipes locales', image: 'ts-m-1.webp' }
      ],
      options: [ { nom: 'Taille', valeurs: ['S', 'M', 'L', 'XL'] } ]
    },

    'maillots-club-ensemble': {
      categorie: 'maillots', emoji: '👕',
      choixVariante: 'Modèle',
      variantes: [
        { code: '1', option: 'Maillots CLUB 1', nom: 'Maillots CLUB – Modèle 1', prix: 9500,
          description: 'Ensemble club modèle 1, tissu dry-fit, couleurs vives', image: 'maillots-club-1.webp' },
        { code: '2', option: 'Maillots CLUB 2', nom: 'Maillots CLUB – Modèle 2', prix: 8500,
          description: 'Ensemble club modèle 2, coupe moderne', image: 'maillots-club-2.webp' },
        { code: '3', option: 'Maillots CLUB 3', nom: 'Maillots CLUB – Modèle 3', prix: 7500,
          description: 'Ensemble club modèle 3, design sportif', image: 'maillots-club-3.webp' },
        { code: 'a', option: 'Maillots CLUB A', nom: 'Maillots CLUB – Modèle A', prix: 8500,
          description: 'Ensemble club modèle A, haute résistance', image: 'maillots-club-a.webp', cadre: 'pi-land' },
        { code: 'b', option: 'Maillots CLUB B', nom: 'Maillots CLUB – Modèle B', prix: 9500,
          description: 'Ensemble club modèle B, coupe slim athlétique', image: 'maillots-club-b.webp', cadre: 'pi-land' }
      ],
      options: [ { nom: 'Taille', valeurs: ['S', 'M', 'L', 'XL'] } ]
    },

    'survetement': {
      categorie: 'survetements', emoji: '🏃',
      description: 'Survêtement pro, coupe athlétique, matière respirante',
      // Variantes affichées en pastilles de couleur
      pastilles: true,
      variantes: [
        { code: 'blanc-1', option: 'Blanc 1', couleur: '#f0ede8', nom: 'Survêtement Blanc 1', prix: 15500, image: 'survetement-blanc-1.webp' },
        { code: 'blanc-2', option: 'Blanc 2', couleur: '#e0e0e0', nom: 'Survêtement Blanc 2', prix: 16500, image: 'survetement-blanc-2.webp' },
        { code: 'cendre',  option: 'Cendré',  couleur: '#9e9e9e', nom: 'Survêtement Cendré',  prix: 15000, image: 'survetement-cendre.webp' },
        { code: 'gris',    option: 'Gris',    couleur: '#616161', nom: 'Survêtement Gris',    prix: 15000, image: 'survetement-gris.webp' },
        { code: 'jaune',   option: 'Jaune',   couleur: '#ffd600', nom: 'Survêtement Jaune',   prix: 16000, image: 'survetement-jaune.webp' },
        { code: 'orange',  option: 'Orange',  couleur: '#e65100', nom: 'Survêtement Orange',  prix: 14500, image: 'survetement-orange.webp' },
        { code: 'rouge',   option: 'Rouge',   couleur: '#c62828', nom: 'Survêtement Rouge',   prix: 15000, image: 'survetement-rouge.webp' },
        { code: 'vert',    option: 'Vert',    couleur: '#0c7a38', nom: 'Survêtement Vert',    prix: 16500, image: 'survetement-vert.webp' }
      ],
      options: [ { nom: 'Taille', valeurs: ['S', 'M', 'L', 'XL', 'XXL'] } ]
    },

    'cones': {
      categorie: 'entrainement', emoji: '🔶',
      description: 'Cônes pro résistants UV, lot pour entraînements club et académies',
      choixVariante: 'Lot',
      variantes: [
        { code: 'standard', option: 'Lot Standard',  nom: 'Cônes – Lot Standard',  prix: 5500, image: 'cones-d-entrainement-1.webp' },
        { code: 'compact-2', option: 'Lot Compact 2', nom: 'Cônes – Lot Compact 2', prix: 4500, image: 'cones-d-entrainement-2.webp' },
        { code: 'compact-3', option: 'Lot Compact 3', nom: 'Cônes – Lot Compact 3', prix: 3500, image: 'cones-d-entrainement-3.webp' },
        { code: 'pro-4', option: 'Lot Pro 4', nom: 'Cônes – Lot Pro 4', prix: 4500, image: 'cones-d-entrainement-4.webp' },
        { code: 'pro-5', option: 'Lot Pro 5', nom: 'Cônes – Lot Pro 5', prix: 3500, image: 'cones-d-entrainement-5.webp' }
      ]
    },

    'genouilleres': {
      categorie: 'accessoires', emoji: '🦵',
      description: 'Protection genou pro, maintien optimal, confort sur toute la durée du match',
      choixVariante: 'Modèle',
      variantes: [
        { code: '1', option: 'KNEE 1', nom: 'Genouillères KNEE – Modèle 1', prix: 6500, image: 'genouilleres-knee-1.webp' },
        { code: '2', option: 'KNEE 2', nom: 'Genouillères KNEE – Modèle 2', prix: 6500, image: 'genouilleres-knee-2.webp' },
        { code: 'v', option: 'KNEE V', nom: 'Genouillères KNEE – Modèle V', prix: 7500, image: 'genouilleres-knee-v.webp' },
        { code: 'x', option: 'KNEE X', nom: 'Genouillères KNEE – Modèle X', prix: 8500, image: 'genouilleres-knee-x.webp' }
      ],
      options: [ { nom: 'Taille', valeurs: ['S', 'M', 'L', 'XL'] } ]
    },

    'chaussettes': {
      categorie: 'accessoires', emoji: '🧦',
      nom: 'Chaussettes Football', prix: 1500, image: 'chaussette.webp',
      description: 'Chaussettes hautes anti-glisse, compression légère, toutes tailles',
      options: [ { nom: 'Taille', valeurs: ['35–38', '39–42', '43–46'] } ]
    },

    'chevilliere': {
      categorie: 'accessoires', emoji: '🦶',
      nom: 'Chevillière de Protection', prix: 4500, image: 'chevilliere.webp',
      description: 'Maintien cheville renforcé, prévention des entorses, usage terrain',
      options: [ { nom: 'Taille', valeurs: ['S', 'M', 'L', 'XL'] } ]
    },

    'piquets-slalom': {
      categorie: 'entrainement', emoji: '🔰',
      nom: 'Piquets de Slalom', prix: 4000, image: 'piquets-de-slalom.webp',
      description: 'Lot de piquets flexibles pour dribbles et agilité, résistants UV'
    },

    'tenues-completes': {
      categorie: 'maillots', emoji: '👕',
      nom: 'Maillots & Tenues Complètes', prix: 12000, image: 'maillots-tenues.webp',
      description: 'Ensemble maillot + short, personnalisable avec logo et numéro de club',
      options: [ { nom: 'Taille', valeurs: ['S', 'M', 'L', 'XL'] } ]
    },

    'accessoires-sportifs': {
      categorie: 'accessoires', emoji: '🎽',
      nom: 'Accessoires Sportifs', prix: 25000, image: 'accessoires-sportero.webp',
      description: 'Sacs de sport, sifflets arbitre, bouteilles réutilisables, gilets de marquage'
    },

    'equipements-club': {
      categorie: 'entrainement', emoji: '🏋️', surDevis: true,
      nom: 'Équipements Club & Académie', image: 'equipements-d-entrainement.webp',
      description: 'Mannequins, filets de but, échelles d\'agilité, buts pliables, plots'
    },

    'equipements-entrainement': {
      categorie: 'entrainement', emoji: '🏋️', surDevis: true,
      nom: 'Équipements d\'Entraînement', image: 'equipements-d-entrainement.webp',
      description: 'Appareils de musculation, accessoires de fitness, équipements polyvalents et spécialisés'
    },

    'cosmetique': {
      categorie: 'accessoires', emoji: '🧴', surDevis: true,
      nom: 'Cosmétique Sportif', image: 'gel-douche-adidas.webp',
      description: 'Gel douche, déodorant et crème hydratante après l\'effort — homme & femme',
      options: [ { nom: 'Genre', valeurs: ['Masculin', 'Féminin', 'Mixte'] } ]
    },

    /* ── BASKETBALL ───────────────────────────────────────────────── */

    'ballon-basket': {
      categorie: 'ballons', emoji: '🏀',
      choixVariante: 'Taille',
      variantes: [
        { code: '5', option: 'Taille 5 – Enfant/Mini', nom: 'Ballon Basketball – Taille 5', prix: 20000,
          description: 'Ballon T5 – Enfant / Mini Basketball, grip renforcé, indoor & outdoor', image: 'bask-ball-taille-5.webp' },
        { code: '6', option: 'Taille 6 – Femmes & Juniors', nom: 'Ballon Basketball – Taille 6', prix: 25000,
          description: 'Ballon officiel T6 – Femmes & Juniors, usage indoor & outdoor', image: 'bask-ball-taille-6.webp' }
      ],
      varianteParDefaut: '5'
    },

    'ballon-basket-pro': {
      categorie: 'ballons', emoji: '🏀',
      nom: 'Ballon Basketball Pro', prix: 30000, image: 'ballon-basketball-pro.webp',
      description: 'Ballon officiel taille 7 – Homme, grip ultra-résistant, usage indoor & outdoor',
      options: [ { nom: 'Taille', valeurs: ['7 – Hommes (officiel)', '6 – Femmes/Juniors', '5 – Enfant'] } ]
    },

    'chaussures-basket': {
      categorie: 'chaussures', emoji: '👟',
      nom: 'Chaussures Basketball Elite', prix: 15000, image: 'chaussures-basky-elite.webp',
      description: 'Semelle indoor anti-dérapante, tige haute protection cheville, amorti renforcé',
      options: [ { nom: 'Pointure', valeurs: ['39', '40', '41', '42', '43', '44', '45'] } ]
    },

    'maillot-basket': {
      categorie: 'maillots', emoji: '👕',
      description: 'Maillot basket pro, tissu dry-fit léger, personnalisable numéro & logo',
      choixVariante: 'Modèle',
      variantes: [
        { code: '1',  option: 'Maillot 1',  nom: 'Maillot Basketball – N°1',  prix: 8500, image: 'maillot-de-basketball-1.webp' },
        { code: '2',  option: 'Maillot 2',  nom: 'Maillot Basketball – N°2',  prix: 8500, image: 'maillot-de-basketball-2.webp' },
        { code: '3',  option: 'Maillot 3',  nom: 'Maillot Basketball – N°3',  prix: 7500, image: 'maillot-de-basketball-3.webp' },
        { code: '4',  option: 'Maillot 4',  nom: 'Maillot Basketball – N°4',  prix: 8500, image: 'maillot-de-basketball-4.webp' },
        { code: '5',  option: 'Maillot 5',  nom: 'Maillot Basketball – N°5',  prix: 7500, image: 'maillot-de-basketball-5.webp' },
        { code: '6',  option: 'Maillot 6',  nom: 'Maillot Basketball – N°6',  prix: 6500, image: 'maillot-de-basketball-6.webp' },
        { code: '7',  option: 'Maillot 7',  nom: 'Maillot Basketball – N°7',  prix: 7500, image: 'maillot-de-basketball-7.webp' },
        { code: '8',  option: 'Maillot 8',  nom: 'Maillot Basketball – N°8',  prix: 7500, image: 'maillot-de-basketball-8.webp' },
        { code: '9',  option: 'Maillot 9',  nom: 'Maillot Basketball – N°9',  prix: 7500, image: 'maillot-de-basketball-9.webp' },
        { code: '10', option: 'Maillot 10', nom: 'Maillot Basketball – N°10', prix: 6500, image: 'maillot-de-basketball-10.webp' },
        { code: '11', option: 'Maillot 11', nom: 'Maillot Basketball – N°11', prix: 8500, image: 'maillot-de-basketball-11.webp' },
        { code: '12', option: 'Maillot 12', nom: 'Maillot Basketball – N°12', prix: 7500, image: 'maillot-de-basketball-12.webp' }
      ],
      options: [ { nom: 'Taille', valeurs: ['S', 'M', 'L', 'XL', 'XXL'] } ]
    },

    'maillot-basket-officiel': {
      categorie: 'maillots', emoji: '👕',
      nom: 'Maillot Basketball Officiel', prix: 30000, image: 'maillot-basketball-officiel.webp',
      description: 'Tenue officielle club, personnalisable numéro & logo, tissu dry-fit pro',
      options: [ { nom: 'Taille', valeurs: ['S', 'M', 'L', 'XL', 'XXL'] } ]
    },

    'chronometre': {
      categorie: 'chronometres', emoji: '⏱️',
      description: 'Shot clock officiel, affichage LED haute visibilité, usage salle & terrain',
      choixVariante: 'Modèle',
      variantes: [
        { code: 'dore', option: 'Shot Clock Doré', nom: 'Chronomètre Shot Clock – Doré', prix: 25000, image: 'chronometre-shot-clock-d.webp' },
        { code: 'jaune', option: 'Shot Clock Jaune', nom: 'Chronomètre Shot Clock – Jaune', prix: 30000, image: 'chronometre-shot-clock-j.webp' }
      ]
    },

    'manchons': {
      categorie: 'accessoires', emoji: '💪',
      nom: 'Manchons de Compression', prix: 3500, image: 'manchons-de-compression.webp',
      description: 'Manchons bras & cheville, maintien muscle, anti-vibrations, usage intensif',
      options: [ { nom: 'Type', valeurs: ['Bras – S/M', 'Bras – L/XL', 'Cheville – S/M', 'Cheville – L/XL'] } ]
    },

    'accessoires-basket': {
      categorie: 'accessoires', emoji: '🎽',
      nom: 'Accessoires Basketball', prix: 45000, image: 'accessoires-sportero.webp',
      description: 'Sacs de sport, sifflets arbitre, cônes d\'entraînement, bouteilles isothermes'
    },

    'equipements-salle-basket': {
      categorie: 'accessoires', emoji: '🏀', surDevis: true,
      nom: 'Équipements Salle Basketball', image: 'equipements-salle-basketball.webp',
      description: 'Paniers, panneaux de marquage, tapis de protection, équipements officiels FIBA'
    }
  },

  /* ─────────────────────────────────────────────────────────────────
     2. CE QUE CHAQUE PAGE AFFICHE, DANS L'ORDRE
     On peut changer, pour une page seulement : badge, styleBadge
     ('new' = vert, 'promo' = rouge, '' = jaune), varianteParDefaut,
     description et cadre.
     ───────────────────────────────────────────────────────────────── */
  pages: {
    accueil: [
      { id: 'ballon-ts', badge: 'NOUVEAU', styleBadge: 'promo' },
      { id: 'ballon-basket', badge: 'BASKET', styleBadge: 'new', varianteParDefaut: '6' },
      { id: 'protege-tibias-ts', badge: 'NOUVEAU', styleBadge: 'promo' },
      { id: 'chaussures-football', badge: 'TOP' },
      { id: 'maillot-club', badge: 'PROMO', styleBadge: 'promo' },
      { id: 'maillots-club-ensemble', badge: 'CLUB', styleBadge: 'new' },
      { id: 'survetement' },
      { id: 'maillot-basket', badge: 'BASKET', styleBadge: 'new' },
      { id: 'chronometre', badge: 'PRO' },
      { id: 'cones' },
      { id: 'genouilleres' },
      { id: 'accessoires-sportifs' },
      { id: 'equipements-entrainement' },
      { id: 'cosmetique' }
    ],
    football: [
      { id: 'ballon-ts', badge: 'NOUVEAU', styleBadge: 'promo' },
      { id: 'ballon-fifa', badge: 'FIFA', styleBadge: 'new' },
      { id: 'protege-tibias-ts', badge: 'NOUVEAU', styleBadge: 'promo' },
      { id: 'chaussures-football', badge: 'TOP' },
      { id: 'maillot-club', badge: 'PROMO', styleBadge: 'promo' },
      { id: 'maillots-club-ensemble', badge: 'CLUB', styleBadge: 'new' },
      { id: 'survetement' },
      { id: 'cones' },
      { id: 'genouilleres' },
      { id: 'chaussettes' },
      { id: 'chevilliere' },
      { id: 'piquets-slalom' },
      { id: 'tenues-completes' },
      { id: 'accessoires-sportifs' },
      { id: 'equipements-club' }
    ],
    basketball: [
      { id: 'ballon-basket', badge: 'FIBA', styleBadge: 'new', cadre: 'pi-bball' },
      { id: 'ballon-basket-pro', badge: 'PRO', cadre: 'pi-bball' },
      { id: 'chaussures-basket', badge: 'TOP' },
      { id: 'maillot-basket', badge: 'PROMO', styleBadge: 'promo' },
      { id: 'maillot-basket-officiel' },
      { id: 'chronometre', badge: 'OFFICIEL', styleBadge: 'new' },
      { id: 'genouilleres', description: 'Protection genou haute performance, maintien optimal pour les sauts et réceptions' },
      { id: 'manchons' },
      { id: 'accessoires-basket' },
      { id: 'equipements-salle-basket' }
    ]
  }
};
