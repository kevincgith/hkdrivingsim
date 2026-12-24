/** Builds the geometry for one map square off the main thread. */
import { gaps } from './gaps';
import { ShapeUtils, Vector2 } from 'three';
import { RoadMap, loadRoads } from '../m1-data/graph';
import { TILE, TERRAIN_STEP } from '../config/areas';

let map: RoadMap, base = ''; const byTile = new Map<string, number[]>(), nodeTile = new Map<string, number[]>();
const HOLE = -32768, LIN = Array.from({ length: 256 }, (_, i) => Math.round(255 * (i / 255) ** 2.2));
class Buf {
  p: number[] = []; n: number[] = []; c: number[] = []; u: number[] = []; i: number[] = [];
  v(x: number, y: number, z: number, nx: number, ny: number, nz: number, c: number[], u = 0, v = 0) { this.p.push(x, y, z); this.n.push(nx * 127, ny * 127, nz * 127); this.c.push(LIN[c[0] | 0], LIN[c[1] | 0], LIN[c[2] | 0]); this.u.push(u, v); return this.p.length / 3 - 1; }
  quad(a: number[], b: number[], c: number[], d: number[], n: number[], col: number[]) { const i = this.v(a[0], a[1], a[2], n[0], n[1], n[2], col); this.v(b[0], b[1], b[2], n[0], n[1], n[2], col); this.v(c[0], c[1], c[2], n[0], n[1], n[2], col); this.v(d[0], d[1], d[2], n[0], n[1], n[2], col); this.i.push(i, i + 1, i + 2, i, i + 2, i + 3); }
  out() { return { p: new Float32Array(this.p), n: new Int8Array(this.n), c: new Uint8Array(this.c), u: new Float32Array(this.u), i: new Uint32Array(this.i) }; }
}
export type Mesh = ReturnType<Buf['out']>;
const ASPHALT = [62, 66, 72], DECK = [150, 152, 150], WALL = [196, 192, 180], CEIL = [120, 122, 122], WHITE = [236, 238, 236], YELLOW = [240, 190, 40];

function terrain(hs: Int16Array, cv: Uint8Array, N: number, x0: number, z0: number, st: number) {
  const b = new Buf(), M = (N - 1) / st + 1, g = (i: number, j: number) => { const v = hs[Math.max(0, Math.min(N - 1, j)) * N + Math.max(0, Math.min(N - 1, i))]; return v === HOLE ? NaN : v / 20; };
  const COL = [[158, 156, 150], [98, 128, 82], [112, 146, 96], [84, 96, 98]];
  for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
    const I = i * st, J = j * st, y = g(I, J), dx = (g(I + 1, J) - g(I - 1, J)) || 0, dz = (g(I, J + 1) - g(I, J - 1)) || 0, l = Math.hypot(dx, 2 * TERRAIN_STEP, dz);
    let k = cv[J * N + I]; if (!k && Math.hypot(dx, dz) > 9) k = 1; const c = COL[k], s = .95 + ((I * 7 + J * 13) % 11) / 110;
    b.v(x0 + I * TERRAIN_STEP, (isNaN(y) ? 0 : y) - (st > 1 ? .5 : 0), z0 + J * TERRAIN_STEP, -dx / l, 2 * TERRAIN_STEP / l, -dz / l, [c[0] * s, c[1] * s, c[2] * s]);
  }
  for (let j = 0; j < M - 1; j++) for (let i = 0; i < M - 1; i++) { let hole = false; for (let q = 0; q <= st && !hole; q++) for (let r = 0; r <= st; r++) if (hs[(j * st + q) * N + i * st + r] === HOLE) { hole = true; break; } if (hole) continue; const a = j * M + i; b.i.push(a, a + M, a + 1, a + 1, a + M, a + M + 1); }
  return b.out();
}

