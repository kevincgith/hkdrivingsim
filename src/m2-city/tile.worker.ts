/** Builds the geometry for one map square off the main thread. */
import { get } from './store'; import { prints } from './prints'; import { gaps } from './gaps';
import { streets, type Atlas, type Shape, type StreetFile } from './streets'; import { dig, hill, sweep, ramp, squeeze, tunnel } from './tunnel'; import type { BoardFile } from './boards';
import { ShapeUtils, Vector2 } from 'three';
import { RoadMap, loadRoads, loadSpans } from '../m1-data/graph';
import { TILE, TERRAIN_STEP } from '../config/areas';
import { Heights } from '../m1-data/height'; import { inRing } from '../config/geo';

let map: RoadMap, base = '', cover: number[][] = [], real = new Set<string>(), shapes: Record<string, Shape> = {}, atlas: Atlas = {}, faces: Record<string, BoardFile> = {}; const byTile = new Map<string, number[]>(), nodeTile = new Map<string, number[]>(); let stops: number[] = [];
const HOLE = -32768, SEA = -60, LIN = Array.from({ length: 256 }, (_, i) => Math.round(255 * (i / 255) ** 2.2));
export class Buf {
  p: number[] = []; n: number[] = []; c: number[] = []; u: number[] = []; i: number[] = [];
  v(x: number, y: number, z: number, nx: number, ny: number, nz: number, c: number[], u = 0, v = 0) { this.p.push(x, y, z); this.n.push(nx * 127, ny * 127, nz * 127); this.c.push(LIN[c[0] | 0], LIN[c[1] | 0], LIN[c[2] | 0]); this.u.push(u, v); return this.p.length / 3 - 1; }
  /** Textures lie flat over the map, or run up the face for upright surfaces. */
  quad(a: number[], b: number[], c: number[], d: number[], n: number[], col: number[], k = .25) { const flat = Math.abs(n[1]) > .5; let i = 0; for (const p of [a, b, c, d]) i = this.v(p[0], p[1], p[2], n[0], n[1], n[2], col, flat ? p[0] * k : (p[0] + p[2]) * k, flat ? p[2] * k : p[1] * k); i -= 3; this.i.push(i, i + 1, i + 2, i, i + 2, i + 3); }
  out() { return { p: new Float32Array(this.p), n: new Int8Array(this.n), c: new Uint8Array(this.c), u: new Float32Array(this.u), i: new Uint32Array(this.i), s: new Float32Array() }; }
}
export type Mesh = ReturnType<Buf['out']>;
/** Sorts the triangles into 4 blocks of 250 m, so blocks out of sight are not drawn. `s` holds, for each block in use, where it starts, how long it is, and the ball around it. */
export function blocks(m: Mesh, x0: number, z0: number): Mesh {
  const B = 2, W = TILE / B, T = m.i.length / 3, at = new Uint8Array(T), n = new Uint32Array(B * B + 1), q = (v: number) => Math.max(0, Math.min(B - 1, Math.floor(v / W)));
  for (let t = 0; t < T; t++) { const a = m.i[t * 3] * 3, b = m.i[t * 3 + 1] * 3, c = m.i[t * 3 + 2] * 3; at[t] = q((m.p[a] + m.p[b] + m.p[c]) / 3 - x0) + B * q((m.p[a + 2] + m.p[b + 2] + m.p[c + 2]) / 3 - z0); n[at[t] + 1]++; }
  for (let k = 0; k < B * B; k++) n[k + 1] += n[k]; const to = n.slice(), i = new Uint32Array(m.i.length), s: number[] = []; for (let t = 0; t < T; t++) { const o = to[at[t]]++ * 3; i[o] = m.i[t * 3]; i[o + 1] = m.i[t * 3 + 1]; i[o + 2] = m.i[t * 3 + 2]; }
  for (let k = 0; k < B * B; k++) { if (n[k] === n[k + 1]) continue; const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let j = n[k] * 3; j < n[k + 1] * 3; j++) for (let d = 0; d < 3; d++) { const v = m.p[i[j] * 3 + d]; if (v < lo[d]) lo[d] = v; if (v > hi[d]) hi[d] = v; } s.push(n[k] * 3, (n[k + 1] - n[k]) * 3, ...lo.map((v, d) => (v + hi[d]) / 2), Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2); }
  return { ...m, i, s: new Float32Array(s) };
}
const ASPHALT = [120, 122, 125], KERB = [196, 194, 188], PAVE = [186, 180, 172], DECK = [164, 164, 160], WORN = [126, 122, 117], GRIME = [108, 104, 98], PATCH = [115, 112, 108], GAP = [44, 45, 46], BARE = [176, 174, 167], CAPPED = [190, 188, 181], SHADY = [138, 137, 133], RAIL = [150, 154, 157], CEIL = [120, 122, 122], WHITE = [236, 238, 236], YELLOW = [240, 190, 40];

