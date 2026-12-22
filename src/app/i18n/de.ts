import type { Lang, Translations } from '../lib/i18n';

export const de: Translations = {
  code: 'de',
  label: 'Deutsch',
  locale: 'de-DE',

  nav: {
    docTitle: 'LabelLens — Nährwertetiketten in verständlicher Sprache',
    logoTag: 'Etiketten, in verständlicher Sprache',
    scan: 'Etikette prüfen',
    foods: 'Lebensmittel',
    myths: 'Mythen',
    saved: 'Gespeichert',
    footer:
      'Bildungstool, keine medizinische Beratung. Die Schätzungen basieren auf WHO-Empfehlungen und dem EU-Nährstoffprofil-Modell. Die Werte sind typische Durchschnittswerte — schau immer auf die eigentliche Etikette.',
  },

  scanner: {
    heroTitle: 'Was sagt diese Etikette wirklich?',
    heroSub:
      'Tipp einen Produktnamen ein, um Vorschläge zu bekommen — aus der eingebauten Liste und aus Open Food Facts — oder übertrage die Nährwerte von jeder Verpackung (pro 100 g, oder pro 100 ml bei Getränken). Danach bekommst du ein Urteil in verständlicher Sprache. Ohne Fachbegriffe, ohne Scham.',
    namePlaceholder: 'Produktname — eintippen (z. B. „Cola“)',
    solid: 'Essen / fest',
    liquid: 'Getränk / flüssig',
    foodType: 'Lebensmitteltyp',
    lblEnergy: 'Energie (kcal)',
    lblSugar: 'Zucker (g)',
    lblSalt: 'Salz (g)',
    lblSatFat: 'Gesättigte Fette (g)',
    lblFiber: 'Ballaststoffe (g)',
    hint: 'Die meisten Nährwertangaben zeigen Werte pro 100 g. Bei Getränken nimm die Angaben pro 100 ml und wähle „Getränk / flüssig“ — die Schwellenwerte passen sich an. Ein gewählter Vorschlag füllt die Zahlen automatisch (du kannst sie danach noch anpassen).',
    btnVerdict: 'Mein Urteil holen',
    btnSave: 'Später speichern',
    btnReset: 'Formular zurücksetzen',
    needName: 'Gib ihm zuerst einen Namen, z. B. „Cola“.',
    savedOk: 'Gespeichert — du findest es im Reiter „Gespeichert“.',
    examplesIntro: 'Keine Verpackung zur Hand? Probier einen bekannten:',
    searching: 'Suche in Open Food Facts…',
    noMatches: 'Keine Treffer — gib die Werte manuell ein.',
    offUnreachable: 'Open Food Facts ist gerade nicht erreichbar — gib die Werte manuell ein.',
    sourceLocal: 'Werte aus der eingebauten Liste — typische Durchschnittswerte.',
    sourceOff: 'Werte aus Open Food Facts{brand} — überprüfe mit der Etikette.',
    sourceLink: 'Quelle ansehen ↗',
    tipsTitle: 'Lohnenswert',
  },

  verdict: {
    per100g: 'pro 100 g',
    per100ml: 'pro 100 ml',
    unitKcal: 'kcal',
    unitG: 'g',
    lblEnergy: 'Energie',
    lblSugar: 'Zucker',
    lblSalt: 'Salz',
    lblSatFat: 'Ges. Fette',
    lblFiber: 'Ballast',
    valEnergy: '{v} {u} {per}',
    valSugar: '{v} {u} {per}{tsp}',
    valSalt: '{v} {u} {per}',
    valFat: '{v} {u} {per}',
    valFiber: '{v} {u} {per}',
    tsp: ' (etwa {v} TL)',
    kcalGreen: 'wenig Energie',
    kcalAmber: 'mittlere Energie',
    kcalRed: 'viel Energie — ein bisschen reicht',
    sugarGreen: 'auf der niedrigen Seite',
    sugarAmber:
      'mittlere Werte; die WHO empfiehlt, freie Zucker unter ~10 % der täglichen Energie zu halten (≈50 g bei 2000 kcal)',
    sugarRed: 'hoch — denk an die Faustregel: freie Zucker unter ~50 g pro Tag',
    saltGreen: 'wenig Salz',
    saltAmber: 'mittlerer Salzgehalt',
    saltRed: 'hoch — die WHO empfiehlt unter 5 g Salz für den ganzen Tag',
    fatGreen: 'wenig gesättigte Fette',
    fatAmber: 'mittlere gesättigte Fette',
    fatRed: 'viele gesättigte Fette',
    fiberGreen: 'gute Ballaststoffe — sie halten länger satt (Ziel: 25–30 g pro Tag)',
    fiberAmber: 'etwas Ballast',
    fiberRed: 'wenig Ballaststoffe',
    headGreen: 'Eine solide Wahl',
    headAmber: 'Eine ordentliche Wahl, in Maßen',
    headRed: 'Ein Genuss, keine Basis',
    blurbGreen: 'Die Zahlen sehen gut aus — das darf regelmäßig auf deinem Teller landen.',
    blurbAmber:
      'Kein Grund zur Sorge, aber es ist kein „kostenloses“ Essen. Portionen zählen, und gelegentlich etwas anderes zu wählen ist eine gesunde Gewohnheit.',
    blurbRed:
      'Hoch in {issues} {per}. Perfekt für besondere Tage — nur nicht jeden Tag einschleichen lassen.',
    issueSugar: 'Zucker ({v} g)',
    issueSalt: 'Salz ({v} g)',
    issueFat: 'gesättigte Fette ({v} g)',
    issueEnergy: 'Energie ({v} kcal)',
    tipSugar:
      'Such die zuckerärmere Variante — oder den Tausch mit mehr Ballast (siehe Reiter „Lebensmittel“).',
    tipSalt:
      'Die meisten Produkte gibt es in einer „salzreduzierten“ Version, oft genau so lecker.',
    tipFat: 'Wo du kannst, tausch gesättigte Fette gegen ungesättigte (Olivenöl, Nüsse, Avocado).',
    tipFiber:
      'Füge andernorts im Tag Ballaststoffe hinzu: Vollkorn, Hülsenfrüchte, Gemüse oder Obst.',
  },

  foods: {
    heroTitle: 'Bekannte Lebensmittel, entschlüsselt',
    heroSub:
      'Typische Werte für Lebensmittel, die Menschen tatsächlich essen. Suche, vergleiche die Ampelfarben und sieh den besseren Tausch.',
    searchPlaceholder: 'Lebensmittel suchen…',
    allCats: 'Alle',
    openScanner: 'Im Scanner öffnen',
    noMatch: 'Nichts gefunden — such nach etwas anderem.',
    cats: {
      sauces: 'Saucen',
      drinks: 'Getränke',
      bread: 'Brot & Getreide',
      snacks: 'Snacks',
      dairy: 'Milchprodukte & Eier',
      fats: 'Fette & Öle',
      pantry: 'Vorratskammer',
      produce: 'Obst & Gemüse',
      protein: 'Protein',
    },
    items: {
      ketchup: {
        name: 'Ketchup',
        note: 'Der berühmte süß-salzige Dip.',
        tip: 'Ein Druck ist okay, eine Flasche über die Chips nicht. Zu Hause: Tomatenmark + ein Schuss Essig + Gewürze = weniger Zucker.',
      },
      'orange-juice': {
        name: 'Orangensaft',
        note: 'Aller Zucker, fast kein Ballaststoff.',
        tip: 'An den meisten Tagen die Orange essen: dieselben Vitamine, und das Ballast bremst den Zucker.',
      },
      cola: {
        name: 'Cola',
        note: 'Gesüßtes Wasser mit Sprudel.',
        tip: 'Sprudelwasser + eine Limettenscheibe: das Ritual bleibt, der Zucker fällt auf null.',
      },
      'white-bread': {
        name: 'Weißbrot',
        note: 'Schnelle Energie, wenig Ballast.',
        tip: 'Such 100 % Vollkorn — am besten 6 g+ Ballast pro 100 g.',
      },
      'wholegrain-bread': {
        name: 'Vollkornbrot',
        note: 'Ballast hält länger satt.',
        tip: 'Zutatenliste lesen: „Vollkorn“ muss vor „Weizenmehl“ stehen.',
      },
      'oat-bran': {
        name: 'Haferflocken',
        note: 'Ein Ballast-Muskel fürs Frühstück.',
        tip: 'Obst als Topping reicht — dort schleicht sich der Zucker ein.',
      },
      'potato-chips': {
        name: 'Kartoffelchips',
        note: 'Gemacht für „noch eine“.',
        tip: 'Airpopcorn oder geröstete Kichererbsen: derselbe Crunch, ein Bruchteil der Energie.',
      },
      'milk-chocolate': {
        name: 'Milchschokolade',
        note: 'Meist Zucker, verkleidet als Dessert.',
        tip: 'Wenn du dich gönnst: ein, zwei Stücke 70 % Zartbitter.',
      },
      'dark-chocolate': {
        name: 'Zartbitter 70 %',
        note: 'Weniger Zucker — aber Kakaobutter hält die gesättigten Fette hoch.',
        tip: 'Ein, zwei Stücke zum Kaffee sind ein sinnvolles Ritual. Die Tafel vor dem Fernseher nicht.',
      },
      'ice-cream': {
        name: 'Eis (Vanille)',
        note: 'Ein geliebter Klassiker: Zucker + Fett in einer Kugel.',
        tip: 'Kleiner Becher, mehr Obst: eine kleinere Kugel mit Beeren deckt denselben Heißhunger.',
      },
      'protein-bar': {
        name: 'Proteinriegel (typisch)',
        note: '„Protein“ kann ein Bonbon-Label verbergen.',
        tip: 'Wenn auf dem Label Zucker über Protein steht, ist es ein Bonbon im Sport-Outfit. Nüsse + Obst schlagen die meisten Riegel.',
      },
      'plain-yogurt': {
        name: 'Naturjoghurt (vollfett)',
        note: 'Cremig und mäßig auf der Zucker-Skala.',
        tip: 'Wenn du es dick magst: 2 % griechisch halbiert die gesättigten Fette ungefähr.',
      },
      'greek-yogurt': {
        name: 'Griechischer Joghurt 2 %',
        note: 'Protein-Champion für zwischendurch.',
        tip: 'Mit Obst servieren statt eines gezuckerten „aromatisierten“ Tubs drüber.',
      },
      eggs: {
        name: 'Eier (gekocht)',
        note: 'Günstiges, vollständiges Protein mit moderatem Fett.',
        tip: 'Für die meisten: ein, zwei am Tag sind fein — das ganztägige Muster zählt mehr.',
      },
      butter: {
        name: 'Butter',
        note: 'Eine Geschmacksbombe, sehr energiereich.',
        tip: 'Behalte sie für den Geschmack, aber ein Teelöffel ist Gewohnheit, ein Esslöffel ein Fest. Zum Kochen: Olivenöl.',
      },
      'olive-oil': {
        name: 'Olivenöl extra nativ',
        note: 'Die beste Art Fett — aber 100 % Fett.',
        tip: 'Löffelweise, nicht aus der Flasche: ein Streifen ist Gewohnheit, schütten ist ein Fest.',
      },
      'canned-soup': {
        name: 'Rindersuppe aus der Dose',
        note: 'Lecker, und leise sehr salzig.',
        tip: 'Wählt eine salzreduzierte Version oder kocht selbst — das Salz bestimmt ihr.',
      },
      'instant-noodles': {
        name: 'Sofortnudeln',
        note: 'Das Würzpaket macht die ganze Arbeit.',
        tip: 'Halbe Würze + eine Handvoll Gemüse. Der Komfort bleibt, das Salz stürzt.',
      },
      honey: {
        name: 'Honig',
        note: 'Trotzdem Zucker, mit schöner Story.',
        tip: 'Weniger Süßungsmittel insgesamt, oder Obst für die Süße — der Gaumen gewöhnt sich in zwei, drei Wochen.',
      },
      'peanut-butter': {
        name: 'Erdnussbutter',
        note: 'Protein + Ballast, aber löffelweise sehr dicht.',
        tip: 'Die natürliche Sorte (nur Erdnüsse + Salz) sieht in den Zahlen deutlich besser aus — löffeln, mit Obst oder Gemüse.',
      },
      hummus: {
        name: 'Hummus',
        note: 'Gute Dip-Basis, besonders zu Gemüse.',
        tip: 'Falls die Portion schwer erscheint: mit Wasser strecken — nicht mit Öl.',
      },
      apple: {
        name: 'Apfel',
        note: 'Fruchtzucker, gebremst durch Ballast.',
        tip: 'Ein ganzer Apfel schlägt jedes Glas Apfelsaft.',
      },
      banana: {
        name: 'Banane',
        note: 'Schnelle Energie in einer Schale.',
        tip: 'Super Treibstoff rund ums Training — die Kohlenhydrate sind ein Feature, kein Bug.',
      },
      tomato: {
        name: 'Tomate',
        note: 'Ein Vorrats-Held: Salate, Saucen, Suppen.',
        tip: 'Ein Löffel Olivenöl lässt die Tomatengeschmäcker aufleuchten.',
      },
      avocado: {
        name: 'Avocado',
        note: 'Fettreich, vor allem die gesunde ungesättigte Art.',
        tip: 'Eine halbe Avocado am Tag ist ein sinnvolles Ziel.',
      },
      broccoli: {
        name: 'Brokkoli',
        note: 'Fast nur Vorteile.',
        tip: '4–5 Minuten dämpfen statt kochen — behält Farbe, Biss und die meisten Vitamine.',
      },
      chicken: {
        name: 'Hähnchenbrust (gegrillt)',
        note: 'Mageres Protein, kaum Zucker.',
        tip: 'Gegrillt oder gebacken mit Kräutern — Geschmack ohne Zucker und Salz.',
      },
      tuna: {
        name: 'Thunfisch (im Wasser)',
        note: 'Haltbares Protein mit wenig Ärger.',
        tip: '„Im Wasser“ statt „im Öl“ wählen, um die Energie zu senken; das Protein bleibt gleich.',
      },
      lentils: {
        name: 'Linsen (gekocht)',
        note: 'Günstig, haltbar, Protein + Ballast.',
        tip: 'Ein Topf kochen, zwei Mahlzeiten essen.',
      },
      'black-beans': {
        name: 'Schwarze Bohnen (gekocht)',
        note: 'Die billigsten Gramm Protein + Ballast, die es gibt.',
        tip: 'Bohnen, Linsen und Kichererbsen tragen Suppen, Burritos und die Hälfte der besten Gerichte der Welt.',
      },
    },
  },

  myths: {
    heroTitle: 'Mythen vs Fakten',
    heroSub:
      'Zwölf Aussagen, die du wahrscheinlich schon gehört hast — geprüft gegen das, was die Evidenz wirklich sagt. „Halb wahr“ ist eine echte Kategorie.',
    tagMyth: 'Mythos',
    tagHalf: 'Halb wahr',
    items: {
      carbs: {
        claim: 'Kohlenhydrate machen dick',
        fact: 'Entscheidet der Energie-Bedarf. Vollkorn, Hülsenfrüchte und Gemüse sind Kohlenhydrate — und auf der guten Seite. Vor allem raffinierte, „weiße“ Kohlenhydrate füllen den Magen zu sehr; das ist das eigentliche Problem.',
      },
      juice: {
        claim: 'Fruchtsaft ist so gesund wie Obst',
        fact: 'Der Saft behält den Zucker und verliert den Ballast. Ein Glas wird schnell aufgenommen; ein Apfel dauert zehn Minuten zum Kauen. An den meisten Tagen ist das ganze Obst die bessere Wahl.',
      },
      fats: {
        claim: 'Alle Fette machen dick',
        fact: 'Fette sind energiereich, also leicht zu overeat — aber die Art zählt. Olivenöl, Avocado und Nüsse sind meist ungesättigt; Butter, Palmöl und fettsreiche Snacks meist gesättigt. Quelle tauschen, Geschmack behalten.',
      },
      'diet-drinks': {
        claim: 'Light-Getränke sind eine gesunde Alternative',
        fact: 'Weniger Kalorien als Cola — das ist der Gewinn. Aber sie halten den süßen Geschmacksgewohnheit am Leben, und man ersetzt sie oft durch andere Extras. Wasser ist der Standard; Light das Ausnahme.',
      },
      water: {
        claim: 'Man muss 8 Gläser Wasser am Tag trinken',
        fact: 'Die 8-Gläser-Regel hat keine wissenschaftliche Basis. Durst und heller Urin sind gute Signale. Tee, Milch und wasserreiche Lebensmittel zählen alle.',
      },
      'egg-cholesterol': {
        claim: 'Eier sind wegen des Cholesterins schlecht',
        fact: 'Für die meisten Menschen hat Nahrungscholesterin einen moderaten Effekt auf das Blutcholesterin; das gesamte Essmuster zählt mehr. Ein paar Eier am Tag passen in die meisten gesunden Ernährungsweisen.',
      },
      microwave: {
        claim: 'Die Mikrowelle zerstört Nährstoffe',
        fact: 'Kurzes, sanftes Erhitzen bewahrt meist mehr Nährstoffe als langes Kochen. Hitzesensitive Vitamine hängen von Zeit und Temperatur ab — nicht von der Mikrowelle selbst.',
      },
      organic: {
        claim: 'Bio ist immer nährstoffreicher',
        fact: 'Die Forschung zeigt keinen konstanten Nährstoffbonus. Bio kann bestimmte Pflanzenschutzmittel-Rückstände reduzieren — ein echter Pluspunkt — aber es ist kein Vitamin-Upgrade.',
      },
      detox: {
        claim: 'Detox-Kuren setzen den Körper zurück',
        fact: 'Deine Leber und Nieren tun das jeden Tag kostenlos. Kein Tee und kein Saft-Fasten schlägt sie, und die meisten kosten dich nur normale Nahrung.',
      },
      gluten: {
        claim: 'Glutenfrei ist für alle gesünder',
        fact: 'Bei Zöliakie oder Glutenempfindlichkeit ist es notwendig. Für alle anderen bedeutet es oft weniger Vollkorn, höheren Preis und mehr verarbeitete Ersatzprodukte.',
      },
      'fasted-training': {
        claim: 'Training auf nüchternen Magen verbrennt mehr Fett',
        fact: 'In diesem Zustand verbrennst du einen etwas höheren Anteil Fett, aber der Unterschied über den Tag ist klein. Der Gesamtenergie-Bedarf entscheidet; iss, wenn du hungrig bist.',
      },
      'fruit-snacks': {
        claim: 'Obst als Snack ist immer die richtige Wahl',
        fact: 'Obst ist toll — aber es sind trotzdem Kalorien, und der Zucker ist schnell. Bei manchen Menschen hält eine Handvoll Nüsse plus Gemüse zwischen den Mahlzeiten länger satt. Pass den Snack zur Aufgabe an.',
      },
    },
  },

  saved: {
    title: 'Gespeicherte Etiketten',
    sub: 'Deine eigenen Produkte, gespeichert in diesem Browser.',
    export: 'Als JSON exportieren',
    savedOn: 'gespeichert {date}',
    openScanner: 'Im Scanner öffnen',
    deleteBtn: 'Löschen',
    emptyText:
      'Noch nichts gespeichert. Prüfe eine Etikette, gib ihr einen Namen und tippe auf „Später speichern“.',
    emptyCta: 'Prüfe deine erste Etikette →',
  },

  langSwitch: 'Sprache',
};
