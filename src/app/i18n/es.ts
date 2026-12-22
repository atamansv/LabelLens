import type { Lang, Translations } from '../lib/i18n';

export const es: Translations = {
  code: 'es',
  label: 'Español',
  locale: 'es-ES',

  nav: {
    docTitle: 'LabelLens — etiquetas alimentarias en lenguaje claro',
    logoTag: 'etiquetas, en lenguaje claro',
    scan: 'Analizar una etiqueta',
    foods: 'Alimentos',
    myths: 'Mitos',
    saved: 'Guardados',
    footer:
      'Herramienta educativa, no consejo médico. Las estimaciones se basan en las directrices de la OMS y en el modelo de perfilado de nutrientes de la UE. Los valores son medias típicas: revisa siempre la etiqueta real.',
  },

  scanner: {
    heroTitle: '¿Qué dice realmente esa etiqueta?',
    heroSub:
      'Empieza a escribir el nombre de un producto para obtener sugerencias — de la lista integrada y de Open Food Facts — o copia los datos nutricionales de cualquier envase (por 100 g, o por 100 ml para bebidas). Después obtén un veredicto en lenguaje claro. Sin tecnicismos, sin vergüenza.',
    namePlaceholder: 'Nombre del producto — empieza a escribir (p. ej. «cola»)',
    solid: 'Alimento / sólido',
    liquid: 'Bebida / líquido',
    foodType: 'Tipo de alimento',
    lblEnergy: 'Energía (kcal)',
    lblSugar: 'Azúcar (g)',
    lblSalt: 'Sal (g)',
    lblSatFat: 'Grasa saturada (g)',
    lblFiber: 'Fibra (g)',
    hint: 'La mayoría de los paneles nutricionales muestran valores por 100 g. Para bebidas, usa las cifras por 100 ml y elige «Bebida / líquido»: los umbrales se ajustan. Al elegir una sugerencia se rellenan los números automáticamente (puedes seguir ajustándolos).',
    btnVerdict: 'Quiero mi veredicto',
    btnSave: 'Guardar para después',
    btnReset: 'Limpiar el formulario',
    needName: 'Primero dale un nombre, p. ej. «Cola».',
    savedOk: 'Guardado — encuéntralo en la pestaña «Guardados».',
    examplesIntro: '¿No tienes el envase a mano? Prueba uno famoso:',
    searching: 'Buscando en Open Food Facts…',
    noMatches: 'Sin coincidencias — introduce los valores manualmente.',
    offUnreachable:
      'No podemos contactar Open Food Facts ahora — introduce los valores manualmente.',
    sourceLocal: 'Valores de la lista integrada: medias típicas.',
    sourceOff: 'Valores tomados de Open Food Facts{brand}: compruébalo con la etiqueta.',
    sourceLink: 'Ver fuente ↗',
    tipsTitle: 'Conviene probar',
  },

  verdict: {
    per100g: 'por 100 g',
    per100ml: 'por 100 ml',
    unitKcal: 'kcal',
    unitG: 'g',
    lblEnergy: 'Energía',
    lblSugar: 'Azúcar',
    lblSalt: 'Sal',
    lblSatFat: 'Grasa sat.',
    lblFiber: 'Fibra',
    valEnergy: '{v} {u} {per}',
    valSugar: '{v} {u} {per}{tsp}',
    valSalt: '{v} {u} {per}',
    valFat: '{v} {u} {per}',
    valFiber: '{v} {u} {per}',
    tsp: ' (unas {v} cucharaditas)',
    kcalGreen: 'poca energía',
    kcalAmber: 'un nivel medio de energía',
    kcalRed: 'mucha energía: un poco rinde mucho',
    sugarGreen: 'por el lado bajo',
    sugarAmber:
      'nivel medio; la OMS sugiere mantener los azúcares libres por debajo de ~10% de la energía diaria (≈50 g en un día de 2000 kcal)',
    sugarRed: 'alto: recuerda la regla de los azúcares libres: menos de ~50 g al día',
    saltGreen: 'poca sal',
    saltAmber: 'nivel medio de sal',
    saltRed: 'alta: la OMS sugiere menos de 5 g de sal para todo el día',
    fatGreen: 'poca grasa saturada',
    fatAmber: 'nivel medio de grasa saturada',
    fatRed: 'mucha grasa saturada',
    fiberGreen: 'buena fibra: te mantiene saciada (apunta a 25–30 g al día)',
    fiberAmber: 'algo de fibra',
    fiberRed: 'poca fibra',
    headGreen: 'Una elección sólida',
    headAmber: 'Una elección aceptable, con moderación',
    headRed: 'Un capricho, no un básico',
    blurbGreen: 'Los números se ven bien: puede formar parte habitual de tu plato.',
    blurbAmber:
      'No hay qué temer, pero no es un alimento «gratis». Las porciones importan, y sustituirlo de vez en cuando es un hábito saludable.',
    blurbRed:
      'Alto en {issues} {per}. Perfecto para días especiales: solo no dejes que se cuela en cada día.',
    issueSugar: 'azúcar ({v} g)',
    issueSalt: 'sal ({v} g)',
    issueFat: 'grasa saturada ({v} g)',
    issueEnergy: 'energía ({v} kcal)',
    tipSugar:
      'Busca una versión con menos azúcar — o sustituye por una con más fibra (ver pestaña «Alimentos»).',
    tipSalt:
      'La mayoría de los productos tienen una versión «con sal reducida», a menudo igual de sabrosa.',
    tipFat:
      'Donde puedas, cambia la grasa saturada por insaturada (aceite de oliva, frutos secos, aguacate).',
    tipFiber:
      'Añade fibra en otras partes del día: cereales integrales, legumbres, verduras o fruta.',
  },

  foods: {
    heroTitle: 'Alimentos conocidos, descifrados',
    heroSub:
      'Valores típicos de alimentos que la gente realmente come. Busca, compara los semáforos y mira un cambio mejor.',
    searchPlaceholder: 'Buscar alimentos…',
    allCats: 'Todos',
    openScanner: 'Abrir en el analizador',
    noMatch: 'Nada coincide — prueba otra búsqueda.',
    cats: {
      sauces: 'Salsas',
      drinks: 'Bebidas',
      bread: 'Pan y cereales',
      snacks: 'Snacks',
      dairy: 'Lácteos y huevos',
      fats: 'Grasas y aceites',
      pantry: 'Despensa',
      produce: 'Frutas y verduras',
      protein: 'Proteínas',
    },
    items: {
      ketchup: {
        name: 'Ketchup',
        note: 'El famoso aderezo dulce-salado.',
        tip: 'Una presión va bien; una botella sobre las patatas es donde se complica. En casa: pasta de tomate + un chorrito de vinagre + especias = menos azúcar.',
      },
      'orange-juice': {
        name: 'Zumo de naranja',
        note: 'Todo el azúcar, casi toda la fibra perdida.',
        tip: 'La mayoría de los días, come la naranja: mismas vitaminas, y la fibra frena el azúcar.',
      },
      cola: {
        name: 'Cola',
        note: 'Agua dulce con gas, y poco más.',
        tip: 'Agua con gas + una lámina de lima: el ritual se mantiene y el azúcar cae a cero.',
      },
      'white-bread': {
        name: 'Pan blanco',
        note: 'Energía rápida, fibra modesta.',
        tip: 'Busca 100% integral: apunta a 6 g+ de fibra por 100 g.',
      },
      'wholegrain-bread': {
        name: 'Pan integral',
        note: 'La fibra te mantiene más lleno, durante más tiempo.',
        tip: 'Revisa el etiquetado: «integral» debe ir primero, antes de «harina de trigo».',
      },
      'oat-bran': {
        name: 'Copos de salvado de avena',
        note: 'Un caballo de batalla de fibra para el desayuno.',
        tip: 'Resérvalos para acompañar fruta: ahí es donde entra el azúcar.',
      },
      'potato-chips': {
        name: 'Patatas fritas (chips)',
        note: 'Diseñadas para «una más».',
        tip: 'Palomitas hechas al aire o garbanzos asados: el mismo crujido, una fracción de la energía.',
      },
      'milk-chocolate': {
        name: 'Chocolate con leche',
        note: 'Casi todo azúcar, disfrazado de postre.',
        tip: 'Si vas a tentarte, uno o dos cuadraditos de un 70% negro rinden más.',
      },
      'dark-chocolate': {
        name: 'Chocolate negro 70%',
        note: 'Menos azúcar — pero la manteca de cacao mantiene alto el graso saturado.',
        tip: 'Un par de cuadraditos con el café es un ritual razonable. La tableta delante del tele, no.',
      },
      'ice-cream': {
        name: 'Helado (vaina)',
        note: 'Un clásico querido: azúcar + grasa en una bola.',
        tip: 'Encoge el cuenco, sube la fruta: una bola más pequeña con bayas da el mismo antojo.',
      },
      'protein-bar': {
        name: 'Barra proteica (típica)',
        note: '«Proteína» puede esconder una etiqueta de caramelo.',
        tip: 'Si el azúcar supera a la proteína en la etiqueta, es un caramelo con pose deportiva. Nueces + fruta ganan a la mayoría de las barras.',
      },
      'plain-yogurt': {
        name: 'Yogur natural (entero)',
        note: 'Cremoso y contenido en la escala del azúcar.',
        tip: 'Si te gusta espeso, una versión griega al 2% reduce casi a la mitad la grasa saturada.',
      },
      'greek-yogurt': {
        name: 'Yogur griego 2%',
        note: 'Campeón de proteína para el tentempié.',
        tip: 'Sírvelo con fruta en vez de echar encima un bote «saborizado» azucarado.',
      },
      eggs: {
        name: 'Huevos (escalfados)',
        note: 'Proteína barata y completa, con grasa saturada modesta.',
        tip: 'Para la mayoría, uno o dos al día va bien: importa más el patrón del día entero.',
      },
      butter: {
        name: 'Mantequilla',
        note: 'Un bombo de sabor, muy densa en energía.',
        tip: 'Quédatela para el sabor que te gusta, pero una cucharadita es hábito y una sopera es un festín. Para cocinar, usa aceite de oliva.',
      },
      'olive-oil': {
        name: 'Aceite de oliva virgen extra',
        note: 'El mejor tipo de grasa — pero un 100% grasa.',
        tip: 'Úsalo a cucharadas, no a botellines: un chorro es hábito, echarlo es festín.',
      },
      'canned-soup': {
        name: 'Sopa de carne enlatada',
        note: 'Sabrosa, y silenciosamente muy salada.',
        tip: 'Elige una versión con sal reducida, o cocina desde cero: tú decides la sal.',
      },
      'instant-noodles': {
        name: 'Fideos instantáneos',
        note: 'El sobre de especias hace mucho trabajo.',
        tip: 'Usa la mitad del condimento + un puñado de verduras. El confort se queda, la sal cae.',
      },
      honey: {
        name: 'Miel',
        note: 'Azúcar al fin y al cabo, con una historia bonita.',
        tip: 'Endulza menos en general, o usa fruta para el dulce: tu paladar se adapta en dos o tres semanas.',
      },
      'peanut-butter': {
        name: 'Crema de cacahuete',
        note: 'Proteína + fibra, pero muy densa a cucharadas.',
        tip: 'La natural (solo cacahuete + sal) es muy superior en números: úsala a cucharadas, con fruta o verdura.',
      },
      hummus: {
        name: 'Hummus',
        note: 'Buena base para remojarse, sobre todo con verduras.',
        tip: 'Si la ración pesa, dilúyela con agua, no con aceite.',
      },
      apple: {
        name: 'Manzana',
        note: 'Azúcar de fruta, frenado por la fibra.',
        tip: 'Una manzana entera gana a un vaso de zumo de manzana siempre.',
      },
      banana: {
        name: 'Plátano',
        note: 'Energía rápida con cáscara.',
        tip: 'Gran combustible alrededor del entreno: los hidratos aquí son una ventaja, no un fallo.',
      },
      tomato: {
        name: 'Tomate',
        note: 'Un héroe de despensa: ensaladas, salsas, sopas.',
        tip: 'Una cucharada de aceite de oliva ayuda a absorber los sabores del tomate.',
      },
      avocado: {
        name: 'Aguacate',
        note: 'Grasoso, sobre todo del tipo insaturado saludable.',
        tip: 'Medio aguacate al día es un objetivo sensato.',
      },
      broccoli: {
        name: 'Brócoli',
        note: 'Casi todo a favor.',
        tip: 'Al vapor 4–5 minutos en vez de hervir: se conserva el color, la textura y la mayoría de vitaminas.',
      },
      chicken: {
        name: 'Pechuga de pollo (a la plancha)',
        note: 'Proteína magra, casi sin azúcar.',
        tip: 'Plancha u horno con hierbas: sabor sin añadir azúcar ni sal.',
      },
      tuna: {
        name: 'Atún (en agua)',
        note: 'Proteína que no caduca, con poco que temer.',
        tip: 'Elige «en agua» frente a «en aceite» para cortar la energía; la proteína se queda igual.',
      },
      lentils: {
        name: 'Lentejas (cocidas)',
        note: 'Proteína + fibra barata y que se conserva.',
        tip: 'Cocina una olla una vez, come en dos comidas.',
      },
      'black-beans': {
        name: 'Frijoles negros (cocidos)',
        note: 'Los gramos de proteína + fibra más baratos que existen.',
        tip: 'Frijoles, lentejas y garbanzos sustentan sopas, burritos y la mitad de las mejores cazuelas del mundo.',
      },
    },
  },

  myths: {
    heroTitle: 'Mitos vs hechos',
    heroSub:
      'Doce afirmaciones que probablemente hayas oído — verificadas contra lo que dice realmente la evidencia. «Medio cierto» es una categoría real.',
    tagMyth: 'Mito',
    tagHalf: 'Medio cierto',
    items: {
      carbs: {
        claim: 'Los hidratos te hacen ganar peso',
        fact: 'Decide el balance energético. Cereales integrales, legumbres y verduras son hidratos — y están del lado bueno. Son sobre todo los hidratos refinados, «blancos», los que llenan de más el estómago: ahí está el problema real.',
      },
      juice: {
        claim: 'El zumo de fruta es tan sano como la fruta',
        fact: 'El zumo conserva el azúcar y pierde la fibra. Un vaso se absorbe rápido; una manzana toma diez minutos de masticar. La mayoría de los días, la fruta entera es la mejor opción.',
      },
      fats: {
        claim: 'Todas las grasas engordan',
        fact: 'Las grasas son densas en energía, así que es fácil comerse de más — pero el tipo importa. Aceite de oliva, aguacate y frutos secos son sobre todo insaturados; mantequilla, aceite de palma y snacks grasos son sobre todo saturados. Cambia la fuente, conserva el sabor.',
      },
      'diet-drinks': {
        claim: 'Las bebidas light son un cambio sano',
        fact: 'Menos calorías que la cola — esa es la ganancia. Pero mantienen el hábito del sabor dulce, y mucha gente las sustituye por otros excesos. El agua es el plan por defecto; la light es la ocasional.',
      },
      water: {
        claim: 'Hay que beber 8 vasos de agua al día',
        fact: 'La regla de los 8 vasos no tiene ciencia detrás. La sed, y la orina de color pálido, son buenas señales. El té, la leche y los alimentos ricos en agua también cuentan.',
      },
      'egg-cholesterol': {
        claim: 'Los huevos son malos por su colesterol',
        fact: 'Para la mayoría, el colesterol dietético tiene un efecto modesto sobre el colesterol en sangre; el patrón alimentario completo importa más. Unos huevos al día caben en la mayoría de dietas sanas.',
      },
      microwave: {
        claim: 'El microondas destruye los nutrientes',
        fact: 'Un calentamiento corto y suave suele preservar más nutrientes que una cocción larga. Las vitaminas sensibles al calor dependen del tiempo y la temperatura — no del microondas en sí.',
      },
      organic: {
        claim: 'Lo ecológico siempre es más nutritivo',
        fact: 'La investigación no muestra un refuerzo nutricional consistente. Lo ecológico puede reducir ciertos restos de pesticidas — un plus real — pero no es una actualización de vitaminas.',
      },
      detox: {
        claim: 'Las dietas detox reinician el cuerpo',
        fact: 'Tu hígado y tus riñones hacen eso gratis, cada día. Ningún té ni ayuno de zumos los supera, y la mayoría solo te quitan comida normal.',
      },
      gluten: {
        claim: 'Lo sin gluten es más sano para todos',
        fact: 'Es necesario para la celiaquía o la sensibilidad al gluten. Para el resto a menudo significa menos cereales integrales, más coste y más sustitutos procesados.',
      },
      'fasted-training': {
        claim: 'Entrenar en ayunas quema más grasa',
        fact: 'En ese estado quemas un porcentaje algo mayor de grasa, pero la diferencia a lo largo del día es pequeña. Decide el balance energético total; come si tienes hambre.',
      },
      'fruit-snacks': {
        claim: 'Snackear con fruta siempre es la opción correcta',
        fact: 'La fruta es genial — pero también es calorías, y su azúcar es rápido. Para algunas personas, un puñado de frutos secos con verduras las mantiene más llenas entre comidas. Empareja el snack con la tarea.',
      },
    },
  },

  saved: {
    title: 'Etiquetas guardadas',
    sub: 'Tus propios productos, guardados en este navegador.',
    export: 'Exportar JSON',
    savedOn: 'guardado {date}',
    openScanner: 'Abrir en el analizador',
    deleteBtn: 'Eliminar',
    emptyText:
      'Aún no hay nada guardado. Analiza una etiqueta, dale un nombre y pulsa «Guardar para después».',
    emptyCta: 'Analiza tu primera etiqueta →',
  },

  langSwitch: 'Idioma',
};
