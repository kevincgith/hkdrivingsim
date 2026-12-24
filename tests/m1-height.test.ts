import { describe, expect, it } from 'vitest'; import { RoadMap } from '../src/m1-data/graph'; import { Heights } from '../src/m1-data/height'; import { solve, type Problem } from '../scripts/heights';
const edge = (p: number[], a: number, b: number, st: number) => ({ id: a, rid: a, a, b, n: -1, al: -1, lv: st, st, ow: 1, w: 7, di: 0, p });
describe('road heights', () => {
  // Two decks crossing at different heights, both elevated: x runs under z.
  const map = new RoadMap({ names: [], nodes: [[-100, 0], [100, 0], [0, -100], [0, 100]], places: [], meta: {}, tiles: [], turns: [], nsr: [], edges: [edge([-1000, 0, 800, 2000, 0, 0], 0, 1, 1), edge([0, -1000, 1500, 0, 2000, 0], 2, 3, 1)] } as any);
  it('keeps stacked decks apart', () => { const h = new Heights(map, 1); expect(h.at(0, 20)).toBeCloseTo(15, 1); expect(h.at(20, 0)).toBeCloseTo(8, 1); expect(h.at(0, 0, 8)).toBeCloseTo(8, 1); expect(h.at(0, 0, 15)).toBeCloseTo(15, 1); });
  it('passes through surveyed heights and stays smooth between them', () => {
    const n = 26, V = Array.from({ length: n }, (_, i) => ({ h: 4, d: 4, w: 1, nb: [i - 1, i + 1].filter(k => k >= 0 && k < n), nl: [.125, .125] })), P: Problem = { V, pos: V.map((_, i) => [i * 8, 0]), lines: [V.map((_, i) => i)], roads: [{ st: 1, lv: 1, lay: 1, w: 7 }], spots: [{ x: 0, z: 0, h: 4, up: true }, { x: 100, z: 0, h: 9, up: true }, { x: 200, z: 0, h: 12, up: true }], over: [], clear: 5.4, grade: .2, log: () => {} };
    solve(P); expect(V[0].h).toBeCloseTo(4, 0); expect(V[25].h).toBeCloseTo(12, 0); expect((V[12].h + V[13].h) / 2).toBeCloseTo(9, 0); for (let i = 1; i < n - 1; i++) expect(Math.abs(V[i + 1].h - 2 * V[i].h + V[i - 1].h) / 8).toBeLessThan(.02);
  });
});
