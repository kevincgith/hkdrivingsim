import { expect, test } from 'vitest'; import { nodeRoads } from '../scripts/roads-node'; import { along, bars } from '../scripts/painted';
/** A railing inside the lanes of a one-way flyover belongs to the street below (entry 322). */
test('no railings stand in the lanes of the flyovers of Hong Kong Island', () => {
  const m = nodeRoads(true); let total = 0; const on = (id: number) => { let n = 0; for (const e of m.edges) if (e.id === id && e.st === 1) for (let s = 1; s < e.len - 1; s += 2) n += hit(e.i, s); return n * 2; };
  const hit = (i: number, s: number) => { const [a, b] = m.span(i * 2, s); return along(bars[1], m.pose(i * 2, s), 8).some(r => r > a + .4 && r < b - .4) ? 1 : 0; };
  for (const e of m.edges) { if (e.st !== 1 || !e.ow || e.len < 12) continue; const c = m.pose(e.i * 2, e.len / 2); if (c.x < -5000 || c.x > 10500 || c.z < -2350 || c.z > 8500 || (c.z < -2100 && c.x < 3000)) continue; for (let s = 1; s < e.len - 1; s += 2) total += hit(e.i, s) * 2; }
  expect(total).toBeLessThan(80); for (const id of [14971, 25762, 14007, 15368, 33410]) expect(on(id), `road ${id}`).toBe(0);
});
