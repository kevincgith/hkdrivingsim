import fs from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { describe, expect, it } from 'vitest'; import { map } from './data'; import { TILE } from '../src/config/areas';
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
});
