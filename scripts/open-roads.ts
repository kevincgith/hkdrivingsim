/**
 * Cuts openings in the photo buildings where a street runs through or under them, such as garage entrances and covered streets. The source models are closed there.
 * An opening is as wide as the street and 4.2 m high, and is only made where the middle of the street meets a wall, or where a floor lies over it. Run after buildings:build. Running it again changes nothing. Usage: npm run buildings:open
 */
import fs from 'node:fs'; import { gunzipSync, gzipSync } from 'node:zlib'; import { nodeRoads } from './roads-node'; import { pack, sheetsOf, unpack } from '../src/m2-city/pack';
const DIR = 'public/data/b', HIGH = 4.2, C = 6, { unit: U, block: B, tiles } = JSON.parse(fs.readFileSync(`${DIR}/index.json`, 'utf8')), map = nodeRoads(), keys = Object.keys(tiles);
type Sheet = ReturnType<typeof sheetsOf>[number]; type V = number[];
/** Places are in metres; the last two numbers of a corner are its spot on the photo. */
const files = new Map<string, Sheet[]>(), grid = new Map<string, V[][]>();
/** Only places on the middle of a street are ever looked up, so only triangles there are kept. */
const wanted = new Set<string>(); map.edges.forEach((E, e) => { for (let s = 0; s < E.len + 4; s += 4) { const p = map.pose(e * 2, Math.min(E.len, s)); wanted.add(`${Math.floor(p.x / C)}_${Math.floor(p.z / C)}`); } });
for (const k of keys) { const z = gunzipSync(fs.readFileSync(`${DIR}/${k}.bin`)), [tx, tz] = k.split('_').map(Number), l = sheetsOf(unpack(z.buffer.slice(z.byteOffset, z.byteOffset + z.length) as ArrayBuffer));
  for (const { P, I } of l) {
    for (let i = 0; i < I.length; i += 3) { const t = [0, 1, 2].map(q => { const v = I[i + q] * 4; return [P[v] * U + tx * B, P[v + 1] * U, P[v + 2] * U + tz * B]; }), x = t.map(v => v[0]), y = t.map(v => v[2]); for (let a = Math.floor(Math.min(...x) / C); a <= Math.max(...x) / C; a++) for (let c = Math.floor(Math.min(...y) / C); c <= Math.max(...y) / C; c++) { const g = `${a}_${c}`; if (!wanted.has(g)) continue; const q = grid.get(g); if (q) q.push(t); else grid.set(g, [t]); } } } files.set(k, l); }
/** Whether the line from a to b passes through a triangle. */
function meets(a: V, b: V, t: V[]) { const sub = (p: V, q: V) => [p[0] - q[0], p[1] - q[1], p[2] - q[2]], x = (p: V, q: V) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], dot = (p: V, q: V) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2], d = sub(b, a), e = sub(t[1], t[0]), f = sub(t[2], t[0]), p = x(d, f), D = dot(e, p); if (Math.abs(D) < 1e-9) return false; const s = sub(a, t[0]), u = dot(s, p) / D, q = x(s, e), v = dot(d, q) / D, w = dot(f, q) / D; return u >= 0 && v >= 0 && u + v <= 1 && w >= 0 && w <= 1; }
interface Box { x: number; z: number; fx: number; fz: number; l: number; w: number; y0: number; y1: number }
const boxes: Box[] = [], roads = new Set<number>();
map.edges.forEach((E, e) => { for (let s = 0; s < E.len; s += 4) { const p = map.pose(e * 2, s), q = map.pose(e * 2, Math.min(E.len, s + 4)); if (!files.has(`${Math.floor(p.x / B)}_${Math.floor(p.z / B)}`)) continue; const near = new Set<V[]>(); for (const r of [p, q]) for (const t of grid.get(`${Math.floor(r.x / C)}_${Math.floor(r.z / C)}`) ?? []) near.add(t);
  /* a wall across the street, or a floor lying over it: some models of underpasses bring their own */ const on = [-.25, 0, .25].map(g => [p.x - p.fz * E.w * g, p.z + p.fx * E.w * g]);
  if (![...near].some(t => [.6, 1, 1.4, 2, 2.6].some(h => meets([p.x, p.y + h, p.z], [q.x, q.y + h, q.z], t)) || on.some(o => meets([o[0], p.y + .06, o[1]], [o[0], p.y + 2.6, o[1]], t)))) continue; const L = Math.hypot(q.x - p.x, q.z - p.z) || 1; roads.add(e); boxes.push({ x: (p.x + q.x) / 2, z: (p.z + q.z) / 2, fx: (q.x - p.x) / L, fz: (q.z - p.z) / L, l: L / 2 + E.w / 2, w: E.w / 2, y0: Math.min(p.y, q.y) - 1, y1: Math.max(p.y, q.y) + HIGH }); } });
