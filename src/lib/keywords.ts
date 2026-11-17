/**
 * Palabras clave automáticas: los términos con que la gente busca cada producto.
 *
 * Google no usa <meta name="keywords"> para posicionar (lo ignora desde 2009);
 * lo que sí cuenta es que esos términos estén en el contenido. Por eso estas
 * listas se usan en cuatro sitios:
 *   1. En la ficha, una línea visible "También se conoce como" con los
 *      sinónimos del tipo de producto (electroválvula, solenoid valve…).
 *   2. En el índice de la búsqueda del catálogo: "electroválvula" encuentra
 *      las válvulas solenoides aunque el título no lo diga.
 *   3. En los datos estructurados (schema.org `keywords`).
 *   4. En <meta name="keywords">, que no hace daño y lo leen otros buscadores.
 *
 * Todo sale de aquí y de los datos de cada ficha (título, resumen, specs,
 * etiquetas): un producto nuevo recibe sus palabras clave sin tocar nada.
 * Para mejorar los resultados basta con ajustar los diccionarios de abajo.
 */
import type { CollectionEntry } from 'astro:content';
import { categories, type Category, type Subcategory } from '../data/site';
import { manufacturer } from './seo';

type Product = CollectionEntry<'products'>;

/**
 * Sinónimos por línea y por tipo. El primer término de cada tipo es el
 * principal (con él se arman las combinaciones "… acero inoxidable 316",
 * "… para vapor"); los demás son otras formas de llamarlo, en Colombia y en
 * inglés técnico, que es como aparecen en planos y cotizaciones.
 */
