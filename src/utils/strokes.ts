import { asset } from './assets'

/**
 * Stroke-order data is stored locally as public/strokes/<code point in hex>.json,
 * copied from hanzi-writer-data (Make Me a Hanzi, Arphic Public License).
 */
export const strokeFile = (char: string) => asset(`strokes/${char.codePointAt(0)!.toString(16)}.json`)
