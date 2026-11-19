import type { Lang, Translations } from '../lib/i18n';

export const en: Translations = {
  code: 'en',
  label: 'English',
  locale: 'en-US',

  nav: {
    docTitle: 'LabelLens — food labels in plain language',
    logoTag: 'food labels, in plain language',
    scan: 'Scan a label',
    foods: 'Foods',
    myths: 'Myths',
    saved: 'Saved',
    footer:
      'Educational tool, not medical advice. Estimates are based on WHO guidance and the EU nutrient profiling model. Food values are typical averages — always check the actual label.',
  },

  scanner: {
    heroTitle: 'What does that label actually say?',
    heroSub:
      'Start typing a product name to get suggestions — from the built-in list and Open Food Facts — or copy the nutrition facts from any package (per 100 g, or per 100 ml for drinks). Then get a verdict in plain language. No jargon, no shame.',
    namePlaceholder: 'Product name — start typing (e.g. "cola")',
    solid: 'Food / solid',
    liquid: 'Drink / liquid',
    foodType: 'Food type',
    lblEnergy: 'Energy (kcal)',
    lblSugar: 'Sugar (g)',
    lblSalt: 'Salt (g)',
    lblSatFat: 'Saturated fat (g)',
    lblFiber: 'Fiber (g)',
    hint:
      'Most nutrition panels show values per 100 g. For drinks, use the per-100-ml figures and pick “Drink / liquid” — the thresholds adjust. Picking a suggestion fills the numbers automatically (you can still tweak them).',
    btnVerdict: 'Get my verdict',
    btnSave: 'Save for later',
    btnReset: 'Reset form',
    needName: 'Give it a name first, e.g. “Cola”.',
    savedOk: 'Saved — find it in the Saved tab.',
    examplesIntro: 'No package handy? Try a famous one:',
    searching: 'Searching Open Food Facts…',
    noMatches: 'No matches — enter the values manually.',
    offUnreachable: "Can't reach Open Food Facts right now — enter the values manually.",
    sourceLocal: 'Values from the built-in food list — typical averages.',
    sourceOff: 'Values filled from Open Food Facts{brand} — double-check against the label.',
    sourceLink: 'View source ↗',
    tipsTitle: 'Worth trying',
  },

  verdict: {
    per100g: 'per 100 g',
    per100ml: 'per 100 ml',
    unitKcal: 'kcal',
    unitG: 'g',
    lblEnergy: 'Energy',
    lblSugar: 'Sugar',
    lblSalt: 'Salt',
    lblSatFat: 'Sat. fat',
    lblFiber: 'Fiber',
    valEnergy: '{v} {u} {per}',
    valSugar: '{v} {u} {per}{tsp}',
    valSalt: '{v} {u} {per}',
    valFat: '{v} {u} {per}',
    valFiber: '{v} {u} {per}',
    tsp: ' (about {v} tsp)',
    kcalGreen: 'low energy',
    kcalAmber: 'middle of the road on energy',
    kcalRed: 'high energy — a little goes a long way',
    sugarGreen: 'on the low side',
    sugarAmber:
      'middle of the road; the WHO suggests keeping free sugars under ~10% of your daily energy (≈50 g on a 2,000 kcal day)',
    sugarRed: 'high — remember the free-sugar rule of thumb: under ~50 g a day',
    saltGreen: 'low salt',
    saltAmber: 'middle of the road on salt',
    saltRed: 'high — WHO suggests under 5 g of salt for the whole day',
    fatGreen: 'low saturated fat',
    fatAmber: 'middle of the road on saturated fat',
    fatRed: 'high saturated fat',
    fiberGreen: 'good fiber — it keeps you full (aim for 25–30 g a day)',
    fiberAmber: 'some fiber',
    fiberRed: 'low fiber',
    headGreen: 'A solid choice',
    headAmber: 'A fair choice, in moderation',
    headRed: 'A treat, not a staple',
    blurbGreen: 'The numbers look good — you can make this a regular part of your plate.',
    blurbAmber:
      'Nothing to fear, but it’s not a “free” food. Portions matter, and swapping it out once in a while is a healthy habit.',
    blurbRed:
      'High on {issues} {per}. Perfect for special days — just don’t let it sneak into every day.',
    issueSugar: 'sugar ({v} g)',
    issueSalt: 'salt ({v} g)',
    issueFat: 'saturated fat ({v} g)',
    issueEnergy: 'energy ({v} kcal)',
    tipSugar: 'Look for a lower-sugar version — or the swap with more fiber (see the Foods tab).',
    tipSalt: 'Most products have a “reduced salt” version, often just as tasty.',
    tipFat: 'Where you can, trade saturated fat for unsaturated kinds (olive oil, nuts, avocado).',
    tipFiber: 'Add fiber elsewhere in the day: whole grains, legumes, vegetables or fruit.',
  },

  foods: {
    heroTitle: 'Well-known foods, decoded',
    heroSub:
      'Typical values for foods people actually eat. Search, compare the traffic lights, and see a better swap.',
    searchPlaceholder: 'Search foods…',
    allCats: 'All',
    openScanner: 'Open in scanner',
    noMatch: 'Nothing matches — try a different search.',
    cats: {
      sauces: 'Sauces',
      drinks: 'Drinks',
      bread: 'Bread & cereals',
      snacks: 'Snacks',
      dairy: 'Dairy & eggs',
      fats: 'Fats & oils',
      pantry: 'Pantry',
      produce: 'Produce',
      protein: 'Protein',
    },
    items: {
      'ketchup': {
        name: 'Ketchup',
        note: 'The famous sweet-salty dipper.',
        tip: 'A squeeze is fine; a bottle over the chips is where it goes wrong. Tomato paste + a splash of vinegar + spices makes a lower-sugar version at home.',
      },
      'orange-juice': {
        name: 'Orange juice',
        note: 'All the sugar, most of the fiber missing.',
        tip: 'Most days, eat the orange: same vitamins, and the fiber slows the sugar down.',
      },
      'cola': {
        name: 'Cola',
        note: 'Pure sugar water with a fizz.',
        tip: 'Sparkling water + a wedge of lime keeps the ritual and drops the sugar to zero.',
      },
      'white-bread': {
        name: 'White bread',
        note: 'Quick energy, modest fiber.',
        tip: 'Look for 100% whole grain — aim for 6 g+ of fiber per 100 g.',
      },
      'wholegrain-bread': {
        name: 'Whole grain bread',
        note: 'Fiber keeps you fuller, longer.',
        tip: 'Check the ingredient list: “whole grain” should come first, ahead of “wheat flour”.',
      },
      'oat-bran': {
        name: 'Oat bran flakes',
        note: 'A fiber workhorse for breakfast.',
        tip: 'Keep the topping to fruit — that’s where the sugar sneaks in.',
      },
      'potato-chips': {
        name: 'Potato chips',
        note: 'Engineered for “one more”.',
        tip: 'Air-popped popcorn or roasted chickpeas: similar crunch, a fraction of the energy.',
      },
      'milk-chocolate': {
        name: 'Milk chocolate',
        note: 'Mostly sugar, dressed up as dessert.',
        tip: 'If you’re going to indulge, one or two squares of 70% dark goes further.',
      },
      'dark-chocolate': {
        name: 'Dark chocolate 70%',
        note: 'Less sugar — but cocoa butter keeps saturated fat high.',
        tip: 'One or two squares with coffee is a reasonable ritual. The bar in front of the TV is not.',
      },
      'ice-cream': {
        name: 'Ice cream (vanilla)',
        note: 'A beloved classic, sugar + fat in one scoop.',
        tip: 'Shrink the bowl, up the fruit: a smaller scoop plus berries hits the same craving.',
      },
      'protein-bar': {
        name: 'Protein bar (typical)',
        note: '“Protein” can hide a candy label.',
        tip: 'If sugar tops protein on the label, it’s a candy bar with a gym selfie. Nuts + fruit beat most bars.',
      },
      'plain-yogurt': {
        name: 'Plain yogurt (full fat)',
        note: 'Creamy and gentle on the sugar scale.',
        tip: 'If you like it thick, a 2% Greek version roughly halves the saturated fat.',
      },
      'greek-yogurt': {
        name: 'Greek yogurt 2%',
        note: 'A protein champion for snacking.',
        tip: 'Bowl it with fruit instead of spooning a sugary “flavored” tub over the top.',
      },
      'eggs': {
        name: 'Eggs (boiled)',
        note: 'Cheap, complete protein with modest saturated fat.',
        tip: 'For most people, one or two a day fits fine — the whole day’s pattern matters more.',
      },
      'butter': {
        name: 'Butter',
        note: 'A flavor bomb, very energy-dense.',
        tip: 'Keep it for the taste you love, but a teaspoon is a habit and a tablespoon is a feast. Use olive oil for cooking.',
      },
      'olive-oil': {
        name: 'Extra virgin olive oil',
        note: 'The best kind of fat — but 100% fat.',
        tip: 'Use it by the spoon, not the bottle: a drizzle is a habit, pouring is a feast.',
      },
      'canned-soup': {
        name: 'Canned beef soup',
        note: 'Tasty, and quietly very salty.',
        tip: 'Pick a reduced-salt version, or cook from scratch — you decide the salt.',
      },
      'instant-noodles': {
        name: 'Instant noodles',
        note: 'The seasoning packet does a lot of work.',
        tip: 'Use half the seasoning + a handful of vegetables. Comfort stays, the salt crashes.',
      },
      'honey': {
        name: 'Honey',
        note: 'Still sugar, with a lovely story.',
        tip: 'Use less sweetener overall, or fruit for sweetness — your palate adapts in two or three weeks.',
      },
      'peanut-butter': {
        name: 'Peanut butter',
        note: 'Protein + fiber, but very dense by the spoon.',
        tip: 'The natural kind (peanuts + salt only) is much sweeter on the numbers — use it by the spoon, with fruit or veg.',
      },
      'hummus': {
        name: 'Hummus',
        note: 'A good dip base, especially with vegetables.',
        tip: 'If the serving feels heavy, thin it with water — not oil.',
      },
      'apple': {
        name: 'Apple',
        note: 'Fruit sugar, slowed down by fiber.',
        tip: 'A whole apple beats a glass of apple juice every time.',
      },
      'banana': {
        name: 'Banana',
        note: 'Fast energy in a peel.',
        tip: 'Great fuel around workouts — the carbs are a feature, not a bug.',
      },
      'tomato': {
        name: 'Tomato',
        note: 'A pantry hero: salads, sauces, soups.',
        tip: 'A spoon of olive oil helps the tomato’s flavors absorb.',
      },
      'avocado': {
        name: 'Avocado',
        note: 'High in fat, mostly the healthy unsaturated kind.',
        tip: 'Half an avocado a day is a sensible target.',
      },
      'broccoli': {
        name: 'Broccoli',
        note: 'Almost all upside.',
        tip: 'Steam 4–5 minutes instead of boiling — keeps the color, texture and most vitamins.',
      },
      'chicken': {
        name: 'Chicken breast (grilled)',
        note: 'Lean protein, almost no sugar.',
        tip: 'Grill or bake with herbs — flavor that adds no sugar or salt.',
      },
      'tuna': {
        name: 'Tuna (canned in water)',
        note: 'Shelf-stable protein with little to worry about.',
        tip: 'Pick “in water” over “in oil” to cut the energy; the protein stays the same.',
      },
      'lentils': {
        name: 'Lentils (cooked)',
        note: 'Cheap, shelf-stable protein + fiber.',
        tip: 'Cook a pot once, eat for two meals.',
      },
      'black-beans': {
        name: 'Black beans (cooked)',
        note: 'The cheapest grams of protein + fiber you can buy.',
        tip: 'Beans, lentils and chickpeas power soups, burritos, and half the world’s best casseroles.',
      },
    },
  },

  myths: {
    heroTitle: 'Myths vs facts',
    heroSub:
      'Twelve claims you’ve probably heard — checked against what the evidence actually says. “Half-true” is a real category.',
    tagMyth: 'Myth',
    tagHalf: 'Half-true',
    items: {
      carbs: {
        claim: 'Carbs make you gain weight',
        fact: 'Energy balance decides. Whole grains, legumes and vegetables are carbs — and they’re on the good side. It’s mostly refined, “white” carbs that overfill the stomach; that’s the real issue.',
      },
      juice: {
        claim: 'Fruit juice is as healthy as fruit',
        fact: 'Juice keeps the sugar and loses the fiber. A glass is absorbed fast; an apple takes ten minutes to chew. Most days, whole fruit is the better choice.',
      },
      fats: {
        claim: 'All fats make you fat',
        fact: 'Fats are energy-dense, so they’re easy to overeat — but the type matters. Olive oil, avocado and nuts are mostly unsaturated; butter, palm oil and fatty processed snacks are mostly saturated. Swap the source, keep the flavor.',
      },
      'diet-drinks': {
        claim: 'Diet drinks are a healthy swap',
        fact: 'Fewer calories than soda — that’s the win. But they keep the sweet-taste habit, and people often replace them with other extras. Water is the default; diet drinks are the occasional.',
      },
      water: {
        claim: 'You must drink 8 glasses of water a day',
        fact: 'The 8-glass rule has no science behind it. Thirst, and pale-yellow urine, are good signals. Tea, milk and water-rich foods all count.',
      },
      'egg-cholesterol': {
        claim: 'Eggs are bad because of their cholesterol',
        fact: 'For most people, dietary cholesterol has a modest effect on blood cholesterol; the whole dietary pattern matters more. A few eggs a day fits in most healthy diets.',
      },
      microwave: {
        claim: 'Microwaving destroys nutrition',
        fact: 'Short, gentle heating usually preserves more nutrients than long boiling. Heat-sensitive vitamins are affected by time and temperature — not by the microwave itself.',
      },
      organic: {
        claim: 'Organic is always more nutritious',
        fact: 'Research doesn’t show a consistent nutrition boost. Organic can reduce certain pesticide residues — a real plus — but it’s not a vitamin upgrade.',
      },
      detox: {
        claim: 'Detox cleanses reset your body',
        fact: 'Your liver and kidneys do this for free, every day. No tea or juice fast outperforms them, and most of them just cost you normal food.',
      },
      gluten: {
        claim: 'Gluten-free is healthier for everyone',
        fact: 'It’s necessary for celiac disease or gluten sensitivity. For everyone else it often means fewer whole grains, higher cost, and more processed substitutes.',
      },
      'fasted-training': {
        claim: 'You burn more fat training on an empty stomach',
        fact: 'You burn a slightly higher fraction of fat in that state, but the difference across the day is small. Total energy balance decides; eat if you’re hungry.',
      },
      'fruit-snacks': {
        claim: 'Snacking on fruit is always the right choice',
        fact: 'Fruit is great — but it’s still calories, and the sugar is fast. For some people, a handful of nuts plus vegetables keeps them fuller between meals. Match the snack to the job.',
      },
    },
  },

  saved: {
    title: 'Saved labels',
    sub: 'Your own products, kept in this browser.',
    export: 'Export JSON',
    savedOn: 'saved {date}',
    openScanner: 'Open in scanner',
    deleteBtn: 'Delete',
    emptyText: 'Nothing saved yet. Scan a label, give it a name, and tap “Save for later”.',
    emptyCta: 'Scan your first label →',
  },

  langSwitch: 'Language',
};