/** Unmarked ground this steep is taken to be hillside, not paved land. A guess, noted in DECISIONS.md. */
const STEEP = 2, ROCKY = 13, SEAWALL = [168, 164, 156];
function terrain(hs: Int16Array, cv: Uint8Array, N: number, x0: number, z0: number, st: number) {
  const b = new Buf(), M = (N - 1) / st + 1, g = (i: number, j: number) => { const v = hs[Math.max(0, Math.min(N - 1, j)) * N + Math.max(0, Math.min(N - 1, i))]; return v === HOLE ? NaN : v === SEA ? 1.05 : v / 20; };
  // Pavers, green, pitch, sea, yard, sprayed-concrete slope, lawn, fresh water. Tones are blended with the cells around, so no edge follows the 5 m grid.
  const COL = [[186, 180, 172], [98, 128, 82], [112, 146, 96], [84, 96, 98], [150, 151, 149], [158, 158, 151], [116, 148, 92], [62, 88, 90]], kind = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let k = cv[j * N + i]; if (k === 7) k = 3; if (k === 8) k = 7; if (!k || k === 4) { const m = Math.hypot((g(i + 1, j) - g(i - 1, j)) || 0, (g(i, j + 1) - g(i, j - 1)) || 0); if (m > ROCKY) k = 5; else if (m > STEEP) k = 1; } kind[j * N + i] = k; }
  // The shore follows the 5 m grid in steps, so its corners are eased towards each other. Points on the edge of the square stay put, to meet the next square.
  const sx = new Float32Array(N * N), sz = new Float32Array(N * N), shore: number[] = []; for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { const k = j * N + i; if (hs[k] === SEA && [1, -1, N, -N, N + 1, N - 1, 1 - N, -N - 1].some(o => hs[k + o] !== SEA && hs[k + o] !== HOLE)) shore.push(k); }
  if (st === 1 && shore.length) { const on = new Set(shore); for (let r = 0; r < 4; r++) { const nx: number[] = [], nz: number[] = []; for (const k of shore) { let x = 0, z = 0, n = 0; for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const o = k + q * N + p; if (!on.has(o)) continue; x += p + sx[o]; z += q + sz[o]; n++; } const f = n > 1 ? .7 : 0; nx.push(sx[k] * (1 - f) + (n ? x / n : 0) * f); nz.push(sz[k] * (1 - f) + (n ? z / n : 0) * f); } shore.forEach((k, i) => { sx[k] = Math.max(-.45, Math.min(.45, nx[i])); sz[k] = Math.max(-.45, Math.min(.45, nz[i])); }); } }
  // Most of the shore is a quay: low, level land runs flat to the water's edge and ends in an upright wall. Beaches and steep shores keep their slope. The survey says which shores are sea walls (code 7); elsewhere low, level paved land counts too.
  const quay = new Map<number, number>(); if (st === 1) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i; if (hs[k] !== SEA) continue; let lo = 1e9, hi = -1e9, t = 0, n = 0, c = 0; for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { const I = i + p, J = j + q; if (I < 0 || J < 0 || I >= N || J >= N) continue; const v = hs[J * N + I]; if (v === SEA || v === HOLE) continue; lo = Math.min(lo, v / 20); hi = Math.max(hi, v / 20); t += v / 20; n++; c = kind[J * N + I]; } if (n && (cv[k] === 7 || (lo > 1.5 && hi < 8 && hi - lo < 2 && !c))) { quay.set(k, t / n); kind[k] = c === 1 && hi - lo > 1 ? 1 : c === 5 ? 0 : c; } }
  for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
    const I = i * st, J = j * st, y = quay.get(J * N + I) ?? g(I, J), dx = (g(I + 1, J) - g(I - 1, J)) || 0, dz = (g(I, J + 1) - g(I, J - 1)) || 0, l = Math.hypot(dx, 2 * TERRAIN_STEP, dz), s = .95 + ((I * 7 + J * 13) % 11) / 110; let r = 0, e = 0, u = 0, w = 0;
    for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { const c = COL[kind[Math.max(0, Math.min(N - 1, J + q)) * N + Math.max(0, Math.min(N - 1, I + p))]], f = (2 - Math.abs(p)) * (2 - Math.abs(q)); r += c[0] * f; e += c[1] * f; u += c[2] * f; w += f; }
    b.v(x0 + (I + sx[J * N + I]) * TERRAIN_STEP, (isNaN(y) ? 0 : y) - (st > 1 ? .5 : 0), z0 + (J + sz[J * N + I]) * TERRAIN_STEP, -dx / l, 2 * TERRAIN_STEP / l, -dz / l, [r / w * s, e / w * s, u / w * s], (x0 + I * TERRAIN_STEP) / 9, (z0 + J * TERRAIN_STEP) / 9);
  }
  const walls: [number, number][] = []; for (let j = 0; j < M - 1; j++) for (let i = 0; i < M - 1; i++) { let hole = false, sea = true; for (let q = 0; q <= st && !hole; q++) for (let r = 0; r <= st; r++) { const v = hs[(j * st + q) * N + i * st + r]; if (v === HOLE) { hole = true; break; } if (v !== SEA) sea = false; } if (hole || sea) continue; const a = j * M + i, h = (p: number, q: number) => g((i + p) * st, (j + q) * st);
    if (quay.size) for (const [p, q, r, t] of [[0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 0, 0]]) { const u = (j + q) * N + i + p, v = (j + t) * N + i + r; if (!quay.has(u) || !quay.has(v)) continue; const bi = i + (p + r === 2 ? 1 : p + r === 0 ? -1 : 0), bj = j + (q + t === 2 ? 1 : q + t === 0 ? -1 : 0), dry = (I: number, J: number) => I >= 0 && J >= 0 && I < N - 1 && J < N - 1 && [0, 1, N, N + 1].some(o => hs[J * N + I + o] !== SEA); if (!dry(bi, bj)) walls.push([u, v]); }
    // Each cell is split along its flatter diagonal, which keeps ridges and banks from turning into teeth.
    if (Math.abs(h(0, 0) - h(1, 1)) < Math.abs(h(1, 0) - h(0, 1))) b.i.push(a, a + M, a + M + 1, a, a + M + 1, a + 1); else b.i.push(a, a + M, a + 1, a + 1, a + M, a + M + 1); }
  for (const [u, v] of walls) { const P = (k: number, y?: number) => [b.p[k * 3], y ?? b.p[k * 3 + 1], b.p[k * 3 + 2]], a = P(u), c = P(v), l = Math.hypot(c[0] - a[0], c[2] - a[2]) || 1, n = [(c[2] - a[2]) / l, 0, -(c[0] - a[0]) / l]; b.quad(a, c, P(v, -.6), P(u, -.6), n, SEAWALL, .11); const up = (q: number[]) => [q[0], q[1] + .02, q[2]], back = (q: number[]) => [q[0] - n[0] * .7, q[1] + .02, q[2] - n[2] * .7]; b.quad(up(a), back(a), back(c), up(c), [0, 1, 0], SEAWALL, .11); }
  // Neighbouring squares press their edges down differently, so each edge has a short skirt that closes any crack.
  for (const at of [(i: number) => i, (i: number) => (M - 1) * M + i, (i: number) => i * M, (i: number) => i * M + M - 1]) for (let i = 0; i < M - 1; i++) { const a = at(i), c = at(i + 1), ok = (k: number) => { const v = hs[Math.floor(k / M) * st * N + (k % M) * st]; return v !== HOLE && v !== SEA; }; if (!ok(a) || !ok(c)) continue; const e = b.p.length / 3; for (const k of [a, c]) for (const d of [0, 4]) { b.p.push(b.p[k * 3], b.p[k * 3 + 1] - d, b.p[k * 3 + 2]); b.n.push(b.n[k * 3], b.n[k * 3 + 1], b.n[k * 3 + 2]); b.c.push(b.c[k * 3], b.c[k * 3 + 1], b.c[k * 3 + 2]); b.u.push(b.u[k * 2], b.u[k * 2 + 1] + d / 9); } b.i.push(e, e + 1, e + 2, e + 2, e + 1, e + 3, e, e + 2, e + 1, e + 2, e + 3, e + 1); }
  if (st > 1) return b.out();
  // Tunnel mouths are holes in the ground. A dark floor under the road keeps the sea sheet from showing through.
  const gap = (i: number, j: number) => i >= 0 && j >= 0 && i < N - 1 && j < N - 1 && [0, 1, N, N + 1].some(o => hs[j * N + i + o] === HOLE);
  for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) { if (!gap(i, j)) continue; const x = x0 + i * TERRAIN_STEP, z = z0 + j * TERRAIN_STEP, D = TERRAIN_STEP, y = Math.min(0, ...map.near(x + D / 2, z + D / 2, 25).map(q => q.y)) - 1.5, a = b.p.length / 3; for (const [p, q] of [[0, 0], [0, 1], [1, 0], [1, 1]]) b.v(x + p * D, y, z + q * D, 0, 1, 0, [70, 70, 68], 0, 0); b.i.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
    // Ground again over whatever part of the hole the road does not need.
    const full = (p: number, q: number) => { const v = g(i + p, j + q); if (!isNaN(v)) return v; let t = 0, n = 0; for (let r = 1; r < 4 && !n; r++) for (const [c, d] of [[r, 0], [-r, 0], [0, r], [0, -r]]) { const o = g(i + p + c, j + q + d); if (!isNaN(o)) { t = n ? Math.max(t, o) : o; n++; } } return t; }, F = [full(0, 0), full(1, 0), full(0, 1), full(1, 1)], hue = COL[kind[j * N + i]], lie = (p: number, q: number) => (F[0] * (1 - p) + F[1] * p) * (1 - q) + (F[2] * (1 - p) + F[3] * p) * q;
    for (let q = 0; q < 5; q++) for (let p = 0; p < 5; p++) { const X = x + p + .5, Z = z + q + .5, Y = lie(p / 5 + .1, q / 5 + .1); if (map.near(X, Z, 12).some(h => h.d < map.edges[h.e].w / 2 + 1.2 && h.y < Y - .8)) continue; { let lo = 1e9, hi = -1e9; for (const h of map.near(X, Z, 16)) if (map.edges[h.e].st === 0) { lo = Math.min(lo, h.y); hi = Math.max(hi, h.y); } if (hi - lo > 2.5 && Y > lo - .5 && Y < hi - 1.4) continue; } /* between two street levels stands a wall, not a slope */ const e = b.p.length / 3; for (const [c, d] of [[0, 0], [1, 0], [0, 1], [1, 1]]) b.v(x + p + c, lie((p + c) / 5, (q + d) / 5), z + q + d, 0, 1, 0, hue, (x + p + c) / 9, (z + q + d) / 9); b.i.push(e, e + 2, e + 1, e + 1, e + 2, e + 3); }
    // Its sides, except where the road itself passes through.
    for (const [di, dj, p, q, r, t] of [[-1, 0, 0, 0, 0, 1], [1, 0, 1, 1, 1, 0], [0, -1, 1, 0, 0, 0], [0, 1, 0, 1, 1, 1]]) { if (gap(i + di, j + dj) || map.near(x + (p + r) / 2 * D, z + (q + t) / 2 * D, 16).some(h => h.d < map.edges[h.e].w / 2 + 2.5 && map.edges[h.e].st === 2)) continue; const y1 = g(i + p, j + q), y2 = g(i + r, j + t); if (isNaN(y1) || isNaN(y2)) continue; const e = b.p.length / 3; b.v(x + p * D, y1, z + q * D, -di, 0, -dj, [120, 120, 116], 0, 0); b.v(x + r * D, y2, z + t * D, -di, 0, -dj, [120, 120, 116], 0, 0); b.v(x + p * D, y, z + q * D, -di, 0, -dj, [90, 90, 88], 0, 0); b.v(x + r * D, y, z + t * D, -di, 0, -dj, [90, 90, 88], 0, 0); b.i.push(e, e + 1, e + 2, e + 2, e + 1, e + 3, e, e + 2, e + 1, e + 2, e + 3, e + 1); } }
  return b.out();
}