const TERMINOS: Record<string, { linea: string[]; tipos: Record<string, string[]> }> = {
  valvulas: {
    linea: ['válvulas industriales', 'válvulas de proceso', 'válvulas de instrumentación'],
    tipos: {
      bola: ['válvula de bola', 'válvula esférica', 'llave de bola', 'ball valve'],
      aguja: ['válvula de aguja', 'válvula de regulación fina', 'needle valve', 'válvula para manómetro'],
      cheque: ['válvula cheque', 'válvula de retención', 'válvula antirretorno', 'check valve'],
      alivio: ['válvula de alivio', 'válvula de seguridad', 'válvula de sobrepresión', 'relief valve'],
      solenoides: ['válvula solenoide', 'electroválvula', 'solenoid valve', 'válvula eléctrica'],
      mariposa: ['válvula de mariposa', 'válvula wafer', 'butterfly valve'],
      'compuerta-globo-macho': ['válvula de compuerta', 'válvula de cortina', 'válvula globo', 'gate valve', 'válvula tapón'],
      'diafragma-fuelle': ['válvula de diafragma', 'válvula de fuelle', 'diaphragm valve', 'bellows valve'],
      manifolds: ['manifold de válvulas', 'manifold para transmisor', 'monobrida', 'válvula de bloqueo y purga', 'DBB'],
      actuadores: ['actuador para válvula', 'automatización de válvulas', 'valve actuator'],
      'acoples-rapidos': ['acople rápido', 'enchufe rápido', 'conector rápido', 'quick connect'],
      especiales: ['válvula para vapor', 'válvula termostática', 'trampa de vapor'],
    },
  },
  racores: {
    linea: ['racores', 'conexiones para tubing', 'fittings', 'accesorios de instrumentación'],
    tipos: {
      'racores-para-tubo': ['racor de compresión', 'conector para tubing', 'fitting de doble férula', 'accesorio para tubing', 'compression fitting'],
      'alta-presion': ['racor de alta presión', 'conexión cono y rosca', 'fitting de alta presión', 'high pressure fitting'],
      'cierre-frontal': ['racor de sello frontal', 'conexión VCR', 'face seal fitting'],
      roscados: ['accesorio roscado', 'racor roscado NPT', 'niple', 'adaptador roscado', 'pipe fitting'],
      soldables: ['accesorio para soldar', 'racor soldable', 'socket weld', 'butt weld'],
      'uniones-de-golpe': ['unión de golpe', 'hammer union', 'unión de martillo', 'conexión para lodos'],
      especiales: ['brida', 'conexión para vacío', 'unión dieléctrica'],
    },
  },
  tuberia: {
    linea: ['tubería industrial', 'tubing', 'mangueras industriales'],
    tipos: {
      tubo: ['tubing de acero inoxidable', 'tubo de acero inoxidable', 'tubo sin costura', 'tubing para instrumentación'],
      mangueras: ['manguera industrial', 'manguera flexible', 'manguera metálica', 'manguera trenzada', 'hose'],
      accesorios: ['accesorios de tubería', 'bridas', 'codos', 'tees'],
      sanitaria: ['accesorio sanitario', 'tubería sanitaria', 'conexión clamp', 'tri clamp', 'acero inoxidable grado alimenticio'],
    },
  },
  instrumentacion: {
    linea: ['instrumentación industrial', 'instrumentos de medición', 'medición de presión y temperatura'],
    tipos: {
      manometros: ['manómetro', 'medidor de presión', 'reloj de presión', 'pressure gauge'],
      temperatura: ['sensor de temperatura', 'termómetro industrial', 'termocupla', 'RTD'],
      presion: ['transmisor de presión', 'transductor de presión', 'sensor de presión', 'pressure transmitter'],
      presostatos: ['presostato', 'switch de presión', 'interruptor de presión', 'pressure switch'],
      caudal: ['medidor de caudal', 'caudalímetro', 'flujómetro', 'contador de agua'],
    },
  },
  reguladores: {
    linea: ['reguladores de presión', 'reguladores industriales'],
    tipos: {
      presion: ['regulador de presión', 'válvula reductora de presión', 'reductor de presión', 'pressure regulator'],
      contrapresion: ['regulador de contrapresión', 'back pressure regulator', 'válvula de contrapresión'],
      especiales: ['regulador para gases', 'regulador de cilindro', 'regulador de gas de alta pureza'],
    },
  },
  muestreo: {
    linea: ['toma de muestras', 'filtración industrial', 'instrumentación analítica'],
    tipos: {
      filtros: ['filtro industrial', 'filtro en línea', 'filtro para instrumentación'],
      cilindros: ['cilindro de muestreo', 'cilindro toma muestras', 'sample cylinder'],
      sistemas: ['sistema de toma de muestras', 'sistema analítico', 'sistema de muestreo'],
    },
  },
  herramientas: {
    linea: ['herramientas industriales', 'herramientas para tubing'],
    tipos: {
      manuales: ['herramienta manual', 'herramienta antichispa', 'herramienta de bronce'],
      tubo: ['cortador de tubo', 'dobladora de tubing', 'curvadora de tubo', 'herramienta para tubing'],
      soldadura: ['soldadura orbital', 'equipo de soldadura orbital', 'orbital welding'],
    },
  },
  mantenimiento: {
    linea: ['mantenimiento industrial', 'repuestos industriales'],
    tipos: {
      repuestos: ['kit de reparación', 'repuestos para válvulas', 'recambios'],
      quimicos: ['sellante para roscas', 'lubricante industrial', 'detector de fugas'],
    },
  },
};

/**
 * Tipo de producto leído del título. Es más preciso que su tipo en el catálogo
 * (una bobina está entre las solenoides, pero no es una válvula) y es lo único
 * que se muestra en la ficha como "También se conoce como": si el título no
 * dice con claridad qué es, la ficha no muestra sinónimos (las palabras clave
 * de los metadatos y la búsqueda sí usan los del tipo del catálogo).
 *
 * Se prueban contra el título sin el fabricante ("DANFOSS, Bobina…" → "Bobina…"),
 * en orden, y gana el primero que coincide; los ^ exigen que el título empiece
 * así, para no confundir "Válvulas para manómetro" con un manómetro.
 */