/** What is left of a triangle outside a box. */
function outside(t: V[], b: Box): V[][] | null {
  const side = [(v: V) => (v[0] - b.x) * b.fx + (v[2] - b.z) * b.fz - b.l, (v: V) => -(v[0] - b.x) * b.fx - (v[2] - b.z) * b.fz - b.l, (v: V) => (v[2] - b.z) * b.fx - (v[0] - b.x) * b.fz - b.w, (v: V) => (v[0] - b.x) * b.fz - (v[2] - b.z) * b.fx - b.w, (v: V) => v[1] - b.y1, (v: V) => b.y0 - v[1]];
  let inn = t; const out: V[][] = []; for (const f of side) { const a: V[] = [], c: V[] = []; inn.forEach((p, i) => { const q = inn[(i + 1) % inn.length], g = f(p), h = f(q); (g > 0 ? a : c).push(p); if (g * h < 0) { const k = g / (g - h), m = p.map((v, j) => v + (q[j] - v) * k); a.push(m); c.push(m); } }); if (c.length < 3) return null; if (a.length > 2) out.push(a); inn = c; }
  return out.flatMap(p => p.slice(2).map((_, i) => [p[0], p[i + 1], p[i + 2]]));
}
let cut = 0, done = 0; for (const [k, l] of files) { const [tx, tz] = k.split('_').map(Number), mine = boxes.filter(b => b.x > tx * B - 200 && b.x < (tx + 1) * B + 200 && b.z > tz * B - 200 && b.z < (tz + 1) * B + 200); if (!mine.length) continue; let changed = false;
  const now = l.map(({ P, T, I }) => { const p = Array.from(P), u = Array.from(T), idx: number[] = []; for (let i = 0; i < I.length; i += 3) { let left: V[][] = [[0, 1, 2].map(q => { const v = I[i + q]; return [P[v * 4] * U + tx * B, P[v * 4 + 1] * U, P[v * 4 + 2] * U + tz * B, T[v * 2], T[v * 2 + 1]]; })], hit = false; for (const b of mine) left = left.flatMap(t => { const r = outside(t, b); if (r) hit = true; return r ?? [t]; }); if (!hit) { idx.push(I[i], I[i + 1], I[i + 2]); continue; } cut++; changed = true;
      for (const t of left) { const A = [0, 1, 2].map(j => t[1][j] - t[0][j]), D = [0, 1, 2].map(j => t[2][j] - t[0][j]); if (Math.hypot(A[1] * D[2] - A[2] * D[1], A[2] * D[0] - A[0] * D[2], A[0] * D[1] - A[1] * D[0]) < .02) continue; for (const v of t) { idx.push(p.length / 4); p.push(Math.round((v[0] - tx * B) / U), Math.round(v[1] / U), Math.round((v[2] - tz * B) / U), 0); u.push(Math.round(v[3]), Math.round(v[4])); } } } return { p, u, idx }; });
  if (!changed) continue; done++; fs.writeFileSync(`${DIR}/${k}.bin`, gzipSync(pack(now.map(s => ({ P: s.p, T: s.u, I: s.idx }))), { level: 9 })); }
console.log(`${boxes.length} openings on ${roads.size} streets, ${cut} triangles cut in ${done} squares`); process.exit(0);
