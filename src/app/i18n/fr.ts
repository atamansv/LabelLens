import type { Lang, Translations } from '../lib/i18n';

export const fr: Translations = {
  code: 'fr',
  label: 'Français',
  locale: 'fr-FR',

  nav: {
    docTitle: 'LabelLens — les étiquettes alimentaires en langage clair',
    logoTag: 'les étiquettes, en langage clair',
    scan: 'Analyser une étiquette',
    foods: 'Aliments',
    myths: 'Mythes',
    saved: 'Enregistrés',
    footer:
      'Outil éducatif, pas un avis médical. Les estimations reposent sur les recommandations de l’OMS et sur le modèle de profilage nutritionnel de l’UE. Les valeurs sont des moyennes typiques : vérifiez toujours l’étiquette réelle.',
  },

  scanner: {
    heroTitle: 'Que dit vraiment cette étiquette ?',
    heroSub:
      'Commencez à taper le nom d’un produit pour obtenir des suggestions — de la liste intégrée et d’Open Food Facts — ou recopiez les valeurs nutritionnelles de n’importe quel emballage (par 100 g, ou par 100 ml pour les boissons). Puis obtenez un verdict en langage clair. Sans jargon, sans honte.',
    namePlaceholder: 'Nom du produit — commencez à taper (ex. « cola »)',
    solid: 'Aliment / solide',
    liquid: 'Boisson / liquide',
    foodType: 'Type d’aliment',
    lblEnergy: 'Énergie (kcal)',
    lblSugar: 'Sucre (g)',
    lblSalt: 'Sel (g)',
    lblSatFat: 'Lipides saturés (g)',
    lblFiber: 'Fibres (g)',
    hint: 'La plupart des étiquettes indiquent les valeurs par 100 g. Pour les boissons, utilisez les chiffres par 100 ml et choisissez « Boisson / liquide » : les seuils s’adaptent. Choisir une suggestion remplit les nombres automatiquement (vous pouvez encore les ajuster).',
    btnVerdict: 'J’obtiens mon verdict',
    btnSave: 'Enregistrer pour plus tard',
    btnReset: 'Réinitialiser le formulaire',
    needName: 'Donnez-lui d’abord un nom, par ex. « Cola ».',
    savedOk: 'Enregistré — retrouvez-le dans l’onglet « Enregistrés ».',
    examplesIntro: 'Pas d’emballage sous la main ? Essayez un produit connu :',
    searching: 'Recherche dans Open Food Facts…',
    noMatches: 'Aucun résultat — saisissez les valeurs manuellement.',
    offUnreachable:
      'Impossible de joindre Open Food Facts pour l’instant — saisissez les valeurs manuellement.',
    sourceLocal: 'Valeurs de la liste intégrée — moyennes typiques.',
    sourceOff: 'Valeurs issues d’Open Food Facts{brand} — vérifiez avec l’étiquette.',
    sourceLink: 'Voir la source ↗',
    tipsTitle: 'À essayer',
  },

  verdict: {
    per100g: 'par 100 g',
    per100ml: 'par 100 ml',
    unitKcal: 'kcal',
    unitG: 'g',
    lblEnergy: 'Énergie',
    lblSugar: 'Sucre',
    lblSalt: 'Sel',
    lblSatFat: 'Gras sat.',
    lblFiber: 'Fibres',
    valEnergy: '{v} {u} {per}',
    valSugar: '{v} {u} {per}{tsp}',
    valSalt: '{v} {u} {per}',
    valFat: '{v} {u} {per}',
    valFiber: '{v} {u} {per}',
    tsp: ' (environ {v} c. à c.)',
    kcalGreen: 'peu énergétique',
    kcalAmber: 'énergie moyenne',
    kcalRed: 'très énergétique — un peu suffit',
    sugarGreen: 'du côté bas',
    sugarAmber:
      'niveau moyen ; l’OMS suggère de garder les sucres libres sous ~10 % de l’énergie quotidienne (≈50 g pour 2000 kcal)',
    sugarRed: 'élevé — retenez la règle des sucres libres : sous ~50 g par jour',
    saltGreen: 'peu de sel',
    saltAmber: 'sel moyen',
    saltRed: 'élevé — l’OMS suggère moins de 5 g de sel pour toute la journée',
    fatGreen: 'peu de lipides saturés',
    fatAmber: 'lipides saturés moyens',
    fatRed: 'beaucoup de lipides saturés',
    fiberGreen: 'bonnes fibres — elles font durer la satiété (visez 25–30 g par jour)',
    fiberAmber: 'quelques fibres',
    fiberRed: 'peu de fibres',
    headGreen: 'Un bon choix',
    headAmber: 'Un choix correct, avec modération',
    headRed: 'Un plaisir, pas une base',
    blurbGreen:
      'Les chiffres sont bons — cet aliment peut faire partie régulière de votre assiette.',
    blurbAmber:
      'Rien de terrible, mais ce n’est pas un aliment « gratuit ». Les portions comptent, et le remplacer de temps en temps est un bon réflexe.',
    blurbRed:
      'Riche en {issues} {per}. Parfait pour les jours spéciaux — sans le laisser s’inviter tous les jours.',
    issueSugar: 'sucre ({v} g)',
    issueSalt: 'sel ({v} g)',
    issueFat: 'lipides saturés ({v} g)',
    issueEnergy: 'énergie ({v} kcal)',
    tipSugar:
      'Cherchez une version moins sucrée — ou remplacez par un aliment plus riche en fibres (voir l’onglet « Aliments »).',
    tipSalt: 'La plupart des produits ont une version « sel réduit », souvent tout aussi bonne.',
    tipFat:
      'Quand c’est possible, échangez les lipides saturés contre des insaturés (huile d’olive, noix, avocat).',
    tipFiber:
      'Ajoutez des fibres ailleurs dans la journée : céréales complètes, légumineuses, légumes ou fruits.',
  },

  foods: {
    heroTitle: 'Aliments connus, décryptés',
    heroSub:
      'Valeurs typiques des aliments que les gens mangent vraiment. Cherchez, comparez les feux de signalisation, et voyez un meilleur substitut.',
    searchPlaceholder: 'Rechercher des aliments…',
    allCats: 'Tous',
    openScanner: 'Ouvrir dans l’analyseur',
    noMatch: 'Aucune correspondance — essayez une autre recherche.',
    cats: {
      sauces: 'Sauces',
      drinks: 'Boissons',
      bread: 'Pain et céréales',
      snacks: 'Snacks',
      dairy: 'Produits laitiers et œufs',
      fats: 'Corps gras et huiles',
      pantry: 'Garde-manger',
      produce: 'Fruits et légumes',
      protein: 'Protéines',
    },
    items: {
      ketchup: {
        name: 'Ketchup',
        note: 'La fameuse sauce sucrée-salée.',
        tip: 'Un appui de doseur suffit ; une bouteille sur les chips, là on dérape. À la maison : pâte de tomate + un filet de vinaigre + des épices = moins de sucre.',
      },
      'orange-juice': {
        name: 'Jus d’orange',
        note: 'Tout le sucre, presque plus de fibres.',
        tip: 'La plupart du temps, mangez l’orange : mêmes vitamines, et les fibres ralentissent le sucre.',
      },
      cola: {
        name: 'Cola',
        note: 'De l’eau sucrée avec du gaz, et peu d’autre chose.',
        tip: 'Eau gazeuse + un rond de citron vert : le rituel reste, le sucre tombe à zéro.',
      },
      'white-bread': {
        name: 'Pain blanc',
        note: 'Énergie rapide, peu de fibres.',
        tip: 'Visez le 100 % complet : 6 g de fibres ou plus pour 100 g.',
      },
      'wholegrain-bread': {
        name: 'Pain complet',
        note: 'Les fibres gardent la satiété plus longtemps.',
        tip: 'Regardez les ingrédients : « complet » doit venir en premier, avant « farine de blé ».',
      },
      'oat-bran': {
        name: 'Son d’avoine',
        note: 'Un champion de fibres pour le petit-déjeuner.',
        tip: 'Gardez le topping pour les fruits — c’est là que le sucre s’infiltre.',
      },
      'potato-chips': {
        name: 'Chips',
        note: 'Conçues pour « une de plus ».',
        tip: 'Popcorn soufflé à l’air ou pois chiches grillés : le même croustillant, une fraction de l’énergie.',
      },
      'milk-chocolate': {
        name: 'Chocolat au lait',
        note: 'Presque du sucre, habillé en dessert.',
        tip: 'Si vous vous faites plaisir, un ou deux carrés de chocolat noir 70 % font mieux.',
      },
      'dark-chocolate': {
        name: 'Chocolat noir 70 %',
        note: 'Moins de sucre — mais le beurre de cacao garde les gras saturés hauts.',
        tip: 'Un ou deux carrés avec le café, c’est un rituel raisonnable. La tablette devant la télé, non.',
      },
      'ice-cream': {
        name: 'Crème glacée (vanille)',
        note: 'Un classique aimé : sucre + gras dans une boule.',
        tip: 'Réduisez le bol, augmentez les fruits : une plus petite boule avec des myrtilles comble la même envie.',
      },
      'protein-bar': {
        name: 'Barre protéinée (typique)',
        note: '« Protéines » peut cacher une étiquette de bonbon.',
        tip: 'Si le sucre dépasse les protéines sur l’étiquette, c’est un bonbon en tenue de sport. Noix + fruit battent la plupart des barres.',
      },
      'plain-yogurt': {
        name: 'Yaourt nature (entier)',
        note: 'Crémeux et raisonnable sur l’échelle du sucre.',
        tip: 'Si vous aimez l’épais, la version grec 2 % divise par deux les lipides saturés.',
      },
      'greek-yogurt': {
        name: 'Yaourt grec 2 %',
        note: 'Champion de protéines pour un encas.',
        tip: 'Servez-le avec des fruits plutôt que de couler un bocal « aromatisé » sucré dessus.',
      },
      eggs: {
        name: 'Œufs (durs)',
        note: 'Protéine bon marché et complète, avec peu de gras saturé.',
        tip: 'Pour la plupart, un ou deux œufs par jour, ça va — l’ensemble de la journée compte plus.',
      },
      butter: {
        name: 'Beurre',
        note: 'Une bombe de saveur, très énergétique.',
        tip: 'Gardez-le pour le goût, mais une cuillère à café, c’est une habitude et une cuillère à soupe un festin. Cuisinez à l’huile d’olive.',
      },
      'olive-oil': {
        name: 'Huile d’olive vierge extra',
        note: 'Le meilleur des gras — mais 100 % gras.',
        tip: 'Servez-la à la cuillère, pas à la bouteille : un filet est une habitude ; la verser, c’est un festin.',
      },
      'canned-soup': {
        name: 'Soupe de bœuf en conserve',
        note: 'Bonne, et très salée en silence.',
        tip: 'Choisissez une version à sel réduit, ou cuisinez de A à Z : c’est vous qui décidez du sel.',
      },
      'instant-noodles': {
        name: 'Nouilles instantanées',
        note: 'Le sachet d’épices fait beaucoup de travail.',
        tip: 'Utilisez la moitié de l’assaisonnement + une poignée de légumes. Le confort reste, le sel chute.',
      },
      honey: {
        name: 'Miel',
        note: 'Du sucre quand même, avec une jolie histoire.',
        tip: 'Moins de sucre en général, ou des fruits pour le doux — le palais s’adapte en deux ou trois semaines.',
      },
      'peanut-butter': {
        name: 'Beurre de cacahuète',
        note: 'Protéines + fibres, mais très dense à la cuillère.',
        tip: 'Le naturel (cacahuètes + sel seulement) est bien meilleur en chiffres — à la cuillère, avec des fruits ou des légumes.',
      },
      hummus: {
        name: 'Houmous',
        note: 'Bonne base de trempette, surtout avec des légumes.',
        tip: 'Si la portion semble lourde, allégez avec de l’eau — pas de l’huile.',
      },
      apple: {
        name: 'Pomme',
        note: 'Sucre de fruit, freiné par les fibres.',
        tip: 'Une pomme entière bat un verre de jus de pomme, à chaque fois.',
      },
      banana: {
        name: 'Banane',
        note: 'Énergie rapide dans une peau.',
        tip: 'Excellent carburant autour de l’entraînement — les glucides sont une force, pas un défaut.',
      },
      tomato: {
        name: 'Tomate',
        note: 'Héros du garde-manger : salades, sauces, soupes.',
        tip: 'Une cuillère d’huile d’olive aide à révéler les saveurs de la tomate.',
      },
      avocado: {
        name: 'Avocat',
        note: 'Riche en gras, surtout du bon non saturé.',
        tip: 'Une moitié d’avocat par jour est un objectif raisonnable.',
      },
      broccoli: {
        name: 'Brocoli',
        note: 'Presque que des avantages.',
        tip: 'Vapez 4–5 minutes au lieu de bouillir — garde la couleur, la texture et la plupart des vitamines.',
      },
      chicken: {
        name: 'Blanc de poulet (grillé)',
        note: 'Protéine maigre, presque pas de sucre.',
        tip: 'Grillez ou au four avec des herbes — du goût sans ajouter sucre ni sel.',
      },
      tuna: {
        name: 'Thon (à l’eau)',
        note: 'Protéine qui se conserve, peu de raisons de s’inquiéter.',
        tip: 'Choisissez « à l’eau » plutôt qu’« à l’huile » pour couper l’énergie ; les protéines restent.',
      },
      lentils: {
        name: 'Lentilles (cuites)',
        note: 'Protéines + fibres bon marché, qui se conservent.',
        tip: 'Cuisinez une marmite une fois, mangez en deux repas.',
      },
      'black-beans': {
        name: 'Haricots noirs (cuits)',
        note: 'Les grammes de protéines + fibres les moins chers du marché.',
        tip: 'Haricots, lentilles et pois chiches font les soupes, les burritos et la moitié des meilleures casseroles du monde.',
      },
    },
  },

  myths: {
    heroTitle: 'Mythes vs faits',
    heroSub:
      'Douze affirmations que vous avez probablement entendues — vérifiées contre ce que dit réellement la preuve. « Mi-vrai » est une vraie catégorie.',
    tagMyth: 'Mythe',
    tagHalf: 'Mi-vrai',
    items: {
      carbs: {
        claim: 'Les glucides font grossir',
        fact: 'C’est le bilan énergétique qui décide. Céréales complètes, légumineuses et légumes sont des glucides — et du bon côté. Ce sont surtout les glucides raffinés, « blancs », qui surchargent l’estomac : voilà le vrai problème.',
      },
      juice: {
        claim: 'Le jus de fruit est aussi sain que le fruit',
        fact: 'Le jus garde le sucre et perd les fibres. Un verre est absorbé vite ; une pomme prend dix minutes à mâcher. La plupart du temps, le fruit entier est le meilleur choix.',
      },
      fats: {
        claim: 'Tous les gras font grossir',
        fact: 'Les gras sont denses en énergie, donc faciles à grignoter en trop — mais le type compte. Huile d’olive, avocat et noix sont surtout insaturés ; beurre, huile de palme et snacks gras sont surtout saturés. Changez la source, gardez le goût.',
      },
      'diet-drinks': {
        claim: 'Les boissons light sont un choix sain',
        fact: 'Moins de calories que le cola — c’est le gain. Mais elles entretiennent l’habitude du goût sucré, et on les remplace souvent par d’autres excès. L’eau est la référence ; la light est l’exception.',
      },
      water: {
        claim: 'Il faut boire 8 verres d’eau par jour',
        fact: 'La règle des 8 verres n’a pas de base scientifique. La soif, et une urine pale, sont de bons signaux. Thé, lait et aliments riches en eau comptent tous.',
      },
      'egg-cholesterol': {
        claim: 'Les œufs sont mauvais à cause du cholestérol',
        fact: 'Pour la plupart des gens, le cholestérol alimentaire a un effet modéré sur le cholestérol sanguin ; l’alimentation dans son ensemble compte plus. Quelques œufs par jour rentrent dans la plupart des régimes sains.',
      },
      microwave: {
        claim: 'Le micro-ondes détruit les nutriments',
        fact: 'Un chauffage court et doux préserve d’ordinaire plus de nutriments qu’une longue ébullition. Les vitamines sensibles à la chaleur dépendent du temps et de la température — pas du micro-ondes en lui-même.',
      },
      organic: {
        claim: 'Le bio est toujours plus nutritif',
        fact: 'La recherche ne montre pas un gain nutritionnel régulier. Le bio peut réduire certains résidus de pesticides — un vrai plus — mais ce n’est pas une mise à niveau de vitamines.',
      },
      detox: {
        claim: 'Les cures détox réinitialisent le corps',
        fact: 'Votre foie et vos reins le font gratuitement, chaque jour. Aucun thé ni jeûne au jus ne les surpasse, et la plupart vous coûtent simplement votre nourriture normale.',
      },
      gluten: {
        claim: 'Sans gluten est plus sain pour tout le monde',
        fact: 'C’est nécessaire pour la maladie cœliaque ou la sensibilité au gluten. Pour les autres, cela veut souvent dire moins de céréales complètes, plus de prix, et plus de substituts transformés.',
      },
      'fasted-training': {
        claim: 'S’entraîner à jeun fait brûler plus de gras',
        fact: 'Dans cet état, vous brûlez une part légèrement plus élevée de gras, mais la différence sur la journée est faible. C’est le bilan énergétique total qui décide ; mangez si vous avez faim.',
      },
      'fruit-snacks': {
        claim: 'Grignoter du fruit est toujours le bon choix',
        fact: 'Le fruit est excellent — mais c’est quand même des calories, et son sucre est rapide. Pour certains, une poignée de noix avec des légumes entretient mieux la satiété entre les repas. Associez le snack à la mission.',
      },
    },
  },

  saved: {
    title: 'Étiquettes enregistrées',
    sub: 'Vos propres produits, conservés dans ce navigateur.',
    export: 'Exporter en JSON',
    savedOn: 'enregistré {date}',
    openScanner: 'Ouvrir dans l’analyseur',
    deleteBtn: 'Supprimer',
    emptyText:
      'Rien d’enregistré pour l’instant. Analysez une étiquette, donnez-lui un nom, puis appuyez sur « Enregistrer pour plus tard ».',
    emptyCta: 'Analysez votre première étiquette →',
  },

  langSwitch: 'Langue',
};