const POR_TITULO: [RegExp, string[]][] = [
  [/^bobina/i, ['bobina para electroválvula', 'bobina para válvula solenoide', 'bobina solenoide', 'solenoid coil']],
  [/kit de montaje/i, ['kit de montaje para actuador', 'mounting kit']],
  [/kit de reparaci/i, ['kit de reparación', 'kit de mantenimiento', 'repair kit']],
  [/^recambios?\b|^repuestos?\b/i, ['repuestos', 'recambios', 'spare parts']],
  [/amortiguador de pulsaciones|^protector(es)? para man[oó]metro/i, ['amortiguador de pulsaciones', 'protector de manómetro', 'snubber']],
  [/^switch de flujo/i, ['switch de flujo', 'interruptor de flujo', 'flow switch']],
  [/^flotador el[eé]ctrico/i, ['flotador eléctrico', 'control de nivel', 'interruptor de nivel']],
  [/^(termostato|elemento termost)/i, ['termostato industrial', 'control de temperatura', 'thermostat']],
  [/^termopar/i, ['termocupla', 'termopar', 'thermocouple']],
  [/^term[oó]metro/i, ['termómetro industrial', 'termómetro bimetálico', 'medidor de temperatura']],
  [/^sensor(es)? de temperatura|^transmisor de temperatura/i, ['sensor de temperatura', 'sonda de temperatura', 'temperature sensor']],
  [/^(contador|medidor)(es)? (de|para) agua/i, ['medidor de agua', 'contador de agua', 'hidrómetro']],
  [/^medidor(es)? de caudal|^sensor(es)? de caudal/i, ['medidor de caudal', 'caudalímetro', 'flujómetro']],
  [/^actuador(es)? neum[aá]tico/i, ['actuador neumático', 'actuador para válvula', 'pneumatic actuator']],
  [/^actuador(es)? el[eé]ctrico/i, ['actuador eléctrico', 'actuador para válvula', 'electric actuator']],
  [/^trampa(s)? de vapor/i, ['trampa de vapor', 'purgador de vapor', 'steam trap']],
  [/asiento inclinado/i, ['válvula de asiento inclinado', 'angle seat valve']],
  [/^v[aá]lvula(s)? termost[aá]tica/i, ['válvula termostática', 'válvula de control de temperatura']],
  [/^monobrida/i, ['monobrida', 'válvula de bloqueo y purga', 'mono flange', 'DBB']],
  [/^manifold/i, ['manifold de válvulas', 'manifold para transmisor', 'valve manifold']],
  [/^cheque|^v[aá]lvula(s)? (cheque|antirretorno)/i, ['válvula cheque', 'válvula de retención', 'válvula antirretorno', 'check valve']],
  [/^(mini )?v[aá]lvula(s)? (de )?bola(?! sanitaria tipo mariposa)|^v[aá]lvula(s)? esf[eé]rica/i, ['válvula de bola', 'válvula esférica', 'llave de bola', 'ball valve']],
  [/^v[aá]lvula(s)? (de )?aguja/i, ['válvula de aguja', 'válvula de regulación fina', 'needle valve']],
  [/^v[aá]lvula(s)? de alivio/i, ['válvula de alivio', 'válvula de seguridad', 'válvula de sobrepresión', 'relief valve']],
  [/^(v[aá]lvula(s)?|electrov[aá]lvula(s)?) (selenoide|solenoide)|^electrov[aá]lvula/i, ['válvula solenoide', 'electroválvula', 'solenoid valve', 'válvula eléctrica']],
  [/mariposa/i, ['válvula de mariposa', 'válvula wafer', 'butterfly valve']],
  [/^v[aá]lvula(s)? (cortina|compuerta)/i, ['válvula de compuerta', 'válvula de cortina', 'gate valve']],
  [/^v[aá]lvula(s)? globo/i, ['válvula globo', 'globe valve']],
  [/^v[aá]lvula(s)? de diafragma/i, ['válvula de diafragma', 'diaphragm valve']],
  [/^v[aá]lvula(s)? de fuelle/i, ['válvula de fuelle', 'bellows valve']],
  [/^man[oó]metro/i, ['manómetro', 'medidor de presión', 'reloj de presión', 'pressure gauge']],
  [/^(transmisor|transductor)(es)? de presi/i, ['transmisor de presión', 'transductor de presión', 'sensor de presión', 'pressure transmitter']],
  [/^(presostato|switch de presi)/i, ['presostato', 'switch de presión', 'interruptor de presión', 'pressure switch']],
  [/^uni[oó]n(es)? de golpe/i, ['unión de golpe', 'hammer union', 'unión de martillo']],
  [/^enchufe(s)? r[aá]pido/i, ['acople rápido', 'enchufe rápido', 'conector rápido', 'quick connect']],
  [/^regulador(es)? de contrapresi/i, ['regulador de contrapresión', 'back pressure regulator', 'válvula de contrapresión']],
  [/^regulador(es)? de presi|reductora de presi/i, ['regulador de presión', 'válvula reductora de presión', 'reductor de presión', 'pressure regulator']],
  [/^conector ferrule|^f[eé]rula/i, ['férula', 'ferrule']],
  [/^conector .*para tubing|^conector(es)? (macho|hembra) para tubo/i, ['racor de compresión', 'conector para tubing', 'fitting de doble férula', 'compression fitting']],
  [/^tubing|^tubo para instrumentaci|^tuber[ií]a de acero/i, ['tubing de acero inoxidable', 'tubo de acero inoxidable', 'tubo para instrumentación']],
  [/^manguera/i, ['manguera industrial', 'manguera flexible', 'hose']],
  [/^bridas?\b/i, ['brida', 'brida de acero', 'flange']],
  [/^filtro/i, ['filtro industrial', 'filtro en línea']],
  [/^cilindros? (con|de) /i, ['cilindro de muestreo', 'cilindro toma muestras', 'sample cylinder']],
  [/^sellante/i, ['sellante para roscas', 'sellador de roscas']],
  [/^detector(es)? de fugas/i, ['detector de fugas', 'líquido detector de fugas', 'leak detector']],
];

