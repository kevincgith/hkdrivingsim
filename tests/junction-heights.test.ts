import { describe, expect, it } from 'vitest'; import { nodeRoads } from '../scripts/roads-node'; import { cutWalls, decksAt, solids } from '../scripts/tiles';
const map = nodeRoads(true), at = (id: number, s: number) => { const e = map.edges.find(e => e.id === id)!; return map.pose(e.i * 2, Math.min(s, e.len)).y; };
describe('junctions lie at their surveyed height', () => {
  it('Tai Hang Road at Moreton Terrace Flyover, surveyed at 11.7 m', () => { for (const [id, s] of [[814, 999], [1436, 0], [2505, 0], [15088, 0]]) expect(Math.abs(at(id, s) - 11.7), String(id)).toBeLessThan(.3); });
  it('Sassoon Road where the halves of the bridge meet, 138.4 m in the models', () => { for (const [id, s] of [[1746, 999], [19830, 0], [31276, 999], [31278, 999]]) expect(Math.abs(at(id, s) - 138.4), String(id)).toBeLessThan(.3); }); });
describe('the mouth of Aberdeen Tunnel', () => { it('has the railing of the street above it, not across its lanes', async () => { const l = (await solids('2_5')).filter(s => s.what === 'barrier' && Math.hypot(s.a[0] - 1014.6, s.a[1] - 2644) < 3); expect(l.length).toBeGreaterThan(0); for (const s of l) expect(s.lo).toBeGreaterThan(14); }, 90000); });
describe('what stands in the lanes', () => {
  it('no scrap of retaining wall is left in the mouth of the tunnel under Connaught Road Central, and the wall beside the harbour tunnel stays', async () => { const near = async (key: string, x: number, z: number, r: number) => (await cutWalls(key)).filter(w => Math.hypot(w[0] - x, w[1] - z) < r).length; expect(await near('-2_-2', -578.5, -958.3, .4)).toBe(0); expect(await near('-5_-4', -2203.4, -1707.7, 3)).toBeGreaterThan(0); }, 90000);
  it('posts stand where Street View has them', async () => { const at = async (key: string, x: number, z: number, r: number) => (await solids(key)).filter(s => s.what === 'steel bollard' && Math.hypot(s.a[0] - x, s.a[1] - z) < r).length; expect(await at('-1_-2', -7.4, -790, 12)).toBe(0); expect(await at('12_-2', 6194.4, -719.3, 5)).toBeGreaterThan(4); }, 90000); });
describe('the mouths of tunnels are clear', () => {
  it('no ground pokes through the lining of the slip road into the bypass at Victoria Park', async () => expect(await decksAt(2438.3, -1111.7, .5, 0, 2, 't')).toBe(0), 90000);
  it('no paving hangs between the two bores of the bypass, nor stands on end at Man Cheung Street', async () => { expect(await decksAt(-640.8, -1416.7, 1.5, -2.5, -.5, 'w')).toBe(0); expect(await decksAt(-770.1, -1300.4, .8, 0, 2, 'w')).toBe(0); }, 90000);
  it('the walls of both cuttings are still there', async () => { expect(await decksAt(-768.6, -1299, 1.5, -4, 6, 'c')).toBeGreaterThan(0); expect((await cutWalls('-5_-4')).filter(w => Math.hypot(w[0] + 2203.4, w[1] + 1707.7) < 3).length).toBeGreaterThan(0); }, 90000); });
describe('the bypass tunnel under Lung Wo Road', () => {
  it('is lined, not an open cutting', async () => expect(await decksAt(912, -930, 1.5, -4, 0, 'x')).toBeGreaterThan(0), 90000);
  it('has no lid of the lower bore sticking out into the taller one', async () => expect(await decksAt(876, -923, 1.5, .06, .66)).toBe(0), 90000); });
describe('no post stands in the lanes of a tunnel mouth', () => {
  const posts = async (key: string, x: number, z: number, r: number) => (await solids(key)).filter(s => ['lamp', 'sign'].includes(s.what) && Math.hypot(s.a[0] - x, s.a[1] - z) < r);
  it('Cross Harbour Tunnel: both lanes are free, and the lamp stands on Hung Hing Road above', async () => { const p = await posts('3_-3', 1883.4, -1091.2, 3.5); expect(p.filter(s => s.lo < 2).map(s => s.what)).toEqual([]); expect(await decksAt(1881.7, -1093.5, .4, 6, 12, 'g')).toBeGreaterThan(0); }, 90000);
  it('Wah Fu Road under Shek Pai Wan Road', async () => expect((await posts('-6_4', -2505.7, 2361, 2)).filter(s => s.lo < 56).map(s => s.what)).toEqual([]), 90000); });