/** Fronts: 0 homes, 1 glass towers, 2 offices, 3 ground-floor shops. The style is a guess from building type and height, not a survey. */
/** Flats, glass, offices, shops, old walk-ups, housing estates. */
export const STYLES = 6;
function buildings(d: Int16Array, x0: number, z0: number, hs: Int16Array, N: number) {
  const level = new Heights(map), ground = (x: number, z: number) => {
    const i = Math.round((x - x0) / TERRAIN_STEP), j = Math.round((z - z0) / TERRAIN_STEP), v = i >= 0 && j >= 0 && i < N && j < N ? hs[j * N + i] : HOLE, soil = v === HOLE || v === SEA ? NaN : v / 20; let far = 1e9; for (const h of map.near(x, z, 38)) { const e = map.edges[h.e]; if (e.st === 0) far = Math.min(far, h.d - e.w / 2); }
    const y = far < 26 ? level.at(x, z) + .12 : NaN; if (isNaN(y)) return soil; return far < 12 || isNaN(soil) ? y : Math.abs(y - soil) < 2.5 ? Math.max(y, soil) : soil; // paving reaches some way back from the kerb at the road's height
  };
  // The other four sets, one for each 250 m block, stand where Lands Department models exist, and are hidden once those have loaded.
  const sets = [0, 1, 2, 3, 4].map(() => Array.from({ length: STYLES }, () => new Buf())); let B = sets[0]; let k = 0, seed = 0;
  const PAL = [[232, 224, 210], [214, 220, 222], [236, 222, 196], [226, 212, 206], [212, 220, 206], [240, 236, 228], [222, 202, 182], [206, 214, 224], [228, 206, 190], [226, 184, 168], [182, 204, 196], [238, 222, 184], [176, 192, 212], [206, 176, 158], [244, 243, 238], [198, 186, 172]], OLD = [[214, 204, 184], [196, 200, 192], [220, 196, 180], [206, 208, 204], [190, 180, 160], [214, 212, 196], [188, 200, 204], [168, 190, 176], [222, 178, 158], [226, 212, 172], [160, 152, 142], [232, 230, 222], [170, 182, 198]], ACCENT = [[176, 112, 92], [104, 138, 150], [190, 168, 134], [128, 146, 122], [150, 132, 124], [96, 110, 134]], TINT = [[214, 228, 236], [196, 214, 220], [222, 230, 226], [186, 204, 222]];
  // Less of the sky is seen from low on a wall, so walls darken towards the street.
  let base = 0; const dusk = (c: number[], y: number) => { const t = Math.max(0, Math.min(1, (y - base) / 34)), k = .8 + .2 * t * (2 - t); return c.map(v => v * k); };
  const wall = (b: Buf, A: Vector2, C: Vector2, y0: number, y1: number, n: number[], lo: number[], hi: number[], u: number, v0: number, v1: number, u0 = 0) => { lo = dusk(lo, y0); hi = dusk(hi, y1); u += u0; const a = b.v(A.x, y0, A.y, n[0], 0, n[1], lo, u0, v0); b.v(C.x, y0, C.y, n[0], 0, n[1], lo, u, v0); b.v(C.x, y1, C.y, n[0], 0, n[1], hi, u, v1); b.v(A.x, y1, A.y, n[0], 0, n[1], hi, u0, v1); b.i.push(a, a + 2, a + 1, a, a + 3, a + 2); };
  // Towers often stand flush with the front of their podium. There the tower's wall starts at the podium's roof, so two walls never share one plane.
  const flush: number[][] = []; for (let j = 0; j < d.length;) { const lo = d[j++] / 10, hi = d[j++] / 10, fl = d[j++], nr = d[j++]; for (let r = 0; r < nr; r++) { const n = d[j++], o = j; j += n * 2; if (fl & 32) for (let i = 0; i < n; i++) { const a = o + i * 2, b = o + ((i + 1) % n) * 2, ax = x0 + d[a] / 10, az = z0 + d[a + 1] / 10, bx = x0 + d[b] / 10, bz = z0 + d[b + 1] / 10, L = Math.hypot(bx - ax, bz - az); if (L > 1) flush.push([ax, az, (bx - ax) / L, (bz - az) / L, L, lo, hi]); } } }
  const podium = (A: Vector2, C: Vector2, lo: number, hi: number) => { let y = lo; for (const [x, z, ux, uz, L, l0, h0] of flush) { if (h0 <= y || h0 >= hi || l0 > lo + 3) continue; if ([A, C].every(p => { const dx = p.x - x, dz = p.y - z, t = dx * ux + dz * uz; return Math.abs(dx * uz - dz * ux) < .16 && t > -.3 && t < L + .3; })) y = h0; } return y; };
  while (k < d.length) {
    const lo = d[k++] / 10, hi = d[k++] / 10, fl = d[k++], nr = d[k++], rings: Vector2[][] = [];
    for (let r = 0; r < nr; r++) { const n = d[k++], q: Vector2[] = []; for (let i = 0; i < n; i++) q.push(new Vector2(x0 + d[k++] / 10, z0 + d[k++] / 10)); if (ShapeUtils.isClockWise(q) !== (r > 0)) q.reverse(); rings.push(q); }
    base = lo; const mx = rings[0].reduce((a, p) => a + p.x, 0) / rings[0].length, mz = rings[0].reduce((a, p) => a + p.y, 0) / rings[0].length; B = sets[cover.some(c => mx > c[0] && mz > c[1] && mx < c[2] && mz < c[3]) ? 1 + (mx - x0 >= TILE / 2 ? 1 : 0) + (mz - z0 >= TILE / 2 ? 2 : 0) : 0];
    seed = Math.floor((seed * 31 + Math.abs(rings[0][0].x * 7 + rings[0][0].y * 13)) % 997); const T = hi - lo, work = (fl & 7) === 1, wide = Math.sqrt(Math.abs(ShapeUtils.area(rings[0]))), low = lo < 45, hall = T < 45 && wide > 75, style = hall && mx < -21500 && mz < -3000 && mz > -8500 ? 1 : hall ? 2 : work && T > 45 && seed % 3 ? 1 : work || (T > 20 && seed % 9 === 0) ? 2 : T > 11 && T < 34 && wide < 34 && low ? 4 : T > 34 && wide > 30 && seed % 5 < 2 ? 5 : 0, pal = style === 1 ? TINT : style === 4 ? OLD : PAL, sh = .88 + (seed % 19) / 100, bay = 2.7 + (seed % 7) * .2, V = (Math.floor(seed / 7) % 8) / 8, two = style === 0 && T > 34 && seed % 5 < 3 ? ACCENT[Math.floor(seed / 5) % ACCENT.length] : null, bare = !!(fl & 64), c = bare ? [212, 211, 206] : pal[seed % pal.length].map(v => Math.min(255, v * sh)), dark = c.map(v => v * .66), roof = [150, 148, 142].map(v => v * sh), b = B[style], shop = low && !bare && T > (fl & 32 ? 7.5 : 11) && !(fl & 16) ? lo + 4.6 : lo; // shops only in the built-up lowlands; a guess
    for (const q of rings) for (let i = 0; i < q.length; i++) {
      const A = q[i], C = q[(i + 1) % q.length], dx = C.x - A.x, dz = C.y - A.y, l = Math.hypot(dx, dz); if (l < .05) continue; const n = [dz / l, -dx / l], plain = bare || T < 5 || l < 1.5, U = Math.max(1, Math.round(l / bay)) / 8, side = two && !bare && l < 7 && i % 2 ? two.map(v => v * sh) : c, start = (seed % 8) / 8;
      // No wall hangs down into a tunnel: over one, it starts above the tunnel's roof.
      const roofs = low || lo < 60 ? Array.from({ length: Math.ceil(l / 4) }, (_, k) => { const t = (k + .5) / Math.ceil(l / 4), y = Math.max(-1e9, ...map.near(A.x + dx * t, A.y + dz * t, 14).filter(h => map.edges[h.e].st === 2 && h.d < map.edges[h.e].w / 2 + 2.2).map(h => h.y + 5.9)); return y > lo && y < lo + 14 ? y : -1e9; }) : [];
      if (roofs.some(y => y > lo)) { const m = roofs.length, P = (t: number) => new Vector2(A.x + dx * t, A.y + dz * t); roofs.forEach((y, k) => { const y0 = Math.min(hi, Math.max(lo, y)); if (hi - y0 > .3) wall(b, P(k / m), P((k + 1) / m), y0, hi, n, c, c, plain ? 0 : U / m, plain ? 0 : V, plain ? 0 : V + Math.max(1, Math.round((hi - y0) / 3.1)) / 8, plain ? 0 : start + U * k / m); }); continue; }
      const floors = Math.max(1, Math.round((hi - shop) / 3.1)), storey = (hi - shop) / floors, over = fl & 32 ? lo : podium(A, C, lo, hi);
      if (over > lo) { wall(b, A, C, over, hi, n, side, side, plain ? 0 : U, plain ? 0 : V + (over - shop) / storey / 8, plain ? 0 : V + floors / 8, plain ? 0 : start); continue; }
      if (shop > lo && !plain) {
        // Each shop starts at the pavement in front of it. Along a slope the fronts step up or down, as they do on real hillside streets.
        const m = Math.max(1, Math.round(l / 4.6)), row = ((seed >> 3) + i) % 2 / 2, P = (t: number) => new Vector2(A.x + dx * t, A.y + dz * t), g = Array.from({ length: m + 1 }, (_, k) => { const y = ground(A.x + dx * k / m + n[0] * .6, A.y + dz * k / m + n[1] * .6); return isNaN(y) || Math.abs(y - lo) > 12 ? lo : y; }), foot = Array.from({ length: m }, (_, k) => Math.min(g[k], g[k + 1])), tops = foot.map(y => Math.min(hi, lo + Math.ceil((y - lo) / 1.2 - .15) * 1.2 + 4.6)), street = map.near((A.x + C.x) / 2, (A.y + C.y) / 2, 24).some(h => { const e = map.edges[h.e], w = h.d - e.w / 2; return e.st === 0 && w > 1.5 && w < 14; });
        for (let k = 0; k < m; k++) { const y = Math.min(tops[k], foot[k] + 4.6), u = ((seed + i * 3 + k) % 8) / 8; wall(B[3], P(k / m), P((k + 1) / m), foot[k] - .1, y, n, [250, 250, 250], [250, 250, 250], 1 / 8, row, row + .5 * Math.min(1, (y - foot[k]) / 4.6), u); if (tops[k] - y > .02) wall(B[0], P(k / m), P((k + 1) / m), y, tops[k], n, side, side, 0, 0, 0); }
        for (let a = 0, e = 1; a < m; a = e++) {
          while (e < m && tops[e] === tops[a]) e++; const top = tops[a], t0 = l * a / m, t1 = l * e / m; if (hi - top > .1) wall(b, P(a / m), P(e / m), top, hi, n, side, side, U * (e - a) / m, V + (top - shop) / storey / 8, V + floors / 8, start + U * a / m);
          // A concrete ledge above the shops on street sides, with air conditioners standing on some. Which blocks have one, and where the units stand, is a guess.
          if (!street || l < 3 || seed % 5 === 0 || hi - top < 1) continue;
          const D = .85 + (seed % 4) * .14, S = B[0], tone = c.map(v => v * .84), at = (t: number, o: number, y: number) => [A.x + dx * t / l + n[0] * o, y, A.y + dz * t / l + n[1] * o], N = [n[0], 0, n[1]], along = [dx / l, 0, dz / l], back = along.map(v => -v), box = (a0: number, a1: number, o0: number, o1: number, y0: number, y1: number, f: number[], u: number[]) => { S.quad(at(a0, o1, y0), at(a0, o1, y1), at(a1, o1, y1), at(a1, o1, y0), N, f, 0); S.quad(at(a0, o0, y1), at(a1, o0, y1), at(a1, o1, y1), at(a0, o1, y1), [0, 1, 0], u, 0); S.quad(at(a0, o0, y0), at(a0, o0, y1), at(a0, o1, y1), at(a0, o1, y0), back, f, 0); S.quad(at(a1, o1, y0), at(a1, o1, y1), at(a1, o0, y1), at(a1, o0, y0), along, f, 0); };
          box(t0, t1, 0, D, top - .12, top + .16, tone, tone.map(v => v * .8)); S.quad(at(t0, 0, top - .12), at(t0, D, top - .12), at(t1, D, top - .12), at(t1, 0, top - .12), [0, -1, 0], tone.map(v => v * .7), 0);
          for (let t = t0 + 1.2, k = 0; t < t1 - 1.2; t += bay, k++) if ((seed * 7 + i * 5 + k * 11) % 17 < 6) { const y = top + .16; box(t - .4, t + .4, .12, .46, y, y + .58, [206, 206, 200], [176, 176, 170]); S.quad(at(t - .33, .47, y + .07), at(t - .33, .47, y + .51), at(t + .13, .47, y + .51), at(t + .13, .47, y + .07), N, [92, 94, 94], 0); S.quad(at(t + .18, .47, y + .09), at(t + .18, .47, y + .49), at(t + .34, .47, y + .49), at(t + .34, .47, y + .09), N, [168, 168, 162], 0); }
        }
        continue;
      }
      if (shop > lo) wall(b, A, C, lo, shop, n, dark, c, 0, 0, 0);
      // The storey the pavement cuts through gets a plain base, so no window is half buried.
      else if (!plain && map.near((A.x + C.x) / 2, (A.y + C.y) / 2, 40).some(h => map.edges[h.e].st === 0 && h.d - map.edges[h.e].w / 2 < 26)) {
        const m = Math.max(1, Math.round(l / 5)), g = Array.from({ length: m + 1 }, (_, k) => ground(A.x + dx * k / m + n[0] * .6, A.y + dz * k / m + n[1] * .6)), P = (t: number) => new Vector2(A.x + dx * t + n[0] * .06, A.y + dz * t + n[1] * .06), tone = c.map(v => v * .74);
        for (let k = 0; k < m; k++) { const y = Math.min(g[k], g[k + 1]), hiest = Math.max(g[k], g[k + 1]); if (isNaN(y) || y - lo < .4 || y - lo > 30) continue; const top = Math.min(hi, lo + Math.ceil((hiest - lo + .5) / storey) * storey); if (top > y) wall(B[0], P(k / m), P((k + 1) / m), y - .1, top, n, tone, tone, 0, 0, 0); }
      }
      wall(b, A, C, shop, hi, n, shop > lo ? side : dark, side, plain ? 0 : U, plain ? 0 : V, plain ? 0 : V + Math.max(1, Math.round((hi - shop) / 3.1)) / 8, plain ? 0 : start);
    }
    const flat = (R: Vector2[][], y: number) => { const f = ShapeUtils.triangulateShape(R[0], R.slice(1)), o = B[0].p.length / 3; for (const q of R) for (const p of q) B[0].v(p.x, y, p.y, 0, 1, 0, roof); for (const t of f) B[0].i.push(o + t[0], o + t[2], o + t[1]); }; flat(rings, hi);
    // Tall blocks get a plain plant room, set well inside the roof.
    if (T > 28 && nr === 1 && !bare) { const q = rings[0], m = q.reduce((a, p) => a.add(p), new Vector2()).divideScalar(q.length), R = q.map(p => new Vector2(m.x + (p.x - m.x) * .38, m.y + (p.y - m.y) * .38)); if (Math.abs(ShapeUtils.area(R)) > 14 && inRing(m.x, m.y, q.map(p => [p.x, p.y])) && R.every(p => inRing(p.x, p.y, q.map(o => [o.x, o.y])))) { const y = hi + 3 + seed % 3; for (let i = 0; i < R.length; i++) { const A = R[i], C = R[(i + 1) % R.length], l = A.distanceTo(C) || 1; wall(B[0], A, C, hi, y, [(C.y - A.y) / l, -(C.x - A.x) / l], c.map(v => v * .8), c.map(v => v * .92), 0, 0, 0); } flat([R], y); } }
  }
  return sets.flat().map(b => b.out());
}

