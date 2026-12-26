import { describe, expect, it } from 'vitest'; import { RoadMap } from '../src/m1-data/graph'; import { Heights } from '../src/m1-data/height'; import { solve, type Problem } from '../scripts/heights';
const edge = (p: number[], a: number, b: number, st: number) => ({ id: a, rid: a, a, b, n: -1, al: -1, lv: st, st, ow: 1, w: 7, di: 0, p });
describe('road heights', () => {
  // Two decks crossing at different heights, both elevated: x runs under z.
  const map = new RoadMap({ names: [], nodes: [[-100, 0], [100, 0], [0, -100], [0, 100]], places: [], meta: {}, tiles: [], turns: [], nsr: [], edges: [edge([-1000, 0, 800, 2000, 0, 0], 0, 1, 1), edge([0, -1000, 1500, 0, 2000, 0], 2, 3, 1)] } as any);
  it('keeps stacked decks apart', () => { const h = new Heights(map, 1); expect(h.at(0, 20)).toBeCloseTo(15, 1); expect(h.at(20, 0)).toBeCloseTo(8, 1); expect(h.at(0, 0, 8)).toBeCloseTo(8, 1); expect(h.at(0, 0, 15)).toBeCloseTo(15, 1); });
  it('leaves no hole in a street above a tunnel mouth', () => {
    // A road at 0 m runs into a tunnel at z = 0, right below a street at 6 m that crosses at z = 4.
    const over = new RoadMap({ names: [], nodes: [[0, -60], [0, 0], [0, 60], [-60, 4], [60, 4]], places: [], meta: {}, tiles: [], turns: [], nsr: [], edges: [edge([0, -600, 0, 0, 600, 0], 0, 1, 0), { ...edge([0, 0, 0, 0, 600, 0], 1, 2, 2) }, { ...edge([-600, 40, 600, 1200, 0, 0], 3, 4, 0) }] } as any), h = new Heights(over, 0);
    expect(h.at(0, 1)).toBeCloseTo(6, 1); expect(h.at(0, 3)).toBeCloseTo(6, 1); expect(h.at(0, -20)).toBeCloseTo(0, 1);
  });
  it('leaves no step in a road below a bridge', () => {
    // A street at 8 m ends at z = 0, where a bridge carries it on over a road at 0 m that crosses at z = 4.
    const under = new RoadMap({ names: [], nodes: [[0, -60], [0, 0], [0, 60], [-60, 4], [60, 4]], places: [], meta: {}, tiles: [], turns: [], nsr: [], edges: [edge([0, -600, 800, 0, 600, 0], 0, 1, 0), edge([0, 0, 800, 0, 600, 0], 1, 2, 1), edge([-600, 40, 0, 1200, 0, 0], 3, 4, 0)] } as any), h = new Heights(under, 0);
    expect(h.at(0, 1.5)).toBeCloseTo(0, 1); expect(h.at(0, 4)).toBeCloseTo(0, 1); expect(h.at(0, -20)).toBeCloseTo(8, 1);
  });
  it('keeps the two legs of a hairpin apart', () => {
    // One road: 60 m along at height 0, round the end, and back 7 m away at height 6.
    const pin = new RoadMap({ names: [], nodes: [[0, 0], [0, 7]], places: [], meta: {}, tiles: [], turns: [], nsr: [], edges: [edge([0, 0, 0, 600, 0, 0, 100, 35, 300, -100, 35, 300, -600, 0, 0], 0, 1, 0)] } as any), h = new Heights(pin, 0);
    for (let x = 10; x < 45; x += 1.3) { expect(h.at(x, 2.6)).toBeLessThan(.4); expect(h.at(x, 4.4)).toBeGreaterThan(5.6); }
  });
  it('passes through surveyed heights and stays smooth between them', () => {
    const n = 26, V = Array.from({ length: n }, (_, i) => ({ h: 4, d: 4, w: 1, nb: [i - 1, i + 1].filter(k => k >= 0 && k < n), nl: [.125, .125] })), P: Problem = { V, pos: V.map((_, i) => [i * 8, 0]), lines: [V.map((_, i) => i)], roads: [{ st: 1, lv: 1, lay: 1, w: 7 }], spots: [{ x: 0, z: 0, h: 4, up: true }, { x: 100, z: 0, h: 9, up: true }, { x: 200, z: 0, h: 12, up: true }], over: [], clear: 5.4, grade: .2, log: () => {} };
    solve(P); expect(V[0].h).toBeCloseTo(4, 0); expect(V[25].h).toBeCloseTo(12, 0); expect((V[12].h + V[13].h) / 2).toBeCloseTo(9, 0); for (let i = 1; i < n - 1; i++) expect(Math.abs(V[i + 1].h - 2 * V[i].h + V[i - 1].h) / 8).toBeLessThan(.02);
  });
});