function buildings(d: Int16Array, x0: number, z0: number) {
  const b = new Buf(); let k = 0, seed = 0;
  const PAL = [[214, 208, 198], [176, 194, 208], [222, 212, 190], [204, 196, 200], [190, 200, 190], [226, 220, 212], [198, 184, 170], [168, 184, 196]];
  while (k < d.length) {
    const lo = d[k++] / 10, hi = d[k++] / 10, fl = d[k++], nr = d[k++], rings: Vector2[][] = [];
    for (let r = 0; r < nr; r++) { const n = d[k++], q: Vector2[] = []; for (let i = 0; i < n; i++) q.push(new Vector2(x0 + d[k++] / 10, z0 + d[k++] / 10)); if (ShapeUtils.isClockWise(q) !== (r > 0)) q.reverse(); rings.push(q); }
    seed = (seed * 31 + Math.abs(rings[0][0].x * 7 + rings[0][0].y * 13)) % 997; const kind = fl & 7, col = PAL[kind === 1 ? (seed & 1 ? 1 : 7) : Math.floor(seed) % PAL.length], sh = .86 + (seed % 17) / 100, c = col.map(v => v * sh), roof = c.map(v => v * .82);
    for (const q of rings) for (let i = 0; i < q.length; i++) { const A = q[i], B = q[(i + 1) % q.length], dx = B.x - A.x, dz = B.y - A.y, l = Math.hypot(dx, dz); if (l < .05) continue; const nx = dz / l, nz = -dx / l, U = Math.max(1, Math.round(l / 3.2)), V0 = 0, V1 = Math.max(1, Math.round((hi - lo) / 3.1));
      const w = hi - lo < 5 || l < 1.5, a = b.v(A.x, lo, A.y, nx, 0, nz, c, 0, w ? 0 : V0); b.v(B.x, lo, B.y, nx, 0, nz, c, w ? 0 : U, w ? 0 : V0); b.v(B.x, hi, B.y, nx, 0, nz, c, w ? 0 : U, w ? 0 : V1); b.v(A.x, hi, A.y, nx, 0, nz, c, 0, w ? 0 : V1); b.i.push(a, a + 2, a + 1, a, a + 3, a + 2); }
    const f = ShapeUtils.triangulateShape(rings[0], rings.slice(1)), o = b.p.length / 3; for (const q of rings) for (const p of q) b.v(p.x, hi, p.y, 0, 1, 0, roof); for (const t of f) b.i.push(o + t[0], o + t[2], o + t[1]);
  }
  return b.out();
}

type Pt = { x: number; y: number; z: number; rx: number; rz: number; s: number };
/** Points along an edge with a smoothed sideways vector (pointing right when travelling a to b). */
function rail(e: number): Pt[] {
  const E = map.edges[e], n = E.cum.length, o: Pt[] = [];
  for (let i = 0; i < n; i++) { let fx = 0, fz = 0; for (const j of [i, i + 1]) { if (j < 1 || j >= n) continue; const dx = E.pts[j * 3] - E.pts[j * 3 - 3], dz = E.pts[j * 3 + 2] - E.pts[j * 3 - 1], l = Math.hypot(dx, dz) || 1; fx += dx / l; fz += dz / l; } const l = Math.hypot(fx, fz) || 1, m = i && i < n - 1 ? Math.min(1.6, 2 / l) : 1; o.push({ x: E.pts[i * 3], y: E.pts[i * 3 + 1], z: E.pts[i * 3 + 2], rx: -fz / l * m, rz: fx / l * m, s: E.cum[i] }); }
  return o;
}
const other = (e: number, x: number, z: number, y: number, pad: number) => map.near(x, z, 9, y, 2).some(h => h.e !== e && h.d < map.edges[h.e].w / 2 + pad);

