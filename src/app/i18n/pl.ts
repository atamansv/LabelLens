import type { Lang, Translations } from '../lib/i18n';

export const pl: Translations = {
  code: 'pl',
  label: 'Polski',
  locale: 'pl-PL',

  nav: {
    docTitle: 'LabelLens — etykiety żywności prostym językiem',
    logoTag: 'etykiety, prostym językiem',
    scan: 'Sprawdź etykietę',
    foods: 'Produkty',
    myths: 'Mity',
    saved: 'Zapisane',
    footer:
      'Narzędzie edukacyjne, nie porada medyczna. Szacunki opierają się na wytycznych WHO i modelu profilowania składników odżywczych UE. Wartości to typowe średnie — zawsze sprawdzaj rzeczywistą etykietę.',
  },

  scanner: {
    heroTitle: 'Co tak naprawdę mówi ta etykieta?',
    heroSub:
      'Zacznij wpisywać nazwę produktu, aby otrzymać podpowiedzi — z wbudowanej listy i z Open Food Facts — albo przepisując dane odżywcze z dowolnego opakowania (na 100 g, lub na 100 ml w przypadku napojów). Potem otrzymasz werdykt prostym językiem. Bez żargonu, bez wstydu.',
    namePlaceholder: 'Nazwa produktu — zacznij pisać (np. „cola”)',
    solid: 'Jedzenie / stały',
    liquid: 'Napoje / płynny',
    foodType: 'Typ produktu',
    lblEnergy: 'Energia (kcal)',
    lblSugar: 'Cukier (g)',
    lblSalt: 'Sól (g)',
    lblSatFat: 'Tłuszcze nasycone (g)',
    lblFiber: 'Błonnik (g)',
    hint: 'Większość etykiet pokazuje wartości na 100 g. W przypadku napojów użyj wartości na 100 ml i wybierz „Napoje / płynny” — progi się dostosują. Wybranie podpowiedzi automatycznie wypełnia pola (możesz je jeszcze skorygować).',
    btnVerdict: 'Chcę werdykt',
    btnSave: 'Zapisz na później',
    btnReset: 'Wyczyść formularz',
    needName: 'Najpierw nadaj nazwę, np. „Cola”.',
    savedOk: 'Zapisano — znajdziesz to w zakładce „Zapisane”.',
    examplesIntro: 'Nie masz opakowania pod ręką? Spróbuj znanego produktu:',
    searching: 'Szukam w Open Food Facts…',
    noMatches: 'Brak wyników — wpisz wartości ręcznie.',
    offUnreachable: 'Open Food Facts jest teraz niedostępny — wpisz wartości ręcznie.',
    sourceLocal: 'Wartości z wbudowanej listy — typowe średnie.',
    sourceOff: 'Wartości pobrane z Open Food Facts{brand} — sprawdź z etykietą.',
    sourceLink: 'Zobacz źródło ↗',
    tipsTitle: 'Warto spróbować',
  },

  verdict: {
    per100g: 'na 100 g',
    per100ml: 'na 100 ml',
    unitKcal: 'kcal',
    unitG: 'g',
    lblEnergy: 'Energia',
    lblSugar: 'Cukier',
    lblSalt: 'Sól',
    lblSatFat: 'Tł. nasycone',
    lblFiber: 'Błonnik',
    valEnergy: '{v} {u} {per}',
    valSugar: '{v} {u} {per}{tsp}',
    valSalt: '{v} {u} {per}',
    valFat: '{v} {u} {per}',
    valFiber: '{v} {u} {per}',
    tsp: ' (ok. {v} łyżeczek)',
    kcalGreen: 'niewiele energii',
    kcalAmber: 'średni poziom energii',
    kcalRed: 'dużo energii — odrobina robi dużą różnicę',
    sugarGreen: 'na niższym poziomie',
    sugarAmber:
      'średni poziom; WHO sugeruje utrzymywanie cukrów wolnych poniżej ~10% dziennej energii (≈50 g przy 2000 kcal)',
    sugarRed: 'wysoki — pamiętaj o zasadzie: cukry wolne poniżej ~50 g dziennie',
    saltGreen: 'niewiele soli',
    saltAmber: 'średni poziom soli',
    saltRed: 'wysoki — WHO sugeruje mniej niż 5 g soli na cały dzień',
    fatGreen: 'niewiele tłuszczów nasyconych',
    fatAmber: 'średni poziom tłuszczów nasyconych',
    fatRed: 'dużo tłuszczów nasyconych',
    fiberGreen: 'dobry błonnik — on długo utrzymuje sytość (celuj w 25–30 g dziennie)',
    fiberAmber: 'trochę błonnika',
    fiberRed: 'niewiele błonnika',
    headGreen: 'Solidny wybór',
    headAmber: 'Dobry wybór, z umiarem',
    headRed: 'Przyjemność, nie podstawa diety',
    blurbGreen: 'Wartości wyglądają dobrze — ten produkt może regularnie lądować na talerzu.',
    blurbAmber:
      'Nic strasznego, ale to nie jest „darmowe” jedzenie. Porcje mają znaczenie, a wymiana go na coś innego od czasu do czasu to zdrowy nawyk.',
    blurbRed:
      'Wysoka zawartość {issues} {per}. Idealne na specjalne okazje — tylko niech nie wkrada się na każdy dzień.',
    issueSugar: 'cukier ({v} g)',
    issueSalt: 'sól ({v} g)',
    issueFat: 'tłuszcze nasycone ({v} g)',
    issueEnergy: 'energia ({v} kcal)',
    tipSugar:
      'Szukaj wersji z mniejszą ilością cukru — albo zamień na produkt z więcej błonnika (zobacz zakładkę „Produkty”).',
    tipSalt: 'Wiele produktów ma wersję „z obniżoną solą”, często równie smaczną.',
    tipFat: 'Gdzie się da, zamień tłuszcze nasycone na nienasycone (oliwa, orzechy, awokado).',
    tipFiber:
      'Dodaj błonnik w innym momencie dnia: produkty pełnoziarniste, rośliny strączkowe, warzywa lub owoce.',
  },

  foods: {
    heroTitle: 'Znane produkty, odkodowane',
    heroSub:
      'Typowe wartości produktów, które ludzie naprawdę jedzą. Szukaj, porównuj światła i zobacz lepszą zamianę.',
    searchPlaceholder: 'Szukaj produktów…',
    allCats: 'Wszystkie',
    openScanner: 'Otwórz w skanerze',
    noMatch: 'Nic nie pasuje — spróbuj innego wyszukiwania.',
    cats: {
      sauces: 'Sosy',
      drinks: 'Napoje',
      bread: 'Chleb i kasze',
      snacks: 'Przekąski',
      dairy: 'Nabiał i jaja',
      fats: 'Tłuszcze i oleje',
      pantry: 'Spiżarnia',
      produce: 'Owoce i warzywa',
      protein: 'Białko',
    },
    items: {
      ketchup: {
        name: 'Ketchup',
        note: 'Słynny sos słodko-słony.',
        tip: 'Jeden wyciśnięty — okej; butelka na chipsy — już nie. W domu: koncentrat pomidorowy + łyżka octu + przyprawy = mniej cukru.',
      },
      'orange-juice': {
        name: 'Sok pomarańczowy',
        note: 'Cały cukier, prawie bez błonnika.',
        tip: 'W większość dni zjedz pomarańczę: te same witaminy, a błonnik spowalnia cukier.',
      },
      cola: {
        name: 'Cola',
        note: 'Słodzona woda z gazem.',
        tip: 'Woda gazowana + plaster cytryny zachowuje rytuał i obniża cukier do zera.',
      },
      'white-bread': {
        name: 'Chleb biały',
        note: 'Szybka energia, umiarkowana ilość błonnika.',
        tip: 'Szukaj 100% pełnoziarnistego — celuj w 6 g+ błonnika na 100 g.',
      },
      'wholegrain-bread': {
        name: 'Chleb pełnoziarnisty',
        note: 'Błonnik dłużej utrzymuje sytość.',
        tip: 'Sprawdź skład: „pełnoziarnisty” ma być pierwszy, przed „mąka pszenna”.',
      },
      'oat-bran': {
        name: 'Wysoka owsiana',
        note: 'Mistrz błonnika na śniadanie.',
        tip: 'Dawaj do owoców — tam cukier się skrada.',
      },
      'potato-chips': {
        name: 'Chipsy',
        note: 'Stworzone, żeby „jeszcze jednego”.',
        tip: 'Popcorn z powietrza albo pieczona ciecierzyca: ten sam chrup, ułamek energii.',
      },
      'milk-chocolate': {
        name: 'Czekolada mleczna',
        note: 'W dużej mierze cukier, przebrany za deser.',
        tip: 'Jeśli chcesz się rozpieszczać — jeden-dwa kawałki 70% ciemnej dają więcej.',
      },
      'dark-chocolate': {
        name: 'Ciemna czekolada 70%',
        note: 'Mniej cukru — ale masło kakaowe trzyma wysoki tłuszcz nasycony.',
        tip: 'Jeden-dwa kawałki z kawą to rozsądny rytuał. Tabliczka przed TV — nie.',
      },
      'ice-cream': {
        name: 'Lody (waniliowe)',
        note: 'Ulubiony klasyk: cukier + tłuszcz w jednej kuli.',
        tip: 'Zmniejsz miseczkę, zwiększ owoce: mniejsza kula z jagodami zaspokaja ten sam apetyt.',
      },
      'protein-bar': {
        name: 'Batony proteinowe (typowy)',
        note: '„Proteina” może ukrywać etykietę cukierka.',
        tip: 'Jeśli cukier przewyższa białko na etykiecie, to cukierek w sportowej koszulce. Orzechy + owoce biją większość batonów.',
      },
      'plain-yogurt': {
        name: 'Jogurt naturalny (tłusty)',
        note: 'Kremowy i umiarkowany na skali cukru.',
        tip: 'Jeśli lubisz gęsty — grecki 2% ma mniej więcej o połowę mniej nasyconego tłuszczu.',
      },
      'greek-yogurt': {
        name: 'Jogurt grecki 2%',
        note: 'Mistrz białka na przekąskę.',
        tip: 'Podaj z owocami, zamiast lewać na niego słodką „aromatyzowaną” wersję.',
      },
      eggs: {
        name: 'Jajka (gotowane)',
        note: 'Tanie, pełnowartościowe białko z umiarkowanym tłuszczem nasyconym.',
        tip: 'Dla większości ludzi jedno-dwa dziennie jest OK — ważniejszy jest cały dzień.',
      },
      butter: {
        name: 'Masło',
        note: 'Bomba smaku, bardzo energetyczne.',
        tip: 'Zostaw dla smaku, ale łyżeczka to nawyk, a łyżka stołowa to uczta. Do gotowania — oliwa.',
      },
      'olive-oil': {
        name: 'Oliwa extra virgin',
        note: 'Najlepszy rodzaj tłuszczu — ale 100% tłuszczu.',
        tip: 'Używaj łyżką, nie butelką: odrobina to nawyk, wylewanie to uczta.',
      },
      'canned-soup': {
        name: 'Zupa wołowa z puszki',
        note: 'Pyszna, i cicho bardzo słona.',
        tip: 'Wybierz wersję z mniejszą ilością soli albo gotuj od zera — sól kontrolujesz ty.',
      },
      'instant-noodles': {
        name: 'Makaron instant',
        note: 'Woreczek przypraw robi całą robotę.',
        tip: 'Połowa przyprawy + garść warzyw. Wygoda zostaje, sól spada.',
      },
      honey: {
        name: 'Miód',
        note: 'To też cukier, tylko z piękną historią.',
        tip: 'Mniej słodzików w ogóle, albo owoce na słodycz — podniebienie przystosuje się w 2–3 tygodnie.',
      },
      'peanut-butter': {
        name: 'Masło orzechowe',
        note: 'Białko + błonnik, ale bardzo gęste łyżka po łyżce.',
        tip: 'Naturalne (tylko orzeszki + sól) ma znacznie lepsze liczby — jedz łyżką, z owocami lub warzywami.',
      },
      hummus: {
        name: 'Hummus',
        note: 'Dobra baza do maczania, zwłaszcza z warzywami.',
        tip: 'Jeśli porcja wydaje się ciężka — rozcieńcz wodą, nie oliwą.',
      },
      apple: {
        name: 'Jabłko',
        note: 'Cukier z owocu, spowolniony przez błonnik.',
        tip: 'Całe jabłko bije szklankę soku jabłkowego za każdym razem.',
      },
      banana: {
        name: 'Banana',
        note: 'Szybka energia w skórce.',
        tip: 'Świetne paliwo do treningu — węgle to tu cecha, nie bug.',
      },
      tomato: {
        name: 'Pomidor',
        note: 'Bohater spiżarni: sałatki, sosy, zupy.',
        tip: 'Łyżka oliwy pomaga wchłonąć smaki pomidora.',
      },
      avocado: {
        name: 'Awokado',
        note: 'Tłuste, ale głównie zdrowe nienasycone.',
        tip: 'Pół awokado dziennie to rozsądny cel.',
      },
      broccoli: {
        name: 'Brokuł',
        note: 'Prawie same zalety.',
        tip: 'Gotuj na parze 4–5 minut zamiast wrzątku — zachowuje kolor, teksturę i większość witamin.',
      },
      chicken: {
        name: 'Filet z kurczaka (grill)',
        note: 'Chude białko, prawie zero cukru.',
        tip: 'Grilluj lub piecz z ziołami — smak bez cukru i soli.',
      },
      tuna: {
        name: 'Tuńczyk (w wodzie)',
        note: 'Białko, które nie psuje się, bez powodów do obaw.',
        tip: 'Wybierz „w wodzie” zamiast „w oleju”, żeby obciąć energię; białko zostaje.',
      },
      lentils: {
        name: 'Soczewica (gotowana)',
        note: 'Tanie, trwałe białko + błonnik.',
        tip: 'Zgotuj garnek raz, jedz na dwa posiłki.',
      },
      'black-beans': {
        name: 'Czarna fasola (gotowana)',
        note: 'Najtaniejsze gramy białka + błonnika, jakie można kupić.',
        tip: 'Fasola, soczewica i ciecierzyca napędzają zupy, burrito i połowę najlepszych dań świata.',
      },
    },
  },

  myths: {
    heroTitle: 'Mity kontra fakty',
    heroSub:
      'Dwanaście stwierdzeń, które pewnie słyszałeś — zweryfikowanych z tym, co faktycznie mówi dowodność. „Połowy prawdy” to prawdziwa kategoria.',
    tagMyth: 'Mit',
    tagHalf: 'Półprawda',
    items: {
      carbs: {
        claim: 'Węglowodany powodują przyrost wagi',
        fact: 'Decyduje bilans energetyczny. Produkty pełnoziarniste, rośliny strączkowe i warzywa to węgle — i są po dobrej stronie. To głównie przetworzone, „białe” węgle nadmiernie wypełniają żołądek; to jest prawdziwy problem.',
      },
      juice: {
        claim: 'Sok owocowy jest tak zdrowy jak owoce',
        fact: 'Sok zachowuje cukier i traci błonnik. Szklanka wchłania się szybko; jabłko potrzebuje dziesięciu minut na przeżuwanie. W większość dni cały owoc to lepszy wybór.',
      },
      fats: {
        claim: 'Wszystkie tłuszcze powodują otyłość',
        fact: 'Tłuszcze są energetyczne, więc łatwo je jeść w nadmiarze — ale rodzaj ma znaczenie. Oliwa, awokado i orzechy to głównie nienasycone; masło, palmowy olej i tłuste przekąski to głównie nasycone. Zamień źródło, zachowaj smak.',
      },
      'diet-drinks': {
        claim: 'Napoje dietetyczne to zdrowa zamiana',
        fact: 'Mniej kalorii niż cola — to jest wygraną. Ale utrzymują nawyk słodkiego smaku, a ludzie często zastępują je innymi nadwyżkami. Woda to domyślność; napoje dietetyczne to okazja.',
      },
      water: {
        claim: 'Trzeba wypijać 8 szklanek wody dziennie',
        fact: 'Zasada 8 szklanek nie ma naukowego uzasadnienia. Pragnienie i jasnożółty mocz to dobre sygnały. Herbata, mleko i produkty bogate w wodę też się liczą.',
      },
      'egg-cholesterol': {
        claim: 'Jajka są złe ze względu na cholesterol',
        fact: 'U większości ludzi cholesterol z diety umiarkowanie wpływa na cholesterol we krwi; ważniejszy jest cały wzorzec diety. Kilka jajek dziennie mieści się w większości zdrowych diet.',
      },
      microwave: {
        claim: 'Mikrofala niszczy składniki odżywcze',
        fact: 'Krótkie, delikatne podgrzewanie zwykle zachowuje więcej składników odżywczych niż długie gotowanie. Wrażliwe na ciepło witaminy zależą od czasu i temperatury — nie od samej mikrofalówki.',
      },
      organic: {
        claim: 'Eko jest zawsze bardziej odżywcze',
        fact: 'Badania nie pokazują spójnego wzrostu wartości odżywczej. Eko może zmniejszać pewne resztki pestycydów — to realny plus — ale to nie jest upgrade witamin.',
      },
      detox: {
        claim: 'Kuracje detoks resetują organizm',
        fact: 'Twoja wątroba i nerki robią to za darmo, każdego dnia. Żadna herbata ani post sokowy ich nie przewyższa, a większość po prostu pozbawia cię normalnego jedzenia.',
      },
      gluten: {
        claim: 'Bezglutenowe jest zdrowsze dla wszystkich',
        fact: 'Jest konieczne przy celiakii lub nietolerancji glutenu. Dla wszystkich innych często oznacza mniej pełnoziarnistych, wyższy koszt i więcej przetworzonych zamienników.',
      },
      'fasted-training': {
        claim: 'Trening na czczo spala więcej tłuszczu',
        fact: 'W tym stanie spalasz nieco większą frakcję tłuszczu, ale różnica w ciągu dnia jest mała. Decyduje całkowity bilans energetyczny; jedz, jeśli jesteś głodny.',
      },
      'fruit-snacks': {
        claim: 'Przekąski z owoców to zawsze dobry wybór',
        fact: 'Owoce są świetne — ale to nadal kalorie, i cukier jest szybki. U niektórych osób garść orzechów plus warzywa lepiej utrzymują sytość między posiłkami. Dopasuj przekąskę do zadania.',
      },
    },
  },

  saved: {
    title: 'Zapisane etykiety',
    sub: 'Twoje własne produkty, zapisane w tej przeglądarce.',
    export: 'Eksportuj JSON',
    savedOn: 'zapisano {date}',
    openScanner: 'Otwórz w skanerze',
    deleteBtn: 'Usuń',
    emptyText:
      'Jeszcze nic nie zapisano. Sprawdź etykietę, nadaj jej nazwę i naciśnij „Zapisz na później”.',
    emptyCta: 'Sprawdź pierwszą etykietę →',
  },

  langSwitch: 'Język',
};