/** Trees in wooded cells, kept off roads and away from recorded trees. Where each one stands is made up; that the area is wooded comes from OpenStreetMap. Six numbers each: place, crown width, height, palm or not. */
/** Even, repeatable noise, so planting shows no rows. */
const rnd = (x: number, z: number, k: number) => { let h = Math.imul(x, 374761393) ^ Math.imul(z, 668265263) ^ Math.imul(k, 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function trees(hs: Int16Array, cv: Uint8Array, N: number, x0: number, z0: number, own: ArrayLike<number>) {
  const near = new Set<number>(), C = 6, id = (x: number, z: number) => Math.floor((x - x0) / C) * 1000 + Math.floor((z - z0) / C); for (let i = 0; i < own.length; i += 6) for (const a of [-C, 0, C]) for (const b of [-C, 0, C]) near.add(id(own[i] + a, own[i + 2] + b));
  const o: number[] = []; for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) { const h = hs[j * N + i], wx = x0 / TERRAIN_STEP + i, wz = z0 / TERRAIN_STEP + j, r = rnd(wx, wz, 1); const wild = cv[j * N + i] === 1 || (!cv[j * N + i] && i > 0 && j > 0 && Math.hypot(hs[j * N + i + 1] - hs[j * N + i - 1], hs[(j + 1) * N + i] - hs[(j - 1) * N + i]) / 20 > STEEP); if (!wild || h === HOLE || r > .3) continue; const x = x0 + i * TERRAIN_STEP + rnd(wx, wz, 2) * 5, z = z0 + j * TERRAIN_STEP + rnd(wx, wz, 3) * 5; if (map.near(x, z, 14).some(q => q.d < map.edges[q.e].w / 2 + 4)) continue; if (near.has(id(x, z))) continue; const s = .75 + rnd(wx, wz, 4) * .8; o.push(x, h / 20 - .4, z, s * 5.8, s * (.85 + rnd(wx, wz, 5) * .32) * 7.2, 0); }
  return new Float32Array(o);
}

type Pt = { x: number; y: number; z: number; rx: number; rz: number; s: number; lo?: number; hi?: number };
/** Points along an edge with a smoothed sideways vector (pointing right when travelling a to b). */
function rail(e: number): Pt[] {
  const E = map.edges[e], n = E.cum.length, o: Pt[] = [];
  for (let i = 0; i < n; i++) { let fx = 0, fz = 0; for (const j of [i, i + 1]) { if (j < 1 || j >= n) continue; const dx = E.pts[j * 3] - E.pts[j * 3 - 3], dz = E.pts[j * 3 + 2] - E.pts[j * 3 - 1], l = Math.hypot(dx, dz) || 1; fx += dx / l; fz += dz / l; } const l = Math.hypot(fx, fz) || 1, m = i && i < n - 1 ? Math.min(1.6, 2 / l) : 1; o.push({ x: E.pts[i * 3], y: E.pts[i * 3 + 1], z: E.pts[i * 3 + 2], rx: -fz / l * m, rz: fx / l * m, s: E.cum[i] }); }
  if (E.st !== 1) return o;
  // The edges of a raised road follow the survey, so long stretches are cut every 6 m.
  const q: Pt[] = [], set = (p: Pt) => { const [lo, hi] = map.deck(e, p.s); p.lo = lo; p.hi = hi; q.push(p); }; for (let i = 0; i < n; i++) { if (i) { const a = o[i - 1], b = o[i], k = Math.ceil((b.s - a.s) / 6.5); for (let j = 1; j < k; j++) { const t = j / k; set({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t, rx: a.rx + (b.rx - a.rx) * t, rz: a.rz + (b.rz - a.rz) * t, s: a.s + (b.s - a.s) * t }); } } set(o[i]); }
  return q;
}
const other = (e: number, x: number, z: number, y: number, pad: number) => map.near(x, z, 9, y, 2).some(h => h.e !== e && map.out(h) < pad);

function roads(key: string, tx: number, tz: number, hs: Int16Array, cv: Uint8Array, N: number, D: StreetFile | null) {
  /** Pillars under flyovers, which the car can hit. */ const piers: number[] = [];
  const s = new Buf(), m = new Buf(), w = new Buf(), x = new Buf(), n = new Buf(), inT = (x: number, z: number) => Math.floor(x / TILE) === tx && Math.floor(z / TILE) === tz, up = [0, 1, 0];
  const ground = (x: number, z: number) => { const v = hs[Math.max(0, Math.min(N - 1, Math.round((z - tz * TILE) / TERRAIN_STEP))) * N + Math.max(0, Math.min(N - 1, Math.round((x - tx * TILE) / TERRAIN_STEP)))]; return v === HOLE ? NaN : v === SEA ? 1.1 : v / 20; };
  const at = (p: Pt, o: number, y = 0) => [p.x + p.rx * o, p.y + y, p.z + p.rz * o];
  const line = (r: Pt[], o: number, w: number, c: number[], f = 0, t = 1e9, dash = 0, gap = 0) => { // ribbon following the road between two distances
    const lerp = (S: number): Pt => { let i = 1; while (i < r.length - 1 && r[i].s < S) i++; const a = r[i - 1], b = r[i], k = Math.max(0, Math.min(1, (S - a.s) / (b.s - a.s || 1))); return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k, rx: a.rx + (b.rx - a.rx) * k, rz: a.rz + (b.rz - a.rz) * k, s: S }; };
    const L = r[r.length - 1].s, T = Math.min(L, t); f = Math.max(0, f); if (T - f < .5) return; const cuts: [number, number][] = []; if (dash) for (let q = f; q + dash <= T; q += dash + gap) cuts.push([q, q + dash]); else cuts.push([f, T]);
    for (const [q0, q1] of cuts) { const P = [lerp(q0), ...r.filter(p => p.s > q0 + .1 && p.s < q1 - .1), lerp(q1)]; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; if (inT((a.x + b.x) / 2, (a.z + b.z) / 2)) m.quad(at(a, o - w / 2, .03), at(a, o + w / 2, .03), at(b, o + w / 2, .03), at(b, o - w / 2, .03), up, c); } }
  };
  // Flyovers: a deck with thin edges over a narrower beam, concrete barriers with a steel rail on the outside, a dirty strip where traffic never drives, and joints across the road. The shapes are typical ones, not measured.
  const conc = new Buf(), metal = new Buf(), side = (P: number[][], uv: [number, number][], n: number[], c: number[]) => { const k = P.map((p, i) => conc.v(p[0], p[1], p[2], n[0], n[1], n[2], c, uv[i][0], uv[i][1]))[0]; conc.i.push(k, k + 1, k + 2, k, k + 2, k + 3); };
  // Where two raised roads part or meet, the wedge between them is paved wherever the survey shows paint on it, and has no barrier across it.
  const wedge = new Set<string>(), spans: number[][] = [], edgesAt = (x: number, z: number) => map.near(x, z, 14).filter(q => map.edges[q.e].st === 1).map(q => ({ ...q, o: map.out(q) })).sort((p, q) => p.o - q.o);
  const between = (x: number, z: number) => { const l = edgesAt(x, z), p = l[0]; if (!p || p.o < .05) return null; const q = l.find(q => q.e !== p.e && Math.abs(q.y - p.y) < 1.3 && p.o + q.o < 11 && (q.x - x) * (p.x - x) + (q.z - z) * (p.z - z) < -.3 * p.d * q.d); return q ? [p, q] : null; };
  if (D) for (const [, lv, , , , l] of D.lines) if (lv) { let X = 0, Z = 0; for (let i = 0; i < l.length; i += 2) { const ax = X, az = Z; X += l[i]; Z += l[i + 1]; if (!i) continue; const L = Math.hypot(X - ax, Z - az) / 100, n = Math.max(1, Math.ceil(L)); for (let k = 0; k <= n; k++) { const x = tx * TILE + (ax + (X - ax) * k / n) / 100, z = tz * TILE + (az + (Z - az) * k / n) / 100, b = between(x, z); if (!b) continue; const [p, q] = b, u = (h: typeof p) => { const t = (h.o + .7) / h.d; return [x + (h.x - x) * t, z + (h.z - z) * t]; }, [a, c] = [u(p), u(q)], m = Math.ceil(Math.hypot(c[0] - a[0], c[1] - a[1]) * 2); spans.push([a[0], a[1], c[0], c[1]]); for (let j = 0; j <= m; j++) wedge.add(`${Math.floor(a[0] + (c[0] - a[0]) * j / m)}_${Math.floor(a[1] + (c[1] - a[1]) * j / m)}`); } } }
  // Small holes between the painted bars are paved too.
  for (let pass = 0; pass < 2; pass++) { const has = (i: number, j: number) => wedge.has(`${i}_${j}`) || (edgesAt(i + .5, j + .5)[0]?.o ?? 9) < .1, add: string[] = []; for (const k of wedge) { const [i, j] = k.split('_').map(Number); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = i + a, v = j + b; if (!wedge.has(`${u}_${v}`) && [1, 2, 3].some(q => has(u + a * q, v + b * q)) && between(u + .5, v + .5)) add.push(`${u}_${v}`); } } add.forEach(k => wedge.add(k)); }
  { const top = (x: number, z: number) => { const l = edgesAt(x, z), p = l[0], q = l.find(q => q.e !== p.e && Math.abs(q.y - p.y) < 1.5); if (!p) return NaN; const a = Math.max(0, p.o), b = q ? Math.max(0, q.o) : 0; return (q && a + b > .01 ? (p.y * b + q.y * a) / (a + b) : p.y) - .03; };
    for (const k of wedge) { const [i, j] = k.split('_').map(Number); if (!inT(i + .5, j + .5)) continue; const y = [top(i, j), top(i + 1, j), top(i + 1, j + 1), top(i, j + 1)]; if (y.some(isNaN) || Math.max(...y) - Math.min(...y) > 1.6) continue; for (const [d, c] of [[0, WORN], [-.5, SHADY]] as const) s.quad([i, y[0] + d, j], [i, y[3] + d, j + 1], [i + 1, y[2] + d, j + 1], [i + 1, y[1] + d, j], up, c); }
    // One straight low wall closes each open end.
    const done: number[][] = []; for (const [ax, az, cx, cz] of spans) { const L = Math.hypot(cx - ax, cz - az), mx = (ax + cx) / 2, mz = (az + cz) / 2; if (L < 3.4 || !inT(mx, mz)) continue; const ux = (cx - ax) / L, uz = (cz - az) / L;
      for (const g of [-1, 1]) { const nx = -uz * g, nz = ux * g, free = (t: number, o: number) => { const x = ax + ux * L * t + nx * o, z = az + uz * L * t + nz * o; return !wedge.has(`${Math.floor(x)}_${Math.floor(z)}`) && !((edgesAt(x, z)[0]?.o ?? 9) < .2); }; if (!free(.5, 1.6) || !free(.5, 3.2) || done.some(d => Math.hypot(d[0] - mx, d[1] - mz) < 5)) continue; done.push([mx, mz]);
        const y0 = top(ax, az), y1 = top(cx, cz); if (isNaN(y0) || isNaN(y1)) continue; const w = (o: number, h: number, t: number) => { const k = t ? 1 - .5 / L : .5 / L; return [ax + (cx - ax) * k + nx * o, (t ? y1 : y0) + h, az + (cz - az) * k + nz * o]; };
        s.quad(w(.8, -.7, 0), w(.8, -.7, 1), w(.8, .84, 1), w(.8, .84, 0), [nx, 0, nz], BARE); s.quad(w(.45, 0, 0), w(.45, 0, 1), w(.6, .84, 1), w(.6, .84, 0), [-nx, .1, -nz], BARE); s.quad(w(.6, .84, 0), w(.6, .84, 1), w(.8, .84, 1), w(.8, .84, 0), up, CAPPED); s.quad(w(-.6, .01, 0), w(-.6, .01, 1), w(.8, .01, 1), w(.8, .01, 0), up, WORN); } } }
  /** Whether the road carries on past this point of a deck's edge. */
  const joined = (e: number, x: number, z: number, y: number, nx: number, nz: number) => other(e, x, z, y, 0) || wedge.has(`${Math.floor(x + nx * .5)}_${Math.floor(z + nz * .5)}`);
  const deckOf = (e: number, E: RoadMap['edges'][number], a: Pt, b: Pt, h: number, rx: number, rz: number) => {
    // Offsets are given as a side and a distance in from its edge, since the edges need not run parallel.
    const off = (p: Pt, g: number, k: number) => (g > 0 ? (p.hi ?? h) - k : (p.lo ?? -h) + k), strip = (g0: number, k0: number, y0: number, g1: number, k1: number, y1: number, c: number[]) => { const o0 = off(a, g0, k0), o1 = off(a, g1, k1), q0 = off(b, g0, k0), q1 = off(b, g1, k1); const l = Math.hypot(o1 - o0, y1 - y0) || 1, n = [rx * (y1 - y0) / l, -(o1 - o0) / l, rz * (y1 - y0) / l], u0 = a.s / 8, u1 = b.s / 8, v0 = (Math.abs(y1 - y0) > .1 ? y0 : o0) / 4, v1 = v0 + l / 4 * Math.sign(Math.abs(y1 - y0) > .1 ? y1 - y0 : o1 - o0); side([at(a, o0, y0), at(b, q0, y0), at(b, q1, y1), at(a, o1, y1)], [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], n, c); };
    const inset = Math.min(1.7, h * .5), ends = [0, 0];
    for (const g of [-1, 1]) {
      const open = ![[a, 0], [b, 0], [a, .5]].some(([p, t]) => { const P = p as Pt, q = t as number, o = off(P, g, 0) * (1 - q) + off(b, g, 0) * q + .2 * g, X = P.x + (b.x - P.x) * q + rx * o, Z = P.z + (b.z - P.z) * q + rz * o; return joined(e, X, Z, P.y, rx * g, rz * g); }); if (!open) continue;
      const z = (k: number, p: Pt = a) => off(p, g, k), zt = (k: number, t: number) => z(k) + (z(k, b) - z(k)) * t, face = (k0: number, y0: number, k1: number, y1: number, c: number[]) => { if (g > 0) strip(g, k0, y0, g, k1, y1, c); else strip(g, k1, y1, g, k0, y0, c); };
      face(.42, .1, .42, 0, BARE); face(.26, .34, .42, .1, BARE); face(.2, .84, .26, .34, BARE); face(0, .84, .2, .84, CAPPED); face(0, -.38, 0, .84, BARE); face(inset * .8, -.62, 0, -.38, SHADY); face(inset, -1.25, inset * .8, -.62, SHADY); ends[g < 0 ? 0 : 1] = inset;
      { const [l, q] = g > 0 ? [.95, .42] : [.42, .95]; s.quad(at(a, z(l), .012), at(a, z(q), .012), at(b, z(q, b), .012), at(b, z(l, b), .012), up, GRIME); }
      // The rail stands only on the outer edge, not on a barrier between two carriageways.
      if (map.near((a.x + b.x) / 2 + rx * (zt(0, .5) + 3 * g), (a.z + b.z) / 2 + rz * (zt(0, .5) + 3 * g), 6, (a.y + b.y) / 2, 2.5).some(q => q.e !== e && map.edges[q.e].st === 1)) continue;
      const n = [rx * g, 0, rz * g]; for (const y of [1.02, 1.22]) { metal.quad(at(a, z(.07), y), at(a, z(.07), y + .07), at(b, z(.07, b), y + .07), at(b, z(.07, b), y), n, RAIL); metal.quad(at(a, z(.13), y + .07), at(a, z(.07), y + .07), at(b, z(.07, b), y + .07), at(b, z(.13, b), y + .07), up, RAIL); }
      for (let S = Math.ceil(a.s / 2.5) * 2.5; S < b.s; S += 2.5) { const t = (S - a.s) / (b.s - a.s || 1), P = (k: number, y: number, f: number) => [a.x + (b.x - a.x) * t + rx * zt(k, t) + rz * f, a.y + (b.y - a.y) * t + y, a.z + (b.z - a.z) * t + rz * zt(k, t) - rx * f]; metal.quad(P(.05, .82, -.05), P(.05, 1.29, -.05), P(.05, 1.29, .05), P(.05, .82, .05), n, RAIL); metal.quad(P(.15, .82, 0), P(.12, 1.29, 0), P(.05, 1.29, 0), P(.05, .82, 0), [rz, 0, -rx], RAIL); }
    }
    strip(-1, ends[0], -1.25, 1, ends[1], -1.25, SHADY); // underside
    for (let S = Math.max(14, Math.ceil((a.s - 14) / 28) * 28 + 14); S < b.s && S < E.len - 8; S += 28) { if (S < a.s) continue; const t = (S - a.s) / (b.s - a.s || 1), lo = off(a, -1, .42) * (1 - t) + off(b, -1, .42) * t, hi = off(a, 1, .42) * (1 - t) + off(b, 1, .42) * t, P = (k: number, f: number) => [a.x + (b.x - a.x) * t + rx * k + rz * f, a.y + (b.y - a.y) * t + .016, a.z + (b.z - a.z) * t + rz * k - rx * f]; s.quad(P(lo, -.32), P(hi, -.32), P(hi, .32), P(lo, .32), up, PATCH); s.quad(P(lo, -.05), P(hi, -.05), P(hi, .05), P(lo, .05).map((v, i) => (i === 1 ? v + .003 : v)), up, GAP); }
  };
  /** A round column with a head that widens to carry the beam. */
  const column = (p: { x: number; y: number; z: number; fx: number; fz: number }, g: number, h: number) => {
    const R = h > 4.5 ? 1.05 : .8, T = p.y - 1.2, n = 14, ring = (y0: number, y1: number) => { let was = -1; for (let i = 0; i <= n; i++) { const t = i / n * Math.PI * 2, c = Math.cos(t), q = Math.sin(t), u = i / n * R * 6.28 / 8, k = conc.v(p.x + c * R, y0, p.z + q * R, c, 0, q, BARE, u, y0 / 4); conc.v(p.x + c * R, y1, p.z + q * R, c, 0, q, BARE, u, y1 / 4); if (was >= 0) conc.i.push(was, was + 1, k + 1, was, k + 1, k); was = k; } }; ring(g - 1, T - .9);
    const w = Math.max(R, h - Math.min(1.7, h * .5)), rx = -p.fz, rz = p.fx, Q = (k: number, y: number, f: number) => [p.x + rx * k + p.fx * f, y, p.z + rz * k + p.fz * f], D = R * .95;
    for (const s of [-1, 1]) side([Q(-R, T - 1.3, D * s), Q(R, T - 1.3, D * s), Q(w, T, D * s), Q(-w, T, D * s)], [[0, 0], [R / 4, 0], [w / 4, .33], [-w / 8, .33]], [p.fx * s, 0, p.fz * s], BARE);
    for (const s of [-1, 1]) side([Q(R * s, T - 1.3, -D), Q(R * s, T - 1.3, D), Q(w * s, T, D), Q(w * s, T, -D)], [[0, 0], [.25, 0], [.25, .4], [0, .4]], [rx * s * .7, -.7, rz * s * .7], SHADY); side([Q(-R, T - 1.3, -D), Q(R, T - 1.3, -D), Q(R, T - 1.3, D), Q(-R, T - 1.3, D)], [[0, 0], [.2, 0], [.2, .3], [0, .3]], [0, -1, 0], SHADY);
  };
  const round = new Set<number>(); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const e of byTile.get(`${tx + i}_${tz + j}`) ?? []) if (map.edges[e].st === 2) round.add(e); const clear = () => { if (round.size) dig(map, round, hs, N, tx * TILE, tz * TILE); }; clear();
  for (const e of byTile.get(key) ?? []) {
    const E = map.edges[e], r = rail(e), h = E.w / 2; if (D && E.st === 0) continue; if (E.st === 2) tunnel(e, r, { map, s, x, ground, inT, other });
    for (let i = 1; i < r.length; i++) {
      const a = r[i - 1], b = r[i]; if (!inT((a.x + b.x) / 2, (a.z + b.z) / 2)) continue; const n1 = [-a.rx, 0, -a.rz], n2 = [a.rx, 0, a.rz], th = E.st === 0 ? 1.6 : 0;
      if (E.st !== 2) s.quad(at(a, a.lo ?? -h), at(a, a.hi ?? h), at(b, b.hi ?? h), at(b, b.lo ?? -h), up, E.st === 1 ? WORN : ASPHALT);
      if (th && E.st === 0) { s.quad(at(a, -h, -th), at(a, -h), at(b, -h), at(b, -h, -th), n1, DECK); s.quad(at(a, h), at(a, h, -th), at(b, h, -th), at(b, h), n2, DECK); }
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, mz = (a.z + b.z) / 2, rx = (a.rx + b.rx) / 2, rz = (a.rz + b.rz) / 2;
      if (E.st === 1) { // a stretch whose edge is only partly open is drawn in short pieces, so the barrier stops at the right place
        const L = b.s - a.s, n = Math.ceil(L / 2), mix = (t: number): Pt => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t, rx: a.rx + (b.rx - a.rx) * t, rz: a.rz + (b.rz - a.rz) * t, s: a.s + L * t, lo: a.lo! + (b.lo! - a.lo!) * t, hi: a.hi! + (b.hi! - a.hi!) * t });
        const mixed = n > 1 && [-1, 1].some(g => { let was: boolean | null = null; for (let k = 0; k <= n; k++) { const p = mix(k / n), o = (g > 0 ? p.hi! : p.lo!) + .2 * g, v = joined(e, p.x + rx * o, p.z + rz * o, p.y, rx * g, rz * g); if (was !== null && v !== was) return true; was = v; } return false; });
        if (mixed) for (let k = 0; k < n; k++) deckOf(e, E, k ? mix(k / n) : a, k < n - 1 ? mix((k + 1) / n) : b, h, rx, rz); else deckOf(e, E, a, b, h, rx, rz); }
      if (E.st === 2) {
        // The tunnel itself is built above. Where the height model has a hole, a lid keeps the sky out.
        const H = 5.4;
        if ([[mx, mz], [a.x, a.z], [b.x, b.z], [a.x + a.rx * (h + 3), a.z + a.rz * (h + 3)], [a.x - a.rx * (h + 3), a.z - a.rz * (h + 3)]].some(p => isNaN(ground(p[0], p[1])))) if (!(ground(mx, mz) < my + 1.5) && !ramp(map, mx, my, mz, h)) { const open = (v: number) => map.at[v].some(o => map.edges[o].st !== 2), n = Math.max(1, Math.ceil((b.s - a.s) / 5)), mix = (t: number): Pt => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t, rx: a.rx + (b.rx - a.rx) * t, rz: a.rz + (b.rz - a.rz) * t, s: a.s + (b.s - a.s) * t });
          for (let k = 0; k < n; k++) { const c = mix(k / n), d = mix((k + 1) / n), y0 = H + .08 - squeeze(map, c, h), y1 = H + .08 - squeeze(map, d, h), v = (c.s < 14 && open(E.a)) || (E.len - d.s < 14 && open(E.b)) ? .7 : 4; /* near a mouth the lid stays behind its frame */ s.quad(at(c, -h - v, y0), at(c, h + v, y0), at(d, h + v, y1), at(d, -h - v, y1), up, DECK); } }
      }
      void mx; void my; void mz;
    }
    // Kerb and pavement beside ground roads in built-up areas. Generic: the data does not record pavements.
    if (E.st === 0) for (let i = 1; i < r.length; i++) { const A = r[i - 1], C = r[i], n = Math.max(1, Math.round((C.s - A.s) / 4)), mix = (k: number): Pt => ({ x: A.x + (C.x - A.x) * k, y: A.y + (C.y - A.y) * k, z: A.z + (C.z - A.z) * k, rx: A.rx + (C.rx - A.rx) * k, rz: A.rz + (C.rz - A.rz) * k, s: 0 });
      for (let q = 0; q < n; q++) { const a = mix(q / n), b = mix((q + 1) / n), c = mix((q + .5) / n); if (!inT(c.x, c.z)) continue; const ci = Math.max(0, Math.min(N - 1, Math.round((c.z - tz * TILE) / TERRAIN_STEP))) * N + Math.max(0, Math.min(N - 1, Math.round((c.x - tx * TILE) / TERRAIN_STEP))); if (cv[ci]) continue;
        for (const g of [-1, 1]) { const W = [2.6, 1.3].find(W => ![a, b, c].some(p => [.15, W].some(o => other(e, p.x + p.rx * (h + o) * g, p.z + p.rz * (h + o) * g, p.y, .1)))); if (!W) continue; const o = h * g, k = (h + .16) * g, f = (h + W) * g, K = .13;
          const [A1, B1] = g > 0 ? [a, b] : [b, a]; // keeps both sides facing up and out
          w.quad(at(A1, o), at(A1, o, K), at(B1, o, K), at(B1, o), [-c.rx * g, 0, -c.rz * g], KERB, .5); w.quad(at(A1, o, K), at(A1, k, K), at(B1, k, K), at(B1, o, K), up, KERB, .5); w.quad(at(A1, k, K), at(A1, f, K), at(B1, f, K), at(B1, k, K), up, PAVE, .5); w.quad(at(A1, f, K), at(A1, f, -.9), at(B1, f, -.9), at(B1, f, K), [c.rx * g, 0, c.rz * g], KERB, .5); } } }
    // The great bridges hang clear of the water: no pillars where a road is more than 48 m above the sea.
    if (E.st === 1) for (let S = 14; S < E.len - 8; S += 28) { const p = map.pose(e * 2, S), [lo, hi] = map.deck(e, S), h = (hi - lo) / 2; p.x -= p.fz * (lo + hi) / 2; p.z += p.fx * (lo + hi) / 2; if (!inT(p.x, p.z)) continue; const g = ground(p.x, p.z); if (isNaN(g) || p.y - g < 4.5 || (g < 1.5 && p.y > 48) || map.near(p.x, p.z, 9).some(q => q.e !== e && q.y < p.y - 2 && q.d < map.edges[q.e].w / 2 + 1)) continue; const c = 0.8; { const q = [[-c, -c], [c, -c], [c, c], [-c, c]]; for (let i = 0; i < 4; i++) piers.push(p.x + q[i][0], p.z + q[i][1], p.x + q[(i + 1) % 4][0], p.z + q[(i + 1) % 4][1], g - 1, p.y - 1.1); } column(p, g, h); }
    // Markings that the data supports: a divider between opposite directions, recorded lanes, direction arrows and no-stopping lines.
    if (D && E.st === 1) continue; const trim = Math.min(E.len * .3, h + 1.5);
    if (!E.ow && E.len > 12) line(r, 0, .14, WHITE, trim, E.len - trim, 2, 4);
    if (E.ln && E.len > 15) { const lw = E.w / E.ln, per = E.ow ? E.ln : 0; for (let k = 1; k < per; k++) line(r, -h + lw * k, .12, WHITE, trim, E.len - trim, 1.5, 4.5); if (!E.ow && E.ln % 2 === 0) for (let k = 1; k < E.ln; k++) if (k !== E.ln / 2) line(r, -h + lw * k, .12, WHITE, trim, E.len - trim, 1.5, 4.5); }
    for (const q of map.nsrOf.get(e) ?? []) { const f = Math.max(q.f, Math.min(h, E.len * .2)), t = Math.min(q.t, E.len - Math.min(h, E.len * .2)); line(r, (h - .35) * q.s, .11, YELLOW, f, t); if (q.tz === 1) line(r, (h - .62) * q.s, .11, YELLOW, f, t); }
    if (E.len > 25) for (let S = Math.min(18, E.len / 2); S < E.len; S += 60) for (const d of E.ow ? [e * 2] : [e * 2, e * 2 + 1]) { const p = map.lanePose(d, S); if (!inT(p.x, p.z)) continue; const X = (f: number, o: number) => [p.x + p.fx * f - p.fz * o, p.y + p.slope * f + .035, p.z + p.fz * f + p.fx * o]; m.quad(X(-1.5, -.09), X(-1.5, .09), X(.6, .09), X(.6, -.09), up, WHITE); m.quad(X(.6, -.42), X(.6, .42), X(1.9, .02), X(1.9, -.02), up, WHITE); }
  }
  for (const v of nodeTile.get(key) ?? []) { const l = map.at[v]; if (!l.length || (D && l.every(i => map.edges[i].st === 0))) continue; const R = Math.max(...l.map(i => map.edges[i].w)) / 2, p = map.pose(map.outgoing(v)[0], 0), c = s.v(p.x, p.y - .015, p.z, 0, 1, 0, ASPHALT, p.x * .25, p.z * .25); for (let k = 0; k <= 12; k++) { const a = k / 12 * Math.PI * 2; s.v(p.x + Math.cos(a) * R, p.y - .015, p.z + Math.sin(a) * R, 0, 1, 0, ASPHALT, (p.x + Math.cos(a) * R) * .25, (p.z + Math.sin(a) * R) * .25); if (k) s.i.push(c, c + k + 1, c + k); }
  }
  // Fill thin gaps between roads with concrete. Cells reach under the roads beside them, so their square edges stay hidden.
  // Side-by-side roads can be at different heights on a hill, so the filling slopes from one edge to the other.
  const top = (x: number, z: number) => { let y = 0, w = 0; for (const h of map.near(x, z, 12)) { const E = map.edges[h.e]; if (E.st !== 0) continue; const d = h.d - E.w / 2; if (d < .05) return h.y - .02; const k = 1 / d ** 2; y += h.y * k; w += k; } return w ? y / w - .02 : NaN; };
  const patch = (x: number, z: number, w: number) => [[x, z], [x, z + w], [x + w, z + w], [x + w, z]].map(([a, b]) => [a, top(a, b), b]), range = (P: number[][]) => Math.max(...P.map(p => p[1])) - Math.min(...P.map(p => p[1]));
  const paved = (x: number, z: number) => map.near(x, z, 9).some(h => map.edges[h.e].st === 0 && h.d < map.edges[h.e].w / 2 - .1);
  if (!D) for (const [x, z] of gaps(map, byTile.get(key) ?? [], tx * TILE, tz * TILE, TILE)) {
    const P = patch(x - .5, z - .5, 2), r = range(P); if (!(r < 4)) continue; if (r < .06) { s.quad(P[0], P[1], P[2], P[3], up, DECK); continue; }
    // On a slope, small pieces that stop at the road edge, so the bank never lies over the lower road.
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const u = x + i * .25, v = z + j * .25; if (paved(u + .125, v + .125)) continue; const Q = patch(u - .06, v - .06, .37); s.quad(Q[0], Q[1], Q[2], Q[3], up, DECK); }
  }
  const f = new Buf(), g = metal, q = new Buf(), l0 = new Buf(), l1 = new Buf(), { tr, sig, bays, foot, solid } = D ? streets(D, shapes, atlas, stops, map, tx, tz, hs, cv, N, { c: conc, s, w, m, f, g, q, n, l0, l1 }, faces[key], (x, z) => { const l = edgesAt(x, z)[0]; return !l || l.o < .3 || wedge.has(`${Math.floor(x)}_${Math.floor(z)}`); }) : { tr: new Float32Array(), sig: new Float32Array(), bays: new Float32Array(), foot: new Float32Array(), solid: [] as number[] };
  clear(); /* the street builder levels the land once more */ if (round.size) hill(map, w, hs, N, tx * TILE, tz * TILE, (i, j) => cv[j * N + i] > 0);
  return { c: conc.out(), r: s.out(), m: m.out(), w: w.out(), x: x.out(), n: n.out(), f: f.out(), g: g.out(), q: q.out(), l0: l0.out(), l1: l1.out(), tr, sig, bays, foot, solid: solid.concat(piers) };
}

