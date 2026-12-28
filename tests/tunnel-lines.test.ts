import { describe, expect, it } from 'vitest'; import { nodeRoads } from '../scripts/roads-node'; import { DOUBLE, lanesIn } from '../src/m2-city/tunnel';
describe('lane lines inside tunnels', () => {
  const m = nodeRoads(true);
  it('names only one-way tunnels with two lanes or more', () => { for (const id of DOUBLE) { const e = m.edges.find(e => e.id === id); expect(e, `${id}`).toBeTruthy(); expect(e!.st, `${id}`).toBe(2); expect(e!.ow, `${id}`).toBeTruthy(); expect(e!.ln, `${id}`).toBeGreaterThan(1); } });
  it('covers both tubes of the Aberdeen Tunnel and of the three harbour crossings', () => { for (const n of ['Aberdeen Tunnel', 'Cross Harbour Tunnel', 'Western Harbour Crossing', 'Eastern Harbour Crossing']) expect(m.edges.filter(e => e.st === 2 && e.len > 1000 && m.name(e.i).en === n).every(e => DOUBLE.has(e.id!)), n).toBe(true); });
  it('paints two unbroken lines between lanes and one along each edge', () => { const l = lanesIn(1615, 2, 7.3); expect(l.every(q => q.solid)).toBe(true); expect(l.map(q => +q.o.toFixed(2)).sort((a, b) => a - b)).toEqual([-3.47, -.14, .14, 3.47]); expect(lanesIn(6076, 3, 11).length).toBe(6); expect(lanesIn(1, 2, 7).every(q => !q.solid)).toBe(true); });
});