function roads(key: string, tx: number, tz: number, hs: Int16Array, N: number) {
  const s = new Buf(), m = new Buf(), inT = (x: number, z: number) => Math.floor(x / TILE) === tx && Math.floor(z / TILE) === tz, up = [0, 1, 0];
  const ground = (x: number, z: number) => { const v = hs[Math.max(0, Math.min(N - 1, Math.round((z - tz * TILE) / TERRAIN_STEP))) * N + Math.max(0, Math.min(N - 1, Math.round((x - tx * TILE) / TERRAIN_STEP)))]; return v === HOLE ? NaN : v / 20; };
  const at = (p: Pt, o: number, y = 0) => [p.x + p.rx * o, p.y + y, p.z + p.rz * o];
  const line = (r: Pt[], o: number, w: number, c: number[], f = 0, t = 1e9, dash = 0, gap = 0) => { // ribbon following the road between two distances
    const lerp = (S: number): Pt => { let i = 1; while (i < r.length - 1 && r[i].s < S) i++; const a = r[i - 1], b = r[i], k = Math.max(0, Math.min(1, (S - a.s) / (b.s - a.s || 1))); return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k, rx: a.rx + (b.rx - a.rx) * k, rz: a.rz + (b.rz - a.rz) * k, s: S }; };
    const L = r[r.length - 1].s, T = Math.min(L, t); f = Math.max(0, f); if (T - f < .5) return; const cuts: [number, number][] = []; if (dash) for (let q = f; q + dash <= T; q += dash + gap) cuts.push([q, q + dash]); else cuts.push([f, T]);
    for (const [q0, q1] of cuts) { const P = [lerp(q0), ...r.filter(p => p.s > q0 + .1 && p.s < q1 - .1), lerp(q1)]; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; if (inT((a.x + b.x) / 2, (a.z + b.z) / 2)) m.quad(at(a, o - w / 2, .03), at(a, o + w / 2, .03), at(b, o + w / 2, .03), at(b, o - w / 2, .03), up, c); } }
  };
  for (const e of byTile.get(key) ?? []) {
    const E = map.edges[e], r = rail(e), h = E.w / 2;
    for (let i = 1; i < r.length; i++) {
      const a = r[i - 1], b = r[i]; if (!inT((a.x + b.x) / 2, (a.z + b.z) / 2)) continue; const n1 = [-a.rx, 0, -a.rz], n2 = [a.rx, 0, a.rz], th = E.st === 1 ? 1.2 : E.st === 0 ? 1.6 : 0;
      s.quad(at(a, -h), at(a, h), at(b, h), at(b, -h), up, ASPHALT);
      if (th) { s.quad(at(a, -h, -th), at(a, -h), at(b, -h), at(b, -h, -th), n1, DECK); s.quad(at(a, h), at(a, h, -th), at(b, h, -th), at(b, h), n2, DECK); }
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, mz = (a.z + b.z) / 2, rx = (a.rx + b.rx) / 2, rz = (a.rz + b.rz) / 2;
      if (E.st === 1) {
        s.quad(at(a, h, -th), at(a, -h, -th), at(b, -h, -th), at(b, h, -th), [0, -1, 0], CEIL);
        for (const g of [-1, 1]) if (![[a, 0], [b, 0], [a, .5]].some(([p, t]) => { const P = p as Pt, q = t as number, X = P.x + (b.x - P.x) * q + rx * (h + .2) * g, Z = P.z + (b.z - P.z) * q + rz * (h + .2) * g; return other(e, X, Z, P.y, 0); })) { const o = h * g, w = .22 * -g; s.quad(at(a, o + w), at(a, o + w, .85), at(b, o + w, .85), at(b, o + w), [-rx * g, 0, -rz * g], DECK); s.quad(at(b, o), at(b, o, .85), at(a, o, .85), at(a, o), [rx * g, 0, rz * g], DECK); s.quad(at(a, o, .85), at(a, o + w, .85), at(b, o + w, .85), at(b, o, .85), up, DECK); }
      }
      if (E.st === 2) {
        const H = 5.4; for (const g of [-1, 1]) if (![a, b].some(p => other(e, p.x + p.rx * (h + .3) * g, p.z + p.rz * (h + .3) * g, p.y, 0))) { s.quad(at(a, h * g), at(a, h * g, H), at(b, h * g, H), at(b, h * g), [-rx * g, 0, -rz * g], WALL); }
        s.quad(at(a, h, H), at(a, -h, H), at(b, -h, H), at(b, h, H), [0, -1, 0], CEIL);
      }
      void mx; void my; void mz;
    }
    if (E.st === 1) for (let S = 14; S < E.len - 8; S += 28) { const p = map.pose(e * 2, S); if (!inT(p.x, p.z)) continue; const g = ground(p.x, p.z); if (isNaN(g) || p.y - g < 4.5 || map.near(p.x, p.z, 9).some(q => q.e !== e && q.y < p.y - 2 && q.d < map.edges[q.e].w / 2 + 1)) continue; const c = 0.8; for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const t = [-z, x]; const P = (k: number, y: number) => [p.x + x * c + t[0] * c * k, y, p.z + z * c + t[1] * c * k]; s.quad(P(-1, g - 1), P(1, g - 1), P(1, p.y - 1.1), P(-1, p.y - 1.1), [x, 0, z], DECK); } }
    // Markings that the data supports: a divider between opposite directions, recorded lanes, direction arrows and no-stopping lines.
    const trim = Math.min(E.len * .3, h + 1.5);
    if (!E.ow && E.len > 12) line(r, 0, .14, WHITE, trim, E.len - trim, 2, 4);
    if (E.ln && E.len > 15) { const lw = E.w / E.ln, per = E.ow ? E.ln : 0; for (let k = 1; k < per; k++) line(r, -h + lw * k, .12, WHITE, trim, E.len - trim, 1.5, 4.5); if (!E.ow && E.ln % 2 === 0) for (let k = 1; k < E.ln; k++) if (k !== E.ln / 2) line(r, -h + lw * k, .12, WHITE, trim, E.len - trim, 1.5, 4.5); }
    for (const q of map.nsrOf.get(e) ?? []) { const f = Math.max(q.f, Math.min(h, E.len * .2)), t = Math.min(q.t, E.len - Math.min(h, E.len * .2)); line(r, (h - .35) * q.s, .11, YELLOW, f, t); if (q.tz === 1) line(r, (h - .62) * q.s, .11, YELLOW, f, t); }
    if (E.len > 25) for (let S = Math.min(18, E.len / 2); S < E.len; S += 60) for (const d of E.ow ? [e * 2] : [e * 2, e * 2 + 1]) { const p = map.lanePose(d, S); if (!inT(p.x, p.z)) continue; const X = (f: number, o: number) => [p.x + p.fx * f - p.fz * o, p.y + p.slope * f + .035, p.z + p.fz * f + p.fx * o]; m.quad(X(-1.5, -.09), X(-1.5, .09), X(.6, .09), X(.6, -.09), up, WHITE); m.quad(X(.6, -.42), X(.6, .42), X(1.9, .02), X(1.9, -.02), up, WHITE); }
  }
  for (const v of nodeTile.get(key) ?? []) { const l = map.at[v]; if (!l.length) continue; const R = Math.max(...l.map(i => map.edges[i].w)) / 2, p = map.pose(map.outgoing(v)[0], 0), c = s.v(p.x, p.y - .015, p.z, 0, 1, 0, ASPHALT); for (let k = 0; k <= 12; k++) { const a = k / 12 * Math.PI * 2; s.v(p.x + Math.cos(a) * R, p.y - .015, p.z + Math.sin(a) * R, 0, 1, 0, ASPHALT); if (k) s.i.push(c, c + k + 1, c + k); }
  }
  // Fill thin gaps between roads with concrete. Cells reach under the roads beside them, so their square edges stay hidden.
  // Side-by-side roads can be at different heights on a hill, so the filling slopes from one edge to the other.
  const top = (x: number, z: number) => { let y = 0, w = 0; for (const h of map.near(x, z, 12)) { const E = map.edges[h.e]; if (E.st !== 0) continue; const d = h.d - E.w / 2; if (d < .05) return h.y - .02; const k = 1 / d ** 2; y += h.y * k; w += k; } return w ? y / w - .02 : NaN; };
  const patch = (x: number, z: number, w: number) => [[x, z], [x, z + w], [x + w, z + w], [x + w, z]].map(([a, b]) => [a, top(a, b), b]), range = (P: number[][]) => Math.max(...P.map(p => p[1])) - Math.min(...P.map(p => p[1]));
  const paved = (x: number, z: number) => map.near(x, z, 9).some(h => map.edges[h.e].st === 0 && h.d < map.edges[h.e].w / 2 - .1);
  for (const [x, z] of gaps(map, byTile.get(key) ?? [], tx * TILE, tz * TILE, TILE)) {
    const P = patch(x - .5, z - .5, 2), r = range(P); if (!(r < 4)) continue; if (r < .06) { s.quad(P[0], P[1], P[2], P[3], up, DECK); continue; }
    // On a slope, small pieces that stop at the road edge, so the bank never lies over the lower road.
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const u = x + i * .25, v = z + j * .25; if (paved(u + .125, v + .125)) continue; const Q = patch(u - .06, v - .06, .37); s.quad(Q[0], Q[1], Q[2], Q[3], up, DECK); }
  }
  return [s.out(), m.out()];
}