/** Where tarmac (1) and raised pavement (2) are drawn, on a grid of 1 m. */
function paving(D: StreetFile | null) {
  const n = TILE, m = new Uint8Array(n * n); if (!D) return m;
  const fill = (ps: number[][][] | undefined, v: number) => { for (const p of ps ?? []) { const R = p.map(l => { const r: number[] = []; let a = 0, b = 0; for (let i = 0; i < l.length; i += 2) { a += l[i]; b += l[i + 1]; r.push(a / 100, b / 100); } return r; }); let lo = n, hi = 0; for (let i = 1; i < (R[0]?.length ?? 0); i += 2) { lo = Math.min(lo, R[0][i]); hi = Math.max(hi, R[0][i]); }
    for (let j = Math.max(0, Math.floor(lo)); j <= Math.min(n - 1, hi); j++) { const z = j + .5, c: number[] = []; for (const r of R) for (let i = 0, q = r.length - 2; i < r.length; q = i, i += 2) if (r[i + 1] > z !== r[q + 1] > z) c.push(r[i] + (z - r[i + 1]) / (r[q + 1] - r[i + 1]) * (r[q] - r[i])); c.sort((a, b) => a - b); for (let k = 0; k + 1 < c.length; k += 2) for (let i = Math.max(0, Math.ceil(c[k] - .5)); i <= Math.min(n - 1, c[k + 1] - .5); i++) m[j * n + i] = v; } } };
  fill(D.walkFill ?? D.walk, 2); fill(D.med, 2); fill(D.strip, 2); fill(D.roadFill ?? D.road, 1); return m;
}
/** Outer walls of the buildings, for the car to run into. Left open where a road or its tarmac passes through. */
function walls(d: Int16Array, x0: number, z0: number, pave: Uint8Array) {
  const o: number[] = []; let k = 0; const through = (x: number, z: number) => { const i = Math.floor(x - x0), j = Math.floor(z - z0); return (i >= 0 && j >= 0 && i < TILE && j < TILE && pave[j * TILE + i] === 1) || map.near(x, z, 14).some(h => h.d < map.edges[h.e].w / 2 + .3); };
  while (k < d.length) { const lo = d[k++] / 10, hi = d[k++] / 10; k++; const nr = d[k++]; for (let r = 0; r < nr; r++) { const n = d[k++], q: number[][] = []; for (let i = 0; i < n; i++) q.push([x0 + d[k++] / 10, z0 + d[k++] / 10]); if (r) continue;
    for (let i = 0; i < n; i++) { const a = q[i], b = q[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < .05) continue; const m = Math.ceil(L / 2.5); let s = -1; for (let t = 0; t <= m; t++) { const open = t < m && !through(a[0] + (b[0] - a[0]) * (t + .5) / m, a[1] + (b[1] - a[1]) * (t + .5) / m); if (open && s < 0) s = t; else if (!open && s >= 0) { o.push(a[0] + (b[0] - a[0]) * s / m, a[1] + (b[1] - a[1]) * s / m, a[0] + (b[0] - a[0]) * t / m, a[1] + (b[1] - a[1]) * t / m, lo - 2, hi); s = -1; } } } } }
  return o;
}

