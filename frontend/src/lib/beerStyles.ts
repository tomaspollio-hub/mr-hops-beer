import { type Product } from '@/types'

/**
 * Estilos de cerveza Mr. Hops y su "ficha" visual.
 *
 * Cada estilo tiene:
 *  - el recorte real de su lata (foto, sin IA) en /public/products/latas
 *  - un color de fondo tomado de la etiqueta de la lata
 *
 * Los colores viven como variables CSS en src/index.css (--style-*), así el
 * rediseño de branding puede ajustarlos en un solo lugar sin tocar este archivo.
 */

export type BeerStyleKey = 'ipa' | 'apa' | 'golden' | 'scotch' | 'brut-ipa' | 'session'

export interface BeerStyle {
  key: BeerStyleKey
  /** Nombre comercial, tal como figura en la lata */
  name: string
  /** Estilo cervecero */
  style: string
  /** Recorte de la lata real. null = todavía no hay foto de la lata */
  canImage: string | null
  /** Variable CSS con el color de fondo de la ficha */
  colorVar: string
  /** Variable CSS con el color de texto que contrasta sobre ese fondo */
  inkVar: string
  /** Palabras que identifican el estilo en el nombre/SKU/descripción del producto */
  match: RegExp
}

// El orden importa: los estilos más específicos van primero
// (ej. "Brut IPA" antes que "IPA").
export const BEER_STYLES: BeerStyle[] = [
  {
    key: 'brut-ipa',
    name: 'Brut IPA',
    style: 'Brut IPA',
    canImage: null,
    colorVar: '--style-brut-ipa',
    inkVar: '--style-brut-ipa-ink',
    match: /\bbrut\b/i,
  },
  {
    key: 'session',
    name: 'Argenta',
    style: 'Session IPA',
    canImage: null,
    colorVar: '--style-session',
    inkVar: '--style-session-ink',
    match: /\b(session|argenta)\b/i,
  },
  {
    key: 'ipa',
    name: 'IPA Rapáz',
    style: 'India Pale Ale',
    canImage: '/products/latas/ipa.webp',
    colorVar: '--style-ipa',
    inkVar: '--style-ipa-ink',
    match: /\b(ipa|rap[aá]z)\b/i,
  },
  {
    key: 'apa',
    name: 'APA Sónica',
    style: 'American Pale Ale',
    canImage: '/products/latas/apa.webp',
    colorVar: '--style-apa',
    inkVar: '--style-apa-ink',
    match: /\b(apa|s[oó]nica)\b/i,
  },
  {
    key: 'golden',
    name: 'Fanky Golden Ale',
    style: 'Golden Ale',
    canImage: '/products/latas/golden.webp',
    colorVar: '--style-golden',
    inkVar: '--style-golden-ink',
    match: /\b(golden|fanky|blonde|rubia)\b/i,
  },
  {
    key: 'scotch',
    name: 'Next Week Scotch',
    style: 'Scotch Ale',
    canImage: '/products/latas/scotch.webp',
    colorVar: '--style-scotch',
    inkVar: '--style-scotch-ink',
    match: /\b(scotch|sco-?tatch|wee heavy)\b/i,
  },
]

/** Categorías que se muestran con la ficha de lata */
const CAN_CATEGORIES: Product['category'][] = ['lata']

/**
 * Devuelve el estilo de una cerveza en lata a partir de su nombre/SKU,
 * o null si el producto no es una lata o no coincide con ningún estilo.
 */
export function getCanStyle(product: Pick<Product, 'name' | 'sku' | 'category'>): BeerStyle | null {
  if (!CAN_CATEGORIES.includes(product.category)) return null
  const haystack = `${product.name} ${product.sku ?? ''}`
  return BEER_STYLES.find(s => s.match.test(haystack)) ?? null
}