/** Título sin el fabricante del inicio: "DANFOSS, Bobina…" → "Bobina…", "ASCO Válvulas…" → "Válvulas…". */
const sinFabricante = (title: string) => title.replace(/^[^,]{2,20},\s*/, '').replace(/^(ASCO|FESTO\/BLCH)\s+/i, '');

const tipoPorTitulo = (p: Product) => POR_TITULO.find(([re]) => re.test(sinFabricante(p.data.title)))?.[1];

/** Atributos que se leen de la ficha: material, conexión y uso. */
const MATERIALES: [RegExp, string][] = [
  [/\b316\s?L\b/i, 'acero inoxidable 316L'],
  [/\b316\b/, 'acero inoxidable 316'],
  [/\b304\b/, 'acero inoxidable 304'],
  [/inoxidable|\binox\b|\bSS\b/i, 'acero inoxidable'],
  [/bronce/i, 'bronce'],
  [/lat[oó]n/i, 'latón'],
  [/acero (al )?carb[oó]n/i, 'acero al carbono'],
  [/\bPVC\b/i, 'PVC'],
  [/aluminio/i, 'aluminio'],
  [/\bPTFE\b|tefl[oó]n/i, 'PTFE'],
];
const CONEXIONES: [RegExp, string][] = [
  [/\bNPT\b|MNPT|FNPT/i, 'NPT'],
  [/clamp/i, 'clamp'],
  [/bridad|flanchad|con bridas/i, 'bridada'],
  [/para soldar|soldar\b/i, 'para soldar'],
];
const USOS: [RegExp, string][] = [
  [/vapor/i, 'para vapor'],
  [/prueba de explosi[oó]n|\bEEX\b|\bEXX\b/i, 'a prueba de explosión'],
  [/sanitari|alimentici/i, 'sanitaria'],
  [/alta presi[oó]n/i, 'de alta presión'],
  [/\bgas\b/i, 'para gas'],
  [/hidr[oó]geno/i, 'para hidrógeno'],
  [/ultra alta pureza|alta pureza/i, 'de alta pureza'],
];

const PAIS = 'Colombia';

const first = <T>(rules: [RegExp, T][], text: string) => rules.find(([re]) => re.test(text))?.[1];

const sinTildes = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/** "trampa de vapor" + "para vapor" → nada: el atributo ya está en el término. */
function combina(main: string | undefined, attr: string | undefined): string[] {
  if (!main || !attr) return [];
  const m = sinTildes(main);
  const palabras = sinTildes(attr).split(/\s+/).filter((w) => w.length > 3);
  if (palabras.some((w) => m.includes(w.slice(0, 6)))) return [];
  return [`${main} ${attr}`];
}