self.onmessage = async (ev: MessageEvent) => {
  const q = ev.data;
  if (q.init) {
    base = q.init; map = await loadRoads(base + 'roads.bin'); const add = (m: Map<string, number[]>, k: string, v: number) => { const l = m.get(k); if (!l) m.set(k, [v]); else if (l[l.length - 1] !== v && !l.includes(v)) l.push(v); };
    for (const e of map.edges) for (let i = 1; i < e.cum.length; i++) add(byTile, `${Math.floor((e.pts[i * 3] + e.pts[i * 3 - 3]) / 2 / TILE)}_${Math.floor((e.pts[i * 3 + 2] + e.pts[i * 3 - 1]) / 2 / TILE)}`, e.i);
    map.nodes.forEach((p, i) => add(nodeTile, `${Math.floor(p[0] / TILE)}_${Math.floor(p[1] / TILE)}`, i)); postMessage({ ready: true }); return;
  }
  try {
    const r = await fetch(`${base}t/${q.key}.bin`); if (!r.ok) throw new Error(String(r.status)); const b = await new Response(r.body!.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const [N, L] = new Int32Array(b, 0, 2), hs = new Int16Array(b, 8, N * N), bd = new Int16Array(b.slice(8 + N * N * 2, 8 + N * N * 2 + L * 2)), cv = new Uint8Array(b, 8 + N * N * 2 + L * 2, N * N), [tx, tz] = q.key.split('_').map(Number);
    const [rs, mk] = roads(q.key, tx, tz, hs, N); const o: Record<string, Mesh | Int16Array> = { t: terrain(hs, cv, N, tx * TILE, tz * TILE, 1), t2: terrain(hs, cv, N, tx * TILE, tz * TILE, 4), b: buildings(bd, tx * TILE, tz * TILE), r: rs, m: mk, hs: hs.slice() };
    const tr: ArrayBuffer[] = []; for (const v of Object.values(o)) if (v instanceof Int16Array) tr.push(v.buffer as ArrayBuffer); else for (const a of Object.values(v)) tr.push(a.buffer as ArrayBuffer);
    (postMessage as any)({ key: q.key, ...o }, tr);
  } catch (e) { postMessage({ key: q.key, error: String(e) }); }
};