self.onmessage = async (ev: MessageEvent) => {
  const q = ev.data;
  if (q.init) {
    base = q.init; map = await loadRoads(base + 'roads.bin'); map.decks = await loadSpans(base + 'decks.bin').catch(() => ({})); cover = await get(base + 'b/index.json').then(r => (r.ok ? r.json() : { cover: [] })).then(i => i.cover).catch(() => []);
    const js = (u: string) => get(base + u).then(r => (r.ok ? (u.endsWith('.bin') ? new Response(r.body!.pipeThrough(new DecompressionStream('gzip'))) : r).json() : null)).catch(() => null), [ix, sy, at] = await Promise.all([js('s/index.json'), js('s/sym.bin'), js('s/signs.json')]); faces = await js('s/boards.bin') ?? {}; if (ix && sy) { stops = await js('s/stops.json') ?? []; real = new Set(ix); shapes = sy; atlas = at ?? {}; } const add = (m: Map<string, number[]>, k: string, v: number) => { const l = m.get(k); if (!l) m.set(k, [v]); else if (l[l.length - 1] !== v && !l.includes(v)) l.push(v); };
    for (const e of map.edges) for (let i = 1; i < e.cum.length; i++) add(byTile, `${Math.floor((e.pts[i * 3] + e.pts[i * 3 - 3]) / 2 / TILE)}_${Math.floor((e.pts[i * 3 + 2] + e.pts[i * 3 - 1]) / 2 / TILE)}`, e.i);
    map.nodes.forEach((p, i) => add(nodeTile, `${Math.floor(p[0] / TILE)}_${Math.floor(p[1] / TILE)}`, i)); postMessage({ ready: true }); return;
  }
  try {
    const r = await get(`${base}t/${q.key}.bin`); if (!r.ok) throw new Error(String(r.status)); const b = await new Response(r.body!.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const [N, L] = new Int32Array(b, 0, 2), hs = new Int16Array(b, 8, N * N), bd = new Int16Array(b.slice(8 + N * N * 2, 8 + N * N * 2 + L * 2)), land = new Uint8Array(b, 8 + N * N * 2 + L * 2, N * N), cv = land.map(v => (v === 4 ? 0 : v)) /* only the ground colour tells yards from paving */, [tx, tz] = q.key.split('_').map(Number);
    const D: StreetFile | null = real.has(q.key) ? await get(`${base}s/${q.key}.bin`).then(r => { if (!r.ok) throw new Error(`streets ${r.status}`); return new Response(r.body!.pipeThrough(new DecompressionStream('gzip'))).json(); }) : null, { tr: own, solid: posts, ...st } = roads(q.key, tx, tz, hs, cv, N, D), wild = trees(hs, cv, N, tx * TILE, tz * TILE, own), tr0 = new Float32Array(own.length + wild.length); tr0.set(own); tr0.set(wild, own.length); const blds = Object.fromEntries(buildings(bd, tx * TILE, tz * TILE, hs, N).map((m, i) => ['b' + i, m])); const o: Record<string, Mesh | Int16Array | Float32Array> = { t: terrain(hs, land, N, tx * TILE, tz * TILE, 1), t2: terrain(hs, land, N, tx * TILE, tz * TILE, 4), ...blds, ...st, tr: tr0, hs: hs.slice() }; const pave = paving(D); o.pave = pave as any; o.fp = prints(bd, tx * TILE, tz * TILE); o.solid = new Float32Array(posts.concat(walls(bd, tx * TILE, tz * TILE, pave)));
    if (map.edges.some(e => e.st === 2 && (byTile.get(q.key) ?? []).includes(e.i))) { const t = o.t as Mesh; t.i = sweep(map, t.p, t.i); }
    for (const k of ['t', 'm', 'w', 'r', 'c', 'x', 'f', 'g']) o[k] = blocks(o[k] as Mesh, tx * TILE, tz * TILE);
    const tr: ArrayBuffer[] = []; for (const v of Object.values(o)) if (v instanceof Int16Array || v instanceof Float32Array || (v as any) instanceof Uint8Array) tr.push((v as Float32Array).buffer as ArrayBuffer); else for (const a of Object.values(v)) tr.push(a.buffer as ArrayBuffer);
    (postMessage as any)({ key: q.key, ...o }, tr);
  } catch (e) { postMessage({ key: q.key, error: String(e) }); }
};