/** Quita duplicados sin importar mayúsculas ni tildes, conservando el orden. */
function unique(list: string[]): string[] {
  const seen = new Set<string>();
  const key = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
  return list.filter((s) => {
    const k = key(s);
    if (!k || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/** Referencias de modelo del título: "EV220B", "MBS 3000", "KP 44", "Serie 8210". */
function referencias(p: Product): string[] {
  const { title, sku } = p.data;
  const out: string[] = [];
  const serie = title.match(/\bseries?\s+([A-Z0-9][A-Z0-9-]{1,9})/i);
  if (serie) out.push(serie[1].toUpperCase());
  for (const m of title.matchAll(/\b([A-Z]{2,4}\s?-?\d{2,5}[A-Z]?)\b/g)) out.push(m[1]);
  // La referencia de la ficha, si parece un código (no "N/D" ni una palabra suelta).
  if (sku && sku.length >= 3 && /\d/.test(sku) && !/[\s/]/.test(sku)) out.push(sku);
  return unique(out).slice(0, 2);
}

/** Términos del tipo de producto: por el título si es preciso, si no por su tipo en el catálogo. */
export function productTypeTerms(p: Product): string[] {
  const t = TERMINOS[p.data.category];
  return tipoPorTitulo(p) ?? t?.tipos[p.data.subcategory] ?? t?.linea ?? [];
}

/**
 * Sinónimos visibles en la ficha: los otros nombres del tipo de producto, solo
 * si el título dice con claridad qué es, y sin repetir lo que el título ya dice.
 */
export function productAliases(p: Product): string[] {
  const tipos = tipoPorTitulo(p);
  if (!tipos) return [];
  // Singular y sin tildes para comparar: "Trampas de Vapor" ya dice "trampa de vapor".
  const base = (s: string) => sinTildes(s).replace(/([a-z]{3,})(es|s)\b/g, '$1');
  const title = base(p.data.title);
  return tipos.filter((s) => !title.includes(base(s))).slice(0, 4);
}

/** Palabras clave de una ficha, de la más a la menos importante (hasta 14). */
export function productKeywords(p: Product): string[] {
  const { title, summary, specs, tags } = p.data;
  const text = [title, summary, ...specs.map((s) => `${s.label} ${s.value}`), ...tags].join(' · ');
  const tipos = productTypeTerms(p);
  const main = tipos[0];
  const maker = manufacturer(p);
  const refs = referencias(p);
  const material = first(MATERIALES, text);
  const conexion = first(CONEXIONES, text);
  const uso = first(USOS, text);
  const t = TERMINOS[p.data.category];

  const list = [
    ...tipos,
    ...combina(main, material),
    ...combina(main, uso),
    ...combina(main, conexion),
    ...(main && maker ? [`${main} ${maker}`] : []),
    ...refs.map((r) => (maker ? `${maker} ${r}` : r)),
    ...(main ? [`${main} ${PAIS}`] : []),
    ...(t?.linea.slice(0, 1) ?? []),
  ];
  return unique(list).slice(0, 14);
}

/** Palabras clave de una página de línea o de tipo. */
export function categoryKeywords(category: Category, sub: Subcategory | undefined, makers: string[]): string[] {
  const t = TERMINOS[category.slug];
  const base = sub ? (t?.tipos[sub.slug] ?? []) : (t?.linea ?? []);
  const main = base[0] ?? (sub ? sub.name : category.name).toLowerCase();
  const tiposDeLinea = sub ? [] : category.subcategories.map((s) => t?.tipos[s.slug]?.[0]).filter(Boolean) as string[];
  return unique([
    ...base,
    ...tiposDeLinea,
    `${main} ${PAIS}`,
    `proveedor de ${main} en ${PAIS}`,
    ...makers.slice(0, 4).map((m) => `${main} ${m}`),
  ]).slice(0, 16);
}

/** Palabras clave del inicio: la empresa y lo principal de cada línea, racores primero. */
export function homeKeywords(): string[] {
  const principales = ['racores', 'valvulas', 'tuberia', 'instrumentacion'];
  const orden = [...principales, ...categories.map((c) => c.slug).filter((s) => !principales.includes(s))];
  const porLinea = orden.flatMap((slug) => {
    const t = TERMINOS[slug];
    if (!t) return [];
    const tipos = Object.values(t.tipos).map((x) => x[0]);
    return [t.linea[0], ...tipos.slice(0, slug === 'racores' || slug === 'valvulas' ? 4 : 2)];
  });
  return unique([
    `distribuidor industrial en ${PAIS}`,
    `racores y válvulas en ${PAIS}`,
    `proveedor de racores en ${PAIS}`,
    'racores de compresión',
    'accesorios para tubing',
    'alta presión y temperatura',
    ...porLinea,
  ]).slice(0, 30);
}

/** Texto para el índice de búsqueda del catálogo (sinónimos incluidos). */
export const searchKeywords = (p: Product) => productKeywords(p).join(' ');
