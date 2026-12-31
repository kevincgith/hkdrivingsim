import fs from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { describe, expect, it } from 'vitest'; import { map } from './data'; import { TILE } from '../src/config/areas'; import { inRing } from '../src/config/geo';
import { tarmac } from '../scripts/tarmac';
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
  it('railings along a kerb stand behind it, not in the lane', () => {
    // Peak Road, Severn Road and Lugard Road. A railing counts when it is on the tarmac, 0.4 to 1.8 m from a kerb.
    let all = 0, bad = 0; for (const k of ['0_0', '-3_0', '-5_-1']) {
      const D = JSON.parse(gunzipSync(fs.readFileSync(`${process.env.SQUARES ?? 'public/data/s'}/${k}.bin`)).toString()), un = (l: number[]) => { const o: [number, number][] = []; let a = 0, b = 0; for (let i = 0; i < l.length; i += 2) o.push([(a += l[i]) / 100, (b += l[i + 1]) / 100]); return o; };
      const road = (D.road as number[][][]).map(p => p.map(un)), on = (x: number, z: number) => road.some(r => inRing(x, z, r[0]) && !r.slice(1).some(h => inRing(x, z, h)));
      for (const [, up, l] of D.rails) { const r = un(l); if (up || r.length < 2) continue; for (let i = 1; i < r.length; i++) { const [a, b] = [r[i - 1], r[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / 2); for (let j = 0; j < n; j++) { const x = a[0] + (b[0] - a[0]) * (j + .5) / n, z = a[1] + (b[1] - a[1]) * (j + .5) / n, u = -(b[1] - a[1]) / L, v = (b[0] - a[0]) / L; if (x < 3 || z < 3 || x > 497 || z > 497) continue; all += L / n; if (on(x, z) && on(x + u * .4, z + v * .4) && on(x - u * .4, z - v * .4) && (!on(x + u * 1.8, z + v * 1.8) || !on(x - u * 1.8, z - v * 1.8))) bad += L / n; } } }
    }
    expect(all).toBeGreaterThan(1500); expect(bad / all).toBeLessThan(.05);
  });
  it('no railing stands across a lane that is open to cars', () => {
    // Marble Road, Pottinger Street, Aberdeen Reservoir Road and Tai Tam Road.
    const hits: string[] = []; for (const k of ['7_-4', '-2_-3', '-2_5', '14_0']) {
      const [X, Z] = k.split('_').map(v => +v * TILE), D = JSON.parse(gunzipSync(fs.readFileSync(`public/data/s/${k}.bin`)).toString()), S: number[][] = []; for (const [, up, l] of D.rails) if (!up) { let a = X + l[0] / 100, b = Z + l[1] / 100; for (let i = 2; i < l.length; i += 2) S.push([a, b, a += l[i] / 100, b += l[i + 1] / 100]); }
      const near = map.edges.filter(e => { if (e.st) return false; for (let i = 0; i < e.pts.length; i += 3) if (e.pts[i] > X - 200 && e.pts[i] < X + 700 && e.pts[i + 2] > Z - 200 && e.pts[i + 2] < Z + 700) return true; return false; });
      for (const e of near) for (const d of [e.i * 2, e.i * 2 + 1]) if (map.open(d)) for (let s = 0; s + 1 <= e.len; s++) { const p = map.lanePose(d, s), q = map.lanePose(d, s + 1); if (p.x < X || p.z < Z || p.x > X + TILE || p.z > Z + TILE) continue; const ux = q.x - p.x, uz = q.z - p.z; for (const [a, b, c, f] of S) { if (Math.min(a, c) > p.x + 2 || Math.max(a, c) < p.x - 2 || Math.min(b, f) > p.z + 2 || Math.max(b, f) < p.z - 2) continue; const vx = c - a, vz = f - b, D = ux * vz - uz * vx; if (Math.abs(D) < .75 * Math.hypot(ux, uz) * Math.hypot(vx, vz)) continue; const t = ((a - p.x) * vz - (b - p.z) * vx) / D, w = ((a - p.x) * uz - (b - p.z) * ux) / D; if (t >= 0 && t < 1 && w >= 0 && w <= 1) hits.push(`${Math.round(p.x)}, ${Math.round(p.z)}`); } }
    }
    expect(hits).toEqual([]);
  });
  it('yellow no-stopping lines run unbroken along the kerb', () => {
    // Wan Chai, North Point, Causeway Bay and Central. Before they followed the kerb there were about 37 pieces to a kilometre.
    // A line away from the kerb, as round a bay, has to lie where the Traffic Aids Drawings show one.
    const cells = new Map<string, number[][]>(); for (const [, l] of JSON.parse(fs.readFileSync('data/raw/nostop.json', 'utf8')) as [string, number[][]][]) for (let i = 1; i < l.length; i++) { const v = [l[i - 1][0] - 835000, 815000 - l[i - 1][1], l[i][0] - 835000, 815000 - l[i][1]]; if (v[0] < -1500 || v[0] > 4500 || v[1] < -2500 || v[1] > 0) continue; const n = Math.max(1, Math.ceil(Math.hypot(v[2] - v[0], v[3] - v[1]) / 4)), had = new Set<string>(); for (let j = 0; j <= n; j++) { const c = `${Math.floor((v[0] + (v[2] - v[0]) * j / n) / 5)},${Math.floor((v[1] + (v[3] - v[1]) * j / n) / 5)}`; if (had.has(c)) continue; had.add(c); cells.get(c)?.push(v) ?? cells.set(c, [v]); } }
    const drawn = (x: number, z: number) => { let m = 9; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const [a, b, c, d] of cells.get(`${Math.floor(x / 5) + i},${Math.floor(z / 5) + j}`) ?? []) { const u = c - a, v = d - b, t = Math.max(0, Math.min(1, ((x - a) * u + (z - b) * v) / (u * u + v * v || 1))); m = Math.min(m, Math.hypot(x - a - u * t, z - b - v * t)); } return m; };
    let km = 0, pieces = 0, off = 0, all = 0; for (const k of ['2_-2', '7_-4', '1_-2', '-2_-3']) {
      const D = JSON.parse(gunzipSync(fs.readFileSync(`public/data/s/${k}.bin`)).toString()), un = (l: number[]) => { const o: [number, number][] = []; let a = 0, b = 0; for (let i = 0; i < l.length; i += 2) o.push([(a += l[i]) / 100, (b += l[i + 1]) / 100]); return o; };
      const [X, Z] = k.split('_').map(v => +v * 500), kerbs = (D.road as number[][][]).flatMap(p => p.map(un)).flatMap(r => r.map((a, i) => [a, r[(i + 1) % r.length]]));
      for (const q of D.lines) { if (q[0] !== 1 || q[6] !== 2) continue; const l = un(q[5]); pieces++; for (let i = 1; i < l.length; i++) { const [a, b] = [l[i - 1], l[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2; km += L / 1000; all += L; let m = 9; for (const [c, d] of kerbs) { if (Math.min(c[0], d[0]) > x + 2 || Math.max(c[0], d[0]) < x - 2 || Math.min(c[1], d[1]) > z + 2 || Math.max(c[1], d[1]) < z - 2) continue; const u = d[0] - c[0], v = d[1] - c[1], t = Math.max(0, Math.min(1, ((x - c[0]) * u + (z - c[1]) * v) / (u * u + v * v || 1))); m = Math.min(m, Math.hypot(x - c[0] - u * t, z - c[1] - v * t)); } if (m < .08 || (m > .8 && drawn(X + x, Z + z) > .4)) off += L; } }
    }
    expect(km).toBeGreaterThan(15); expect(pieces / km).toBeLessThan(22); expect(off / all).toBeLessThan(.02);
  });
  it('road studs are dots and slow-down bars are wide and yellow', () => {
    // Central, Wan Chai and Tuen Mun. Studs were once painted as solid white lines, about 1,500 km of them.
    const all = (k: string) => JSON.parse(gunzipSync(fs.readFileSync(`public/data/s/${k}.bin`)).toString()).lines as any[]; const kinds = new Set<number>();
    for (const k of ['-2_-3', '2_-2', '-39_-25']) for (const l of all(k)) if (l[0] > 1) { kinds.add(l[0]); expect(l[3], k).toBeCloseTo(.1); expect(l[4], k).toBeGreaterThan(.3); } expect([...kinds].sort()).toEqual([2, 3, 4, 5, 6]);
    // The flyover past the Central piers: bars on the deck, and the road below it keeps its own edge lines.
    const at = (l: any[]) => [-1000 + l[5][0] / 100 + 936, -1500 + l[5][1] / 100 + 1470], here = all('-2_-3').filter(l => { const [x, z] = at(l); return Math.abs(x) < 34 && Math.abs(z) < 34; });
    expect(here.filter(l => l[0] === 1 && l[1] === 1 && Math.abs(l[2] - .6) < .01).length).toBeGreaterThan(7);
  });
  it('car parks lie on tarmac, clear of the road, pavement and islands', () => {
    // Shek O, Tai Long Wan and Stanley. On Tai Tam Road the bus bays are part of the surveyed road, see the next test, so little is left there to fill in.
    for (const k of ['17_9', '16_6', '10_11', '12_8']) {
      const D = JSON.parse(gunzipSync(fs.readFileSync(`public/data/s/${k}.bin`)).toString()), un = (l: number[]) => { const o: [number, number][] = []; let a = 0, b = 0; for (let i = 0; i < l.length; i += 2) o.push([(a += l[i]) / 100, (b += l[i + 1]) / 100]); return o; };
      const inside = (g: number[][][]) => { const s = g.map(p => p.map(un)); return (x: number, z: number) => s.some(r => inRing(x, z, r[0]) && !r.slice(1).some(h => inRing(x, z, h))); }, lot = inside(D.lot ?? []), road = inside(D.road), others = inside([...D.walk, ...D.med, ...D.strip]);
      let area = 0, both = 0, paint = 0, bare = 0; for (let x = 1; x < 500; x += 2) for (let z = 1; z < 500; z += 2) if (lot(x, z)) { area += 4; if (road(x, z) || others(x, z)) both += 4; }
      for (const l of D.lines) if (l[0] === 0 && l[1] === 0) { const p = un(l[5]); for (let i = 1; i < p.length; i++) { const x = (p[i][0] + p[i - 1][0]) / 2, z = (p[i][1] + p[i - 1][1]) / 2, d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); paint += d; if (!lot(x, z) && !road(x, z)) bare += d; } }
      if (k !== '12_8') expect(area, k).toBeGreaterThan(300); expect(both, k).toBe(0); expect(bare / paint, k).toBeLessThan(.1);
    }
  });
  it('refuges and islands of the survey stand in the road, with road beside them', () => {
    // Harbour Road, Lockhart Road (both seen on Street View), Siu Sai Wan Road (satellite), and by the survey the pillar island of Hoi Yu Street, a roundabout at Stanley, Drake Street, Fleming Road.
    for (const [x, z, a, b] of [[986, -754, 988.5, -754], [1555.3, -615.9, 1554, -620], [8484.3, 913, 8482, 916], [4702, -2028, 4702, -2032.5], [4365.5, 5971.5, 4364, 5982], [-109, -679, -116.5, -676.5]]) { expect(tarmac(x, z), `island ${x},${z}`).toBe(false); expect(tarmac(a, b), `road ${a},${b}`).toBe(true); }
  });
  it('roads whose centre line runs along a traffic island keep both sides', () => {
    // Both sides of Ap Lei Chau Drive, Des Voeux Road West by Hill Road, the west side of the roundabout on Nam Fung Path, the bus bays of Tai Tam Road, Hoi Yu Street under the Corridor.
    for (const [x, z] of [[-712, 3362], [-712, 3374], [-3066, -1466], [-3053, -1447], [1345, 2428], [1340, 2424], [6007, 4239], [6023, 4249], [4683.7, -2029.5]]) expect(tarmac(x, z), `${x},${z}`).toBe(true);
  });
});
