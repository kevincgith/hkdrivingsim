import { describe, expect, it } from 'vitest'; import { nodeRoads } from '../scripts/roads-node'; import { solids } from '../scripts/tiles';
const map = nodeRoads(true), at = (id: number, s: number) => { const e = map.edges.find(e => e.id === id)!; return map.pose(e.i * 2, Math.min(s, e.len)).y; };
describe('junctions lie at their surveyed height', () => {
  it('Tai Hang Road at Moreton Terrace Flyover, surveyed at 11.7 m', () => { for (const [id, s] of [[814, 999], [1436, 0], [2505, 0], [15088, 0]]) expect(Math.abs(at(id, s) - 11.7), String(id)).toBeLessThan(.3); });
  it('Sassoon Road where the halves of the bridge meet, 138.4 m in the models', () => { for (const [id, s] of [[1746, 999], [19830, 0], [31276, 999], [31278, 999]]) expect(Math.abs(at(id, s) - 138.4), String(id)).toBeLessThan(.3); }); });
describe('the mouth of Aberdeen Tunnel', () => { it('has the railing of the street above it, not across its lanes', async () => { const l = (await solids('2_5')).filter(s => s.what === 'barrier' && Math.hypot(s.a[0] - 1014.6, s.a[1] - 2644) < 3); expect(l.length).toBeGreaterThan(0); for (const s of l) expect(s.lo).toBeGreaterThan(14); }, 90000); });
