import fs from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { describe, expect, it } from 'vitest'; import { map } from './data'; import { TILE } from '../src/config/areas'; import { inRing } from '../src/config/geo';
describe('real streets', () => {
  it('every square with a road above ground has its streets', () => {
    const have = new Set<string>(JSON.parse(fs.readFileSync('public/data/s/index.json', 'utf8'))), want = new Set<string>(); for (const e of map.edges) if (e.st !== 2) for (let i = 0; i < e.pts.length; i += 3) want.add(`${Math.floor(e.pts[i] / TILE)}_${Math.floor(e.pts[i + 2] / TILE)}`);
    expect([...want].filter(k => !have.has(k))).toEqual([]);
  });
  it('crossings the drawings leave out or give as loose strokes are painted', () => {
    // Lockhart Road, King's Road and Queen's Road East, all seen in Street View; and Shing Tai Road, which has a crossing without bars.
    const bars = (x: number, z: number) => { const [i, j] = [Math.floor(x / TILE), Math.floor(z / TILE)], D = JSON.parse(gunzipSync(fs.readFileSync(`public/data/s/${i}_${j}.bin`)).toString()); return D.fills.filter((f: any[]) => f[0] < 2 && Math.hypot(i * TILE + f[2][0] / 100 - x, j * TILE + f[2][1] / 100 - z) < 10).length; };
    for (const [x, z] of [[583, -486], [3564, -1888], [651, -188], [2863, -997]]) expect(bars(x, z), `${x}, ${z}`).toBeGreaterThan(3); expect(bars(7814, 400)).toBe(0);
  });
  it('no grass, island or pavement lies on the tram tracks', () => {
    const under: string[] = []; let all = 0; for (const f of fs.readdirSync('public/data/s').filter(f => /^-?\d+_-?\d+\.bin$/.test(f))) {
      const m = f.match(/-?\d+/g)!.map(Number); if (m[0] < -10 || m[0] > 18 || m[1] < -6 || m[1] > 1) continue; const D = JSON.parse(gunzipSync(fs.readFileSync(`public/data/s/${f}`)).toString()); if (!D.tram?.length) continue;
      const un = (l: number[]) => { const o: [number, number][] = []; let a = 0, b = 0; for (let i = 0; i < l.length; i += 2) o.push([(a += l[i]) / 100, (b += l[i + 1]) / 100]); return o; }, solid = [...D.med, ...D.strip, ...D.walk].map((p: number[][]) => p.map(un));
      for (const l of D.tram.map(un)) for (let i = 1; i < l.length; i++) { const x = (l[i][0] + l[i - 1][0]) / 2, z = (l[i][1] + l[i - 1][1]) / 2; all++; if (solid.some(r => inRing(x, z, r[0]) && !r.slice(1).some(h => inRing(x, z, h)))) under.push(`${f} ${x.toFixed(0)},${z.toFixed(0)}`); } }
    expect(all).toBeGreaterThan(3000); expect(under).toEqual([]);
  });
});
