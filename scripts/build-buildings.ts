/**
 * Packs the fetched Lands Department buildings into small files the app can stream: public/data/b/<square>.bin and <square>_<n>.webp.
 * Every photo is cut into its separate wall pieces. Walls near a road keep the most detail up to first-floor height, upper walls less, roofs least.
 * Usage: npm run buildings:build [-- square ...]
 */
import fs from 'node:fs'; import { gunzipSync, gzipSync } from 'node:zlib'; import sharp from 'sharp'; import { execFile } from 'node:child_process'; import { nodeRoads } from './roads-node'; import { pack } from '../src/m2-city/pack'; import { ORIGIN, TILE } from '../src/config/areas'; // @ts-ignore no types are published for this file
import { MeshoptSimplifier as MS_ } from 'three/examples/jsm/libs/meshopt_simplifier.module.js';
const SRC = 'data/raw/b3dfull', INFRA = 'data/raw/b3dinfra', OUT = 'public/data/b', BLOCK = TILE / 2, SHEET = 2048, PAD = 2, UNIT = .02;
interface Part { p: number[]; n: number[]; u: number[]; i: number[]; img: string; box: number[]; w: number; h: number; col: number[] | null; /** Length and height in metres of a wall that has no photo. */ face?: [number, number] }
const STREET = 7.5, map = nodeRoads(), roadNear = (x: number, z: number) => map.near(x, z, 45).some(h => map.edges[h.e].st !== 2 && h.d - map.edges[h.e].w / 2 < 22), sizes = new Map<string, [number, number]>(); // STREET: metres above the ground that count as street level
type V = [x: number, y: number, z: number, nx: number, ny: number, nz: number, u: number, v: number];
/** Cuts a triangle at height y and returns the pieces below and above. */
function cutAt(t: V[], y: number): [V[][], V[][]] { const lo: V[] = [], hi: V[] = []; for (let i = 0; i < 3; i++) { const a = t[i], b = t[(i + 1) % 3]; (a[1] <= y ? lo : hi).push(a); if ((a[1] <= y) !== (b[1] <= y)) { const k = (y - a[1]) / (b[1] - a[1]), m = a.map((v, j) => v + (b[j] - v) * k) as V; lo.push(m); hi.push(m); } } const fan = (l: V[]) => Array.from({ length: Math.max(0, l.length - 2) }, (_, i) => [l[0], l[i + 1], l[i + 2]]); return [fan(lo), fan(hi)]; }
const area3 = (t: V[]) => { const r = [0, 1, 2].map(j => t[1][j] - t[0][j]), s = [0, 1, 2].map(j => t[2][j] - t[0][j]); return Math.hypot(r[1] * s[2] - r[2] * s[1], r[2] * s[0] - r[0] * s[2], r[0] * s[1] - r[1] * s[0]) / 2; };
/** Groups triangles that touch in the photo, then gives each group its own piece of picture. */
function pieces(tris: V[][], img: string, W: number, H: number, col: number[] | null, want: (t: V[]) => number): Part[] {
  const by = new Map<number, V[][]>(); for (const t of tris) { const d = want(t); by.set(d, []); } for (const t of tris) by.get(want(t))!.push(t); const out: Part[] = [];
  for (const [d, l] of by) {
    const up = l.map((_, i) => i), find = (i: number): number => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, seen = new Map<string, number>(); l.forEach((t, i) => { for (const v of t) { const k = `${Math.round(v[6] * W * 2)}_${Math.round(v[7] * H * 2)}`, o = seen.get(k); if (o === undefined) seen.set(k, i); else up[find(i)] = find(o); } });
    const g = new Map<number, V[][]>(); l.forEach((t, i) => { const r = find(i), a = g.get(r); if (a) a.push(t); else g.set(r, [t]); });
    for (const G of g.values()) { let A = 0, B = 0, u0 = 1, v0 = 1, u1 = 0, v1 = 0; const p: number[] = [], n: number[] = [], u: number[] = [], i: number[] = [], ix = new Map<string, number>(); for (const t of G) { A += area3(t); B += Math.abs((t[1][6] - t[0][6]) * (t[2][7] - t[0][7]) - (t[1][7] - t[0][7]) * (t[2][6] - t[0][6])) / 2 * W * H; for (const v of t) { const k = v.slice(0, 3).map(q => q.toFixed(2)).join() + '_' + v[6].toFixed(5) + v[7].toFixed(5); let j = ix.get(k); if (j === undefined) { j = p.length / 3; ix.set(k, j); p.push(v[0], v[1], v[2]); n.push(v[3], v[4], v[5]); u.push(v[6], v[7]); u0 = Math.min(u0, v[6]); u1 = Math.max(u1, v[6]); v0 = Math.min(v0, v[7]); v1 = Math.max(v1, v[7]); } i.push(j); } }
      const box = [u0, v0, u1, v1].map(q => Math.max(0, Math.min(1, q))), k = Math.min(1, B > 0 ? Math.sqrt(A / B) * d : 1), size = (q: number) => Math.max(2, Math.min(MAXPX, Math.ceil(q * k))); out.push({ p, n, u, i, img, box, w: size((box[2] - box[0]) * W), h: size((box[3] - box[1]) * H), col }); }
  } return out;
}
const MAXPX = 1000;
/** Triangles whose piece of the photo is one even grey, which means that nothing was recorded there; with the grey, as a colour like the models use. */
async function empty(tris: V[][], img: string, W: number, H: number): Promise<{ none: V[][]; col: number[]; rest: V[][] }> {
  const raw = await sharp(img).removeAlpha().raw().toBuffer(), none: V[][] = [], rest: V[][] = [], sum = [0, 0, 0]; let N = 0;
  for (const t of tris) { let lo = [255, 255, 255], hi = [0, 0, 0]; for (let a = 0; a <= 6; a++) for (let b = 0; a + b <= 6; b++) { const f = [a / 6 * .94 + .02, b / 6 * .94 + .02], g = 1 - f[0] - f[1], x = Math.max(0, Math.min(W - 1, Math.floor((t[0][6] * g + t[1][6] * f[0] + t[2][6] * f[1]) * W))), y = Math.max(0, Math.min(H - 1, Math.floor((t[0][7] * g + t[1][7] * f[0] + t[2][7] * f[1]) * H))), o = (y * W + x) * 3; for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], raw[o + k]); hi[k] = Math.max(hi[k], raw[o + k]); } }
    const flat = lo.every((v, k) => hi[k] - v < 7), grey = Math.max(...lo) - Math.min(...lo) < 16 && lo[0] > 60; if (flat && grey) { const A = area3(t); none.push(t); N += A; for (let k = 0; k < 3; k++) sum[k] += (lo[k] + hi[k]) / 2 * A; } else rest.push(t); }
  return { none, rest, col: sum.map(v => (v / (N || 1) / 255) ** 2.2) };
}
/** Walls without a photo, one piece for each flat face. The rest is given back. */
function bare(tris: V[][], col: number[] | null, out: Part[]): V[][] {
  const by = new Map<string, V[][]>(), rest: V[][] = []; for (const t of tris) { const a = [0, 1, 2].map(j => t[1][j] - t[0][j]), b = [0, 1, 2].map(j => t[2][j] - t[0][j]), n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], L = Math.hypot(...n), F = Math.hypot(n[0], n[2]); if (L < 1e-6 || Math.abs(n[1]) > L * .3) { rest.push(t); continue; } let x = n[0] / F, z = n[2] / F; if (x < -1e-6 || (Math.abs(x) < 1e-6 && z < 0)) { x = -x; z = -z; } const k = `${Math.round(Math.atan2(z, x) * 36)}_${Math.round((t[0][0] * x + t[0][2] * z) / .4)}`, l = by.get(k); if (l) l.push(t); else by.set(k, [t]); }
  for (const l of by.values()) { const A = l.reduce((s, t) => s + area3(t), 0), v = l.flat(), y1 = Math.max(...v.map(q => q[1])), y0 = Math.min(...v.map(q => q[1])); if (A < 8 || y1 - y0 < 2) { rest.push(...l); continue; } const big = l.reduce((a, b) => (area3(a) > area3(b) ? a : b)), a = [0, 1, 2].map(j => big[1][j] - big[0][j]), b = [0, 1, 2].map(j => big[2][j] - big[0][j]), nx = a[1] * b[2] - a[2] * b[1], nz = a[0] * b[1] - a[1] * b[0], F = Math.hypot(nx, nz), at = (q: V) => (q[0] * nz - q[2] * nx) / F, s0 = Math.min(...v.map(at)), s1 = Math.max(...v.map(at)), W = Math.max(.5, s1 - s0), H = y1 - y0, part: Part = { p: [], n: [], u: [], i: [], img: '', box: [0, 0, 1, 1], w: Math.max(4, Math.min(640, Math.round(W * 8))), h: Math.max(4, Math.min(320, Math.round(H * 8))), col, face: [W, H] };
    const ix = new Map<string, number>(); for (const q of v) { const k = q.slice(0, 3).map(e => e.toFixed(2)).join(); let j = ix.get(k); if (j === undefined) { j = part.p.length / 3; ix.set(k, j); part.p.push(q[0], q[1], q[2]); part.n.push(q[3], q[4], q[5]); part.u.push((at(q) - s0) / W, (y1 - q[1]) / H); } part.i.push(j); } out.push(part); }
  return rest;
}
/** A plain concrete wall in the colour the model gives: panels of about 3 m with thin joints, faint streaks from the top and some dirt at the foot. */
function concrete(q: Part, c: number[]): Buffer {
  const { w, h } = q, [W, H] = q.face!, b = Buffer.allocUnsafe(w * h * 3), rnd = (a: number, e: number) => { const s = Math.sin(a * 127.1 + e * 311.7 + W * 74.7) * 43758.5453; return s - Math.floor(s); }, n = Math.max(1, Math.round(W / 3)), m = Math.max(1, Math.round(H / 3)), streak = Array.from({ length: w }, (_, i) => { const x = i / w * W * 1.4, k = Math.floor(x), f = x - k; return rnd(k, 7) * (1 - f) + rnd(k + 1, 7) * f; });
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = (i + .5) / w * n, y = (j + .5) / h * m, u = x - Math.floor(x), v = y - Math.floor(y), J = .5 / w * n * 1.3, K = .5 / h * m * 1.3, up = (h - j - .5) / h * H, line = (n > 1 && (u < J || u > 1 - J) && x > J && x < n - J) || (m > 1 && (v < K || v > 1 - K) && y > K && y < m - K); const f = (1 + (rnd(Math.floor(x), Math.floor(y)) - .5) * .07 + (rnd(i, j + 99) - .5) * .035) * (1 - .1 * streak[i] ** 2 * (1 - v * .6)) * (up < 1 ? .9 + .1 * up : 1) * (line ? .8 : 1); for (let k = 0; k < 3; k++) b[(j * w + i) * 3 + k] = Math.max(0, Math.min(255, c[k] * f)); }
  return b;
}
const only = process.argv.slice(2), child = process.env.BUILDINGS_SHARD !== undefined;
// The main run finds the squares, then lets a few helpers pack them side by side.
const squareOf = (m: number[]) => `${Math.floor((m[12] - ORIGIN.e) / BLOCK)}_${Math.floor((m[14] + ORIGIN.n) / BLOCK)}`; const squares = new Map<string, Part[]>(), cover: number[][] = [], tally = new Map<string, number>(); let count = 0;
const ready = (dir: string) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter(s => fs.existsSync(`${dir}/${s}/done`)).map(s => ({ from: `${dir}/${s}`, bridge: dir === INFRA })) : []); let flyovers = 0;
/** A few models have no place of their own and hold full map coordinates in every corner instead. They get their first corner as their place. */
function home(o: { m: number[]; prims: any[] }) { const { m, prims } = o; if (Math.abs(m[12]) > 1e5 || !prims.length) return o; const [x, y, z] = prims[0].p; for (const q of prims) for (let i = 0; i < q.p.length; i += 3) { q.p[i] -= x; q.p[i + 1] -= y; q.p[i + 2] -= z; } for (let j = 0; j < 3; j++) m[12 + j] += m[j] * x + m[4 + j] * y + m[8 + j] * z; return o; }
/** Whether a model carries an elevated road. Those are left out, as the road builder already draws them. */
function carriesRoad(m: number[], prims: { p: number[]; i: number[] }[]) {
  let all = 0, road = 0; for (const q of prims) { const at = (k: number) => { const [x, y, z] = [q.p[k * 3], q.p[k * 3 + 1], q.p[k * 3 + 2]]; return [m[0] * x + m[4] * y + m[8] * z + m[12] - ORIGIN.e, m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14] + ORIGIN.n]; };
    for (let i = 0; i < q.i.length; i += 3) { const [a, b, c] = [at(q.i[i]), at(q.i[i + 1]), at(q.i[i + 2])], A = ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])) / 2; if (A <= 0) continue; all += A; const x = (a[0] + b[0] + c[0]) / 3, y = (a[1] + b[1] + c[1]) / 3, z = (a[2] + b[2] + c[2]) / 3; if (map.near(x, z, 14).some(h => { const e = map.edges[h.e]; return e.st === 1 && h.d < e.w / 2 + 1 && Math.abs(map.pose(h.e * 2, h.s).y - y) < 3; })) road += A; } }
  /* road tunnels are in the same set, and are drawn by the game as well */ if (prims.some(q => q.p.some((_, i) => i % 3 === 0 && m[1] * q.p[i] + m[5] * q.p[i + 1] + m[9] * q.p[i + 2] + m[13] < -8))) return true;
  return (all > 0 && road / all > .1) || inLanes(m, prims) > .12;
}
/** Which share of a model, seen from above, lies in the lanes of a road on the ground or in a tunnel, from just under the tarmac to 3.6 m over it. A footbridge keeps clear of that space; the deck or lid of an underpass fills it. */
function inLanes(m: number[], prims: { p: number[]; i: number[] }[]) {
  let all = 0, road = 0; for (const q of prims) { const at = (k: number) => { const [x, y, z] = [q.p[k * 3], q.p[k * 3 + 1], q.p[k * 3 + 2]]; return [m[0] * x + m[4] * y + m[8] * z + m[12] - ORIGIN.e, m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14] + ORIGIN.n]; };
    for (let i = 0; i < q.i.length; i += 3) { const [a, b, c] = [at(q.i[i]), at(q.i[i + 1]), at(q.i[i + 2])], A = Math.abs((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])) / 2; if (A < .01) continue; all += A; const n = Math.min(60, Math.ceil(A / 3));
      for (let k = 0; k < n; k++) { let u = (k * .618034) % 1, v = (k * .754878) % 1; if (u + v > 1) { u = 1 - u; v = 1 - v; } const [x, y, z] = [0, 1, 2].map(j => a[j] + (b[j] - a[j]) * u + (c[j] - a[j]) * v); if (map.near(x, z, 14).some(h => map.edges[h.e].st !== 1 && map.out(h) < -.4 && h.y > y - 3.6 && h.y < y + 1.2)) road += A / n; } } }
  return all ? road / all : 0;
}
/** Squares of 10 m under a noise cover, for the street lamps, which would stick out through it. */
const roofs = new Set<string>(), FLOAT: Record<string, number> = fs.existsSync('data/raw/floating.json') ? JSON.parse(fs.readFileSync('data/raw/floating.json', 'utf8')) : {};
/** The noise covers over a flyover: whatever stands clear of every deck, wherever a real roof hangs over the lanes. Lamps, sign frames and the decks themselves stay out, as the game draws those. */
function noiseCover(m: number[], prims: any[], from: string, id: string): { t: V[]; img: string; col: number[] | null }[] {
  const cx = m[12] - ORIGIN.e, cz = m[14] + ORIGIN.n, l: { t: V[]; img: string; col: number[] | null; c: [number, number] }[] = [], roof = new Map<string, number>(), C = 10;
  for (const q of prims) { const img = q.img < 0 || !q.u.length ? '' : `${from}/${id}_${q.img}.webp`, at = (i: number): V => { const [x, y, z] = [q.p[i * 3], q.p[i * 3 + 1], q.p[i * 3 + 2]], [a, b, d] = [q.n[i * 3], q.n[i * 3 + 1], q.n[i * 3 + 2]]; return [m[0] * x + m[4] * y + m[8] * z + cx, m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + cz, m[0] * a + m[4] * b + m[8] * d, m[1] * a + m[5] * b + m[9] * d, m[2] * a + m[6] * b + m[10] * d, q.u[i * 2] ?? 0, q.u[i * 2 + 1] ?? 0]; };
    for (let i = 0; i < q.i.length; i += 3) { const t = [at(q.i[i]), at(q.i[i + 1]), at(q.i[i + 2])], x = (t[0][0] + t[1][0] + t[2][0]) / 3, y = (t[0][1] + t[1][1] + t[2][1]) / 3, z = (t[0][2] + t[1][2] + t[2][2]) / 3, near = map.near(x, z, 30).filter(h => map.edges[h.e].st === 1), top = Math.max(t[0][1], t[1][1], t[2][1]);
      if (!near.some(h => map.out(h) < 7 && y - h.y > 1 && y - h.y < 14) || near.some(h => map.out(h) < 3 && y - h.y > -4 && top - h.y < 1.3)) continue; const A = area3(t), flat = Math.abs((t[1][0] - t[0][0]) * (t[2][2] - t[0][2]) - (t[2][0] - t[0][0]) * (t[1][2] - t[0][2])) / 2, k = `${Math.floor(x / C)}_${Math.floor(z / C)}`; if (flat > A * .5 && near.some(h => map.out(h) < 0 && y - h.y > 4.5 && y - h.y < 14) && !near.some(h => map.out(h) < 2 && Math.abs(y - h.y) < 3)) roof.set(k, (roof.get(k) ?? 0) + flat); l.push({ t, img, col: q.col, c: [Math.floor(x / C), Math.floor(z / C)] }); } }
  const big = new Set([...roof].filter(([, a]) => a > 30).map(([k]) => k)); for (const k of [...big]) { const [a, b] = k.split('_').map(Number); let n = 0; for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) if (big.has(`${a + i}_${b + j}`)) n++; if (n < 6) big.delete(k); }
  const kept = l.filter(({ t, c: [a, b] }) => { if (big.has(`${a}_${b}`)) return true; /* just outside, only the frame beside the road belongs to it: what hangs over the lanes there is a sign gantry */ if (map.near((t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][2] + t[1][2] + t[2][2]) / 3, 20).some(h => map.edges[h.e].st === 1 && map.out(h) < -.5)) return false; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) if (big.has(`${a + i}_${b + j}`)) return true; return false; });
  /* ribs and louvres come to tens of thousands of faces; a few hundred are the underside of another bridge */ if (kept.length < 5000) return []; for (const k of big) roofs.add(k); return kept;
}
/** Parts of a footbridge that reach down to a ground-level road: pillars and stair ends, about one point for each metre. */
const pillars = new Map<string, number[]>();
function findPillars(m: number[], prims: { p: number[]; i: number[] }[]) {
  for (const q of prims) { const at = (k: number) => { const [x, y, z] = [q.p[k * 3], q.p[k * 3 + 1], q.p[k * 3 + 2]]; return [m[0] * x + m[4] * y + m[8] * z + m[12] - ORIGIN.e, m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14] + ORIGIN.n]; };
    for (let i = 0; i < q.i.length; i += 3) { const t = [0, 1, 2].map(j => at(q.i[i + j])), lo = Math.min(...t.map(v => v[1])), hi = Math.max(...t.map(v => v[1])), x = (t[0][0] + t[1][0] + t[2][0]) / 3, z = (t[0][2] + t[1][2] + t[2][2]) / 3, h = map.near(x, z, 14).find(h => map.edges[h.e].st === 0 && h.d < map.edges[h.e].w / 2); if (!h) continue; const y = map.pose(h.e * 2, h.s).y; if (lo > y + 1.5 || hi < y + 1.5) continue; for (const v of [...t, [x, y, z]]) pillars.set(`${Math.round(v[0])}_${Math.round(v[2])}`, [Math.round(v[0] * 10) / 10, Math.round(v[2] * 10) / 10]); } }
}
for (const { from, bridge } of [...ready(SRC), ...ready(INFRA)]) {
  const cell = new Map<string, number>();
  for (const f of fs.readdirSync(from).filter(f => f.endsWith('.json.gz'))) {
    const id = f.slice(0, -8), { m, prims } = home(JSON.parse(gunzipSync(fs.readFileSync(`${from}/${f}`)).toString())); if (bridge && carriesRoad(m, prims)) { flyovers++; const by = new Map<string, ReturnType<typeof noiseCover>>(); for (const q of noiseCover(m, prims, from, id)) { const k = `${Math.floor((q.t[0][0] + q.t[1][0] + q.t[2][0]) / 3 / BLOCK)}_${Math.floor((q.t[0][2] + q.t[1][2] + q.t[2][2]) / 3 / BLOCK)}`, a = by.get(k); if (a) a.push(q); else by.set(k, [q]); }
      for (const [k, a] of by) { if (a.length < 40) continue; if (!child) console.log(`${id}: noise cover, ${a.length} faces in ${k}`); tally.set(k, (tally.get(k) ?? 0) + 1); if (!child || !only.includes(k)) continue; const out = squares.get(k) ?? [], g = new Map<string, typeof a>(); for (const q of a) { const n = q.img || `c${JSON.stringify(q.col)}`, w = g.get(n); if (w) w.push(q); else g.set(n, [q]); }
        for (const q of g.values()) { let W = 1, H = 1; if (q[0].img) { const M = await sharp(q[0].img).metadata(); W = M.width!; H = M.height!; sizes.set(q[0].img, [W, H]); } out.push(...pieces(q.map(e => e.t), q[0].img, W, H, q[0].col, () => 8)); } squares.set(k, out); } continue; } if (bridge && !child) findPillars(m, prims); count++;
    // The files hold places up to 655 m from their square. One structure north of Boundary Street is 1.7 km long and is left out.
    if (bridge) { let far = 0; for (const q of prims) for (let i = 0; i < q.p.length; i += 3) far = Math.max(far, Math.abs(m[0] * q.p[i] + m[4] * q.p[i + 1] + m[8] * q.p[i + 2]), Math.abs(m[2] * q.p[i] + m[6] * q.p[i + 1] + m[10] * q.p[i + 2])); if (far > 32767 * UNIT - BLOCK) { if (!child) console.log(`${id}: ${far.toFixed(0)} m long, left out`); continue; } }
    const cx = m[12] - ORIGIN.e, cz = m[14] + ORIGIN.n, key = squareOf(m), c = `${Math.floor((m[12] - 836000) / 750)}_${Math.floor((-m[14] - 815000) / 600)}`; if (!bridge) cell.set(c, (cell.get(c) ?? 0) + 1); const seen = tally.get(key) ?? 0; tally.set(key, seen + 1); if (!child || !only.includes(key)) continue;
    let base = 1e9; const all: { t: V[]; img: string; col: number[] | null }[] = []; for (const q of prims) {
      const vs: V[] = []; for (let i = 0; i < q.p.length; i += 3) { const [x, y, z] = [q.p[i], q.p[i + 1], q.p[i + 2]], [a, b, d] = [q.n[i], q.n[i + 1], q.n[i + 2]]; vs.push([m[0] * x + m[4] * y + m[8] * z + cx, m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + cz, m[0] * a + m[4] * b + m[8] * d, m[1] * a + m[5] * b + m[9] * d, m[2] * a + m[6] * b + m[10] * d, q.u[i / 3 * 2] ?? 0, q.u[i / 3 * 2 + 1] ?? 0]); }
      for (const v of vs) base = Math.min(base, v[1]); const img = q.img < 0 || !q.u.length ? '' : `${from}/${id}_${q.img}.webp`; for (let i = 0; i < q.i.length; i += 3) all.push({ t: [vs[q.i[i]], vs[q.i[i + 1]], vs[q.i[i + 2]]], img, col: q.col });
    }
    // A few models stop above the street with nothing underneath, so their walls go on down in plain concrete. What really stands there is not recorded.
    const gap = bridge ? 0 : FLOAT[id] ?? 0; if (gap) for (const { t } of [...all]) for (let i = 0; i < 3; i++) { const a = t[i], b = t[(i + 1) % 3], c = t[(i + 2) % 3]; if (a[1] > base + .3 || b[1] > base + .3 || c[1] < base + 1 || Math.abs(a[4]) > .5) continue; const low = (v: V) => { const o = [...v] as V; o[1] = base - gap - .5; return o; }; all.push({ t: [b, a, low(a)], img: '', col: [.42, .41, .39] }, { t: [b, low(a), low(b)], img: '', col: [.42, .41, .39] }); }
    if (bridge) base = all.reduce((m, q) => Math.max(m, q.t[0][1], q.t[1][1], q.t[2][1]), -1e9); // every part of a footbridge is seen from the street
    const groups = new Map<string, { t: V[][]; col: number[] | null }>(); for (const { t, img, col } of all) { const k = img || `c${JSON.stringify(col)}`, g = groups.get(k) ?? { t: [], col }; g.t.push(t); groups.set(k, g); }
    const l = squares.get(key) ?? []; for (const [k, g] of groups) {
      const img = k[0] === 'c' ? '' : k; let W = 1, H = 1; if (img) { const M = await sharp(img).metadata(); W = M.width!; H = M.height!; sizes.set(img, [W, H]); }
      const tris = !img ? g.t : g.t.flatMap(t => { const y = base + STREET, lo = Math.min(t[0][1], t[1][1], t[2][1]), hi = Math.max(t[0][1], t[1][1], t[2][1]); return lo < y && hi > y && roadNear((t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][2] + t[1][2] + t[2][2]) / 3) ? cutAt(t, y).flat() : [t]; });
      const dens = new Map<V[], number>(); for (const t of tris) { const x = (t[0][0] + t[1][0] + t[2][0]) / 3, z = (t[0][2] + t[1][2] + t[2][2]) / 3, top = Math.max(t[0][1], t[1][1], t[2][1]), flat = Math.abs(t[0][4] + t[1][4] + t[2][4]) / 3 > .8, near = roadNear(x, z); dens.set(t, flat ? (top < base + STREET ? 6 : 1.6) : !near ? 3 : top <= base + STREET + .1 ? 24 : top < base + 30 ? 8 : 4.5); }
      if (!img) { l.push(...pieces(bare(tris, g.col, l), img, W, H, g.col, () => 1)); continue; } const { none, col: grey, rest } = await empty(tris, img, W, H), back = none.length ? bare(none, grey, l) : [];
      l.push(...pieces([...rest, ...back], img, W, H, g.col, t => dens.get(t)!));
    } squares.set(key, l);
  }
  const best = [...cell].sort((a, b) => b[1] - a[1])[0]; if (!best) continue; const [i, j] = best[0].split('_').map(Number), x0 = 836000 + i * 750 - ORIGIN.e, z1 = ORIGIN.n - (815000 + j * 600); cover.push([x0, z1 - 600, x0 + 750, z1]);
}
if (!child) {
  const t0 = Date.now(), full = !only.length; if (full) fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true }); const todo = [...tally].filter(([k]) => full || only.includes(k)).sort((a, b) => b[1] - a[1]).map(t => t[0]), got: Record<string, number> = full ? {} : JSON.parse(fs.readFileSync(`${OUT}/index.json`, 'utf8')).tiles; let bad = 0, was = 0, now = 0;
  await Promise.all(Array.from({ length: 3 }, async () => { while (todo.length) { const k = todo.shift()!; await new Promise<void>(done => execFile('npx', ['tsx', 'scripts/build-buildings.ts', k], { env: { ...process.env, BUILDINGS_SHARD: '1' }, maxBuffer: 1e8 }, (e, out, err) => { const m = /^SHEETS (\d+)$/m.exec(out); if (e || !m) { bad++; console.log(k, 'FAILED', err.slice(0, 400)); } else { got[k] = Number(m[1]); const t = /^TRIANGLES (\d+) (\d+)$/m.exec(out); if (t) { was += Number(t[1]); now += Number(t[2]); } } done(); })); } }));
  fs.writeFileSync('data/raw/roofs.json', JSON.stringify([...roofs])); fs.writeFileSync(`${OUT}/pillars.json`, JSON.stringify([...pillars.values()].flat()));
  fs.writeFileSync(`${OUT}/index.json`, JSON.stringify({ unit: UNIT, block: BLOCK, cover, tiles: got })); const size = fs.readdirSync(OUT).reduce((s, f) => s + fs.statSync(`${OUT}/${f}`).size, 0); console.log(`${count} buildings and footbridges (${flyovers} flyovers left out), ${Object.keys(got).length} squares, ${Object.values(got).reduce((a, b) => a + b, 0)} picture sheets, triangles ${was} to ${now}, ${(size / 1e6).toFixed(1)} MB, ${((Date.now() - t0) / 1000).toFixed(0)} s`, JSON.stringify(got)); process.exit(bad ? 1 : 0);
}
/** Some source photos hold large areas of pure black where nothing was recorded, mostly on dark glass. Those take a plain glass colour. Small dark spots, such as shop interiors, stay as they are. */
function blank(raw: Buffer, M: number, N: number) {
  const C = 16, W = Math.ceil(M / C), H = Math.ceil(N / C), dark = (o: number) => raw[o] < 7 && raw[o + 1] < 7 && raw[o + 2] < 7, full = new Uint8Array(W * H), fill = new Uint8Array(W * H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { let n = 0, t = 0; for (let y = j * C; y < Math.min(N, j * C + C); y += 2) for (let x = i * C; x < Math.min(M, i * C + C); x += 2) { t++; if (dark((y * M + x) * 3)) n++; } full[j * W + i] = n > t * .97 ? 1 : 0; }
  for (let k = 0; k < full.length; k++) if (full[k] === 1) { const q = [k], got = [k]; full[k] = 2; while (q.length) { const c = q.pop()!, x = c % W; for (const n of [x ? c - 1 : -1, x < W - 1 ? c + 1 : -1, c - W, c + W]) if (n >= 0 && n < full.length && full[n] === 1) { full[n] = 2; q.push(n); got.push(n); } } if (got.length < 24) continue; for (const c of got) for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) { const x = c % W + a, y = Math.floor(c / W) + b; if (x >= 0 && x < W && y >= 0 && y < H) fill[y * W + x] = 1; } }
  for (let y = 0; y < N; y++) for (let x = 0; x < M; x++) if (fill[Math.floor(y / C) * W + Math.floor(x / C)]) { const o = (y * M + x) * 3; if (dark(o)) { raw[o] = 66; raw[o + 1] = 76; raw[o + 2] = 84; } }
}
const tiles: Record<string, number> = {}; 
/** Removes corners that change the shape by less than a few centimetres, and pieces too small to notice. Edges may move by the same few centimetres. */
const MS = MS_ as { ready: Promise<void>; simplify(i: Uint32Array, p: Float32Array, stride: number, target: number, error: number, flags: string[]): [Uint32Array, number] }; await MS.ready; let before = 0, after = 0;
function trim(q: Part): boolean {
  before += q.i.length / 3; let A = 0; const P = (k: number) => [q.p[k * 3], q.p[k * 3 + 1], q.p[k * 3 + 2]]; for (let i = 0; i < q.i.length; i += 3) { const a = P(q.i[i]), b = P(q.i[i + 1]), c = P(q.i[i + 2]), r = b.map((v, j) => v - a[j]), s = c.map((v, j) => v - a[j]); A += Math.hypot(r[1] * s[2] - r[2] * s[1], r[2] * s[0] - r[0] * s[2], r[0] * s[1] - r[1] * s[0]) / 2; }
  const lane = map.near(q.p[0], q.p[2], 45)[0], low = Math.min(...q.p.filter((_, j) => j % 3 === 1)), close = roadNear(q.p[0], q.p[2]) && (!lane || low < lane.y + 12); if (A < (close ? .06 : .3)) return false; if (q.i.length > 6) { const [i] = MS.simplify(new Uint32Array(q.i), new Float32Array(q.p.map((v, j) => v - q.p[j % 3])), 3, 0, close ? .05 : .18, ['ErrorAbsolute']); if (i.length && i.length < q.i.length) { const m = new Map<number, number>(), p: number[] = [], n: number[] = [], u: number[] = []; q.i = Array.from(i, k => { let j = m.get(k); if (j === undefined) { j = m.size; m.set(k, j); p.push(...P(k)); n.push(q.n[k * 3], q.n[k * 3 + 1], q.n[k * 3 + 2]); u.push(q.u[k * 2], q.u[k * 2 + 1]); } return j; }); q.p = p; q.n = n; q.u = u; } }
  after += q.i.length / 3; return true;
}
for (const [key, all] of squares) {
  const parts = all.filter(trim);
  const [tx, tz] = key.split('_').map(Number); const sheets: { y: number; rows: { y: number; h: number; x: number }[]; px: Buffer; parts: Part[]; at: number[][] }[] = [];
  // Rows of similar height, tallest first.
  const slot = (w: number, h: number): [number, number, number] => { for (let s = 0; ; s++) { const S = (sheets[s] ??= { y: 0, rows: [], px: Buffer.alloc(SHEET * SHEET * 3, 138), parts: [], at: [] }), r = S.rows.find(r => r.h >= h && r.h <= h * 1.35 + 4 && r.x + w <= SHEET) ?? (S.y + h <= SHEET ? (S.rows.push({ y: S.y, h, x: 0 }), (S.y += h), S.rows[S.rows.length - 1]) : S.rows.find(r => r.h >= h && r.x + w <= SHEET)); if (!r) continue; const x = r.x; r.x += w; return [s, x, r.y]; } };
  const jobs = new Map<string, Part[]>(), pic = new Map<Part, Buffer>(); for (const q of parts) jobs.set(q.img, [...(jobs.get(q.img) ?? []), q]);
  const fit = (d: Buffer, w: number, h: number, W: number, H: number) => sharp(d, { raw: { width: w, height: h, channels: 3 } }).resize(W, H, { fit: 'fill' }).raw().toBuffer();
  for (const [img, l] of jobs) {
    if (!img) { for (const q of l) { const c = (q.col ?? [.7, .7, .68]).map((v: number) => Math.round(255 * v ** (1 / 2.2))); if (q.face) { pic.set(q, concrete(q, c)); continue; } q.w = q.h = 2; pic.set(q, Buffer.from([...c, ...c, ...c, ...c])); } continue; }
    const [M, N] = sizes.get(img)!, raw = await sharp(img).removeAlpha().raw().toBuffer();
    blank(raw, M, N);
    for (let n = 0; n < l.length; n += 64) await Promise.all(l.slice(n, n + 64).map(async q => {
      const L = Math.min(M - 1, Math.floor(q.box[0] * M)), T = Math.min(N - 1, Math.floor(q.box[1] * N)), R = Math.max(L + 1, Math.ceil(q.box[2] * M)), B = Math.max(T + 1, Math.ceil(q.box[3] * N)), w = R - L, h = B - T; q.box = [L / M, T / N, R / M, B / N]; const c = Buffer.allocUnsafe(w * h * 3); for (let j = 0; j < h; j++) raw.copy(c, j * w * 3, ((T + j) * M + L) * 3, ((T + j) * M + R) * 3);
      let d = w === q.w && h === q.h ? c : await fit(c, w, h, q.w, q.h); // Many source photos are soft: halve the piece while that loses next to nothing.
      while (q.w > 12 && q.h > 12) { const W = q.w >> 1, H = q.h >> 1, s = await fit(d, q.w, q.h, W, H), back = await fit(s, W, H, q.w, q.h); let e = 0; for (let i = 0; i < d.length; i++) e += (d[i] - back[i]) ** 2; if (Math.sqrt(e / d.length) > 3.4) break; d = s; q.w = W; q.h = H; } pic.set(q, d); }));
  }
  parts.sort((a, b) => b.h - a.h || b.w - a.w); for (const q of parts) { const [s, x, y] = slot(q.w + PAD * 2, q.h + PAD * 2), d = pic.get(q)!, S = sheets[s].px; sheets[s].parts.push(q); sheets[s].at.push([x + PAD, y + PAD, q.w, q.h]); for (let j = 0; j < q.h + PAD * 2; j++) { const v = Math.max(0, Math.min(q.h - 1, j - PAD)); for (let i = 0; i < q.w + PAD * 2; i++) { const u = Math.max(0, Math.min(q.w - 1, i - PAD)), o = ((y + j) * SHEET + x + i) * 3, f = (v * q.w + u) * 3; S[o] = d[f]; S[o + 1] = d[f + 1]; S[o + 2] = d[f + 2]; } } }
  const shapes: Parameters<typeof pack>[0] = [];
  for (const [k, S] of sheets.entries()) {
    const f = `${OUT}/${key}_${k}.webp`; const used = Math.max(...S.rows.map(r => r.y + r.h)), TALL = Math.max(256, 2 ** Math.ceil(Math.log2(used))); await sharp(S.px.subarray(0, SHEET * TALL * 3), { raw: { width: SHEET, height: TALL, channels: 3 } }).webp({ quality: 74, effort: 4 }).toFile(f);
    const P: number[] = [], N: number[] = [], U: number[] = [], I: number[] = []; S.parts.forEach((q, a) => { const o = P.length / 4, [x, y, w, hh] = S.at[a], [l, t, r, b] = q.box; for (let i = 0; i < q.p.length / 3; i++) { P.push(Math.round((q.p[i * 3] - tx * BLOCK) / UNIT), Math.round(q.p[i * 3 + 1] / UNIT), Math.round((q.p[i * 3 + 2] - tz * BLOCK) / UNIT), 0); N.push(...[0, 1, 2].map(j => Math.round(Math.max(-1, Math.min(1, q.n[i * 3 + j])) * 127)), 0); const real = q.img || q.face, u = real ? (q.u[i * 2] - l) / (r - l) : .5, v = real ? (q.u[i * 2 + 1] - t) / (b - t) : .5; U.push(Math.round((x + Math.max(0, Math.min(1, u)) * w) / SHEET * 65535), Math.round((y + Math.max(0, Math.min(1, v)) * hh) / TALL * 65535)); } for (const i of q.i) I.push(o + i); });
    if (P.some(v => v < -32768 || v > 32767)) throw new Error(`${key}: a building is too far from its square`);
    shapes.push({ P, T: U, I });
  }
  const z = gzipSync(pack(shapes), { level: 9 }); fs.writeFileSync(`${OUT}/${key}.bin`, z); tiles[key] = sheets.length;
}
console.log(`TRIANGLES ${before} ${after}`); console.log(`SHEETS ${Object.values(tiles)[0]}`);
