/** Footpaths on the bridges of Hong Kong Island. The survey gives only the outer edge of a bridge, so without these the game had bare road up to there. What stands between cars and footpath, and how far it runs, is seen on sharp Street View pictures (2022 to 2024); its place is taken from the lane lines, and the width of the footpath is what is left of the bridge. */
import type { RoadMap } from './graph';
/** `past`: metres from the edge of the lanes to the kerb or the face of the barrier. `by`: a concrete barrier, a steel railing on the kerb, steel crash rails, low tube hoops with gaps between them, or a bare kerb. `rails`: the outer edge has a railing, not a wall. */
export interface Walk { e: number; side: -1 | 1; from: number; to: number; past: number; by: 'wall' | 'railing' | 'guard' | 'hoops' | 'kerb'; rails?: boolean }
export const WALKS: Walk[] = [
  { e: 2164, side: -1, from: 2, to: 404, past: .7, by: 'wall', rails: true }, { e: 34866, side: -1, from: 2, to: 433, past: .7, by: 'wall', rails: true }, { e: 32163, side: -1, from: 8, to: 380, past: .7, by: 'wall', rails: true },
  { e: 34896, side: 1, from: 134, to: 362, past: .6, by: 'railing' }, { e: 20220, side: -1, from: 158, to: 280, past: .55, by: 'railing' }, { e: 1149, side: -1, from: 2, to: 124, past: .4, by: 'kerb' },
  { e: 985, side: -1, from: 8, to: 76, past: .7, by: 'wall', rails: true }, { e: 4868, side: -1, from: 1, to: 122, past: .4, by: 'guard' }, { e: 4868, side: 1, from: 1, to: 122, past: .4, by: 'guard' }, { e: 1910, side: 1, from: 1, to: 74, past: .35, by: 'guard', rails: true }, { e: 2054, side: -1, from: 42, to: 86, past: .35, by: 'guard', rails: true }, { e: 2054, side: 1, from: 46, to: 86, past: .35, by: 'guard', rails: true },
  { e: 2510, side: -1, from: 1, to: 35, past: .35, by: 'hoops', rails: true }, { e: 2510, side: 1, from: 1, to: 35, past: .35, by: 'hoops', rails: true }, { e: 2553, side: 1, from: 10, to: 147, past: .35, by: 'hoops' }, { e: 1329, side: -1, from: 18, to: 54, past: .35, by: 'hoops', rails: true }, { e: 3026, side: -1, from: 4, to: 50, past: .35, by: 'hoops', rails: true }, { e: 4145, side: 1, from: 1, to: 40, past: .35, by: 'hoops', rails: true }];
const BY = new Map<number, Walk[]>(); for (const w of WALKS) BY.set(w.e, [...(BY.get(w.e) ?? []), w]);
export const HIGH = .13;
export const walkAt = (e: number, s: number, side?: number) => BY.get(e)?.find(w => s >= w.from && s <= w.to && (!side || w.side === side));
export const walksOf = (e: number) => BY.get(e) ?? [];
/** Where its kerb lies, metres right of the line of the road: the lane lines jog by some decimetres where sheets of the map meet, a kerb does not. */
export const kerbOf = (map: RoadMap, w: Walk, s: number) => { let t = 0, n = 0; for (let d = -12; d <= 12; d += 3) { const q = s + d; if (q < w.from || q > w.to) continue; const k = 15 - Math.abs(d); t += map.span(w.e * 2, q)[w.side > 0 ? 1 : 0] * k; n += k; } return t / n + w.side * w.past; };
