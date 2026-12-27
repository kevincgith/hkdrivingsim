/**
 * The lettering of Hong Kong's direction signs, Transport Medium, traced from the UK Department for Transport's drawings TM1 to TM3
 * (Crown copyright, Open Government Licence v3.0). Sizes are in hundredths of a stroke width; a capital is 5.6 stroke widths tall.
 * Chinese characters are Noto Sans HK (SIL Open Font License 1.1), only those the signs use, 1000 units to the em.
 */
import SHAPES from './road-letters.json'; import HAN from './road-han.json';
const L = { ...SHAPES, ...HAN } as unknown as Record<string, [number, number[][]]>, SPACE = 2.5;
/** Width of a line of text in stroke widths. */
export const span = (t: string) => [...t].reduce((s, c) => s + (c === ' ' ? SPACE : (L[c]?.[0] ?? 0) / 100), 0);
/** Gives each closed outline of a text, with its start at x, y on the foot line. */
export function trace(t: string, x: number, y: number, ux: number, uy: number, each: (l: number[]) => void, step = 0) { for (const c of t) { if (c === ' ') { x += SPACE * ux; continue; } const g = L[c]; if (!g) continue; for (const l of g[1]) { const o: number[] = []; let a = 0, b = 0; for (let i = 0; i < l.length; i += 2) { a += l[i]; b += l[i + 1]; o.push(x + a / 100 * ux, y - b / 100 * uy); } each(o); } x += step || g[0] / 100 * ux; } }
export function outline(t: string, x: number, y: number, ux: number, uy: number) { let d = ''; trace(t, x, y, ux, uy, l => { for (let i = 0; i < l.length; i += 2) d += `${i ? 'L' : 'M'}${l[i].toFixed(1)} ${l[i + 1].toFixed(1)}`; d += 'Z'; }); return d; }
export const has = (t: string) => [...t].every(c => c === ' ' || !!L[c]), chinese = (t: string) => t > '\u2fff';
