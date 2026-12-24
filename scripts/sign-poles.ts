/** Where each direction sign stands and which way it faces, from the pole and gantry symbols of the Traffic Aids Drawings. */
import { join, area, type P } from './sign-art'; import type { Feature } from './gis'; import type { RoadMap } from '../src/m1-data/graph'; import { ORIGIN } from '../src/config/areas';
export interface Pole { x: number; z: number; fx: number; fz: number; up: number; beam?: [P, P]; legs?: P[]; how: string }
export const loc = (p: number[]): P => [p[0] - ORIGIN.e, ORIGIN.n - p[1]];
export const lines = (g: any): P[][] => (!g ? [] : g.type === 'GeometryCollection' ? g.geometries.flatMap(lines) : g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : []);
const mid = (l: P[]): P => { const n = l.length - 1; let x = 0, z = 0; for (let i = 0; i < n; i++) { x += l[i][0]; z += l[i][1]; } return [x / n, z / n]; }, dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** A small circle marks each post; the bar on one side of them is the sign face. A gantry is a long line with a box at each leg and arrows towards the drivers it serves. */
export function pole(f: Feature, map: RoadMap): Pole | null {
  const up = /A/.test(f.properties.ELEVATION ?? '') ? 1 : 0; if (f.geometry?.type === 'Point') { const [x, z] = loc(f.geometry.coordinates), a = f.properties.ANGLE; if (a == null) return aim({ x, z, fx: 0, fz: 0, up, how: 'road' }, map); const r = a * Math.PI / 180; return { x, z, fx: Math.sin(r), fz: -Math.cos(r), up, how: 'angle' }; }
  const s = join(lines(f.geometry)).map(q => ({ ...q, l: q.l.map(loc) })), ring = s.filter(q => q.closed && Math.abs(area(q.l)) < 2.5), open = s.filter(q => !q.closed), long = open.map(q => ({ q, d: dist(q.l[0], q.l[q.l.length - 1]) })).sort((a, b) => b.d - a.d); if (!long.length) return null;
  if (f.properties.REFNAME === 'GS' || long[0].d > 5) {
    const [a, b] = [long[0].q.l[0], long[0].q.l[long[0].q.l.length - 1]], D = dist(a, b), n: P = [-(b[1] - a[1]) / D, (b[0] - a[0]) / D], o: Pole = { x: (a[0] + b[0]) / 2, z: (a[1] + b[1]) / 2, fx: n[0], fz: n[1], up, beam: [a, b], legs: ring.filter(r => r.l.length < 7).map(r => mid(r.l)), how: 'gantry' };
    // Arrow heads: the point where the shaft and its two barbs meet.
    const tips = new Map<string, [P, number]>(); for (const { q } of long.slice(1)) for (const p of q.l) { const k = p.map(v => v.toFixed(1)).join(); const t = tips.get(k); if (t) t[1]++; else tips.set(k, [p, 1]); } let side = 0; for (const { q } of long.slice(1)) for (const p of q.l) { const d = (p[0] - a[0]) * n[0] + (p[1] - a[1]) * n[1]; if (Math.abs(d) > 1.2) side += Math.sign(d); }
    if (side) { if (side < 0) { o.fx = -o.fx; o.fz = -o.fz; } o.how = 'arrow'; return o; } return aim(o, map); }
  const c = ring.length ? ring.map(r => mid(r.l)) : [], bar = long[0].q.l, m: P = [(bar[0][0] + bar[bar.length - 1][0]) / 2, (bar[0][1] + bar[bar.length - 1][1]) / 2]; if (!c.length) return aim({ x: m[0], z: m[1], fx: 0, fz: 0, up, how: 'road' }, map);
  const x = c.reduce((s, p) => s + p[0], 0) / c.length, z = c.reduce((s, p) => s + p[1], 0) / c.length, D = long[0].d || 1; let fx = -(bar[bar.length - 1][1] - bar[0][1]) / D, fz = (bar[bar.length - 1][0] - bar[0][0]) / D; const d = (m[0] - x) * fx + (m[1] - z) * fz; if (d < 0) { fx = -fx; fz = -fz; } if (Math.abs(d) < .05) return aim({ x, z, fx, fz, up, how: 'bar' }, map); return { x, z, fx, fz, up, how: 'symbol' };
}
/** Turns a sign towards the traffic of the nearest road when the drawing does not say which way it faces. */
export function aim(p: Pole, map: RoadMap): Pole | null {
  const h = map.near(p.x, p.z, 26).find(h => (map.edges[h.e].st === 1 ? 1 : 0) === p.up && map.edges[h.e].st !== 2) ?? map.near(p.x, p.z, 26)[0]; if (!h) return null; const e = map.edges[h.e], d = e.ow || h.side < 0 ? 0 : 1, q = map.pose(h.e * 2 + d, d ? e.len - h.s : h.s);
  if (!p.fx && !p.fz) { p.fx = -q.fx; p.fz = -q.fz; } else if (p.fx * q.fx + p.fz * q.fz > 0) { p.fx = -p.fx; p.fz = -p.fz; } p.how += ' road'; return p;
}
