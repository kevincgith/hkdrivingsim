/** One-way roads whose lanes part around a strip of paint or an island. By road number: how many lanes keep left of it, then its left and right side in places along the road and metres right of the road's line. Where both sides are the same the lanes lie next to each other again. Read off Street View and the surveyed kerbs. */
import type { Merge } from './merge'; type Line = [number, number][];
export const SPLITS: Record<number, { left: number; l: Line; r: Line }> = {
  /* Harcourt Road: down the ramp and past the barrier under the footbridge by Murray Road */
  15731: { left: 1, l: [[0, -1.73], [12, -1.73], [28, -1.2], [35, -.8], [41, -.4]], r: [[0, -1.73], [12, -1.73], [28, -1.2], [35, -.8], [41, -.4]] },
  15732: { left: 1, l: [[0, -.4], [8, 0], [21, -.3], [32, -.45], [45, -1.6], [64, -1.6], [77, -.5]], r: [[0, -.4], [8, .3], [21, .6], [37, 1], [46, .8], [62, .8], [77, -.5]] },
};
const on = (p: Line, s: number) => { let i = 1; while (i < p.length - 1 && p[i][0] < s) i++; const [a, b] = [p[i - 1], p[i]], t = Math.max(0, Math.min(1, (s - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * t * t * (3 - 2 * t); };
/** Where each lane runs, or null for a road that does not part. */
export function split(id: number, span: (s: number) => [number, number], len: number, n: number): Merge | null {
  const p = SPLITS[id]; if (!p || n <= p.left) return null; const k = Math.ceil(len / 3), step = len / k, m = n - p.left;
  return { step, at: Array.from({ length: k + 1 }, (_, i) => { const s = i * step, [a, b] = span(s), l = on(p.l, s), r = on(p.r, s); return Array.from({ length: n }, (_, q) => q < p.left ? a + (q + .5) * (l - a) / p.left : r + (q - p.left + .5) * (b - r) / m); }) };
}
/** Two-way roads whose directions part around an island or painted strip in the middle: its left and right side, as above. */
const MIDDLES: Record<number, { l: Line; r: Line }> = {
  /* Fei Tsui Road: the painted strip that grows into a refuge before the junction */
  22995: { l: [[100, 0], [115, -.7], [133, -.8], [145, .6], [157.8, -.1]], r: [[100, 0], [115, 0], [122, .5], [133, 1.8], [145, 3], [157.8, -.2]] },
};
/** The two sides of what parts the directions here, or null. */
export function middle(id: number, s: number): [number, number] | null { const p = MIDDLES[id]; return p && s >= p.l[0][0] ? [on(p.l, s), on(p.r, s)] : null; }
