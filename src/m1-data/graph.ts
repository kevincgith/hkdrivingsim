import { get } from '../m2-city/store'; import { HIGH, kerbOf, walkAt } from './walks';
import type { RawEdge, RawNsr, RawTurn, RoadFile } from './types';

/** A directed road: edge index * 2, plus 1 when travelling from b to a. */
export type Dir = number;
export interface Edge extends RawEdge { i: number; pts: Float32Array; cum: Float32Array; len: number }
export interface Pose { x: number; y: number; z: number; fx: number; fz: number; slope: number }
export interface Hit { e: number; s: number; d: number; side: number; y: number; x: number; z: number }
export interface Name { en: string; zh: string }

/** Metres between the cross-sections in lanes.bin. */
export const SPAN = 6;
/** Scratch space for near(). It never holds as many roads as this: the widest search, 1200 m, is allowed all of them. */
const MOST = 65536, EDGE = new Int32Array(MOST), SEG = new Int32Array(MOST), ORDER = new Int32Array(MOST), DIST = new Float64Array(MOST), PART = new Float64Array(MOST);
const CELL = 40, key = (i: number, j: number) => (i + 2048) * 4096 + j + 2048;

export class RoadMap {
  edges: Edge[]; nodes: RoadFile['nodes']; at: number[][]; places: RoadFile['places']; meta: RoadFile['meta']; tiles: Set<string>;
  bans = new Map<string, RawTurn>(); longBans: { dirs: Dir[]; t: RawTurn }[] = []; nsrOf = new Map<number, RawNsr[]>();
  /** For roads whose recorded width does not fit the kerbs: how far each side of the usable tarmac is from the recorded one, in decimetres, every SPAN metres. */
  spans: Record<number, number[]> = {};
  /** Surveyed edges of raised roads, in the same form. */
  decks: Record<number, number[]> = {};
  /** Concrete along the left and right edge of a raised road, cm above the deck. Under 50 it is a low kerb with metal rails. */
  edging: Record<number, number[]> = {}; /** Stretches of concrete road, and roads with red brick pavements (scripts/build-surfaces.ts). */ slab: Record<number, number[]> = {}; red = new Set<number>();
  /** Whether a road is concrete, not asphalt, at s. */ concrete(e: number, s: number): boolean { const l = this.slab[e]; if (l) for (let i = 0; i < l.length; i += 2) if (s >= l[i] && s <= l[i + 1]) return true; return false; }
  /** Stretches of a raised road's edge without a wall, since level tarmac or a turn passes there: side (0 left, 1 right), from, to, in metres (see scripts/build-clear.ts). */
  gaps: Record<number, number[]> = {};
  /** Walls between the two directions of a flyover, from mids.bin: number of the section, offset and width in dm, height in cm (see scripts/build-mids.ts). */
  mids: Record<number, number[]> = {};
  private grid = new Map<number, number[]>(); private packed = new Map<number, Float64Array>(); private names: RoadFile['names'];

  constructor(f: RoadFile) {
    this.names = f.names; this.nodes = f.nodes; this.places = f.places; this.meta = f.meta; this.tiles = new Set(f.tiles);
    this.edges = f.edges.map((r, i) => {
      const n = r.p.length / 3, pts = new Float32Array(n * 3), cum = new Float32Array(n); let x = 0, z = 0, y = 0;
      for (let k = 0; k < n; k++) {
        x += r.p[k * 3]; z += r.p[k * 3 + 1]; y += r.p[k * 3 + 2];
        pts[k * 3] = x / 10; pts[k * 3 + 1] = y / 100; pts[k * 3 + 2] = z / 10;
        if (k) cum[k] = cum[k - 1] + Math.hypot(pts[k * 3] - pts[k * 3 - 3], pts[k * 3 + 2] - pts[k * 3 - 1]);
      }
      return { ...r, p: [], i, pts, cum, len: cum[n - 1] };
    });
    this.at = f.nodes.map(() => []);
    for (const e of this.edges) {
      this.at[e.a].push(e.i); if (e.b !== e.a) this.at[e.b].push(e.i);
      for (let k = 1; k < e.cum.length; k++) {
        const ax = e.pts[k * 3 - 3], az = e.pts[k * 3 - 1], bx = e.pts[k * 3], bz = e.pts[k * 3 + 2], m = Math.ceil(Math.hypot(bx - ax, bz - az) / (CELL / 2)) + 1; let last = -1;
        for (let q = 0; q <= m; q++) { const c = key(Math.floor((ax + (bx - ax) * q / m) / CELL), Math.floor((az + (bz - az) * q / m) / CELL)); if (c === last) continue; last = c; const l = this.grid.get(c), v = e.i * 1024 + k; if (!l) this.grid.set(c, [v]); else if (l[l.length - 1] !== v) l.push(v); }
      }
    }
    for (const t of f.turns) {
      let ds: Dir[][] = [[t.e[0] * 2 + (t.end ? 0 : 1)]];
      for (const e of t.e.slice(1)) ds = ds.flatMap(p => { const v = this.endOf(p[p.length - 1]); const o: Dir[][] = []; if (this.edges[e].a === v) o.push([...p, e * 2]); if (this.edges[e].b === v) o.push([...p, e * 2 + 1]); return o; });
      for (const d of ds) if (d.length === 2) { const k = d[0] + '>' + d[1], old = this.bans.get(k); if (!old || old.pt) this.bans.set(k, t); } else this.longBans.push({ dirs: d, t });
    }
    for (const n of f.nsr) { const l = this.nsrOf.get(n.e); if (l) l.push(n); else this.nsrOf.set(n.e, [n]); }
  }

  startOf(d: Dir) { const e = this.edges[d >> 1]; return d & 1 ? e.b : e.a; }
  endOf(d: Dir) { const e = this.edges[d >> 1]; return d & 1 ? e.a : e.b; }
  /** Allowed by the one-way direction alone. */
  flows(d: Dir) { return !(d & 1) || !this.edges[d >> 1].ow; }
  /** Open to a private car: direction allowed and no all-day prohibition. */
  open(d: Dir) { const e = this.edges[d >> 1]; return this.flows(d) && !(d & 1 ? e.pb : e.pf); }
  ban(a: Dir, b: Dir): RawTurn | undefined { return this.bans.get(a + '>' + b); }
  outgoing(node: number): Dir[] { const o: Dir[] = []; for (const i of this.at[node]) { const e = this.edges[i]; if (e.a === node) o.push(i * 2); if (e.b === node) o.push(i * 2 + 1); } return o; }
  /** Every road a private car may legally take after `d`. A U-turn is offered only at a dead end. */
  next(d: Dir): Dir[] {
    const o: Dir[] = [], back = d ^ 1;
    for (const n of this.outgoing(this.endOf(d))) if (n !== back && this.open(n) && !this.ban(d, n)) o.push(n);
    if (!o.length && this.open(back) && !this.ban(d, back) && this.outgoing(this.endOf(d)).every(n => n === back || !this.open(n))) o.push(back);
    return o;
  }

  name(e: number): Name { const n = this.edges[e].n; return n < 0 ? { en: '', zh: '' } : { en: this.names[n][0], zh: this.names[n][1] }; }
  alias(e: number): Name { const n = this.edges[e].al; return n < 0 ? { en: '', zh: '' } : { en: this.names[n][0], zh: this.names[n][1] }; }
  place(e: number) { return this.places[this.edges[e].di]; }

  pose(d: Dir, s: number, out: Pose = { x: 0, y: 0, z: 0, fx: 0, fz: 0, slope: 0 }): Pose {
    const e = this.edges[d >> 1], r = d & 1 ? e.len - s : s, c = e.cum; let lo = 1, hi = c.length - 1;
    while (lo < hi) { const m = (lo + hi) >> 1; if (c[m] < r) lo = m + 1; else hi = m; }
    const p = e.pts, k = lo * 3, l = c[lo] - c[lo - 1] || 1e-6, t = Math.max(0, Math.min(1, (r - c[lo - 1]) / l)), g = d & 1 ? -1 : 1;
    out.x = p[k - 3] + (p[k] - p[k - 3]) * t; out.y = p[k - 2] + (p[k + 1] - p[k - 2]) * t; out.z = p[k - 1] + (p[k + 2] - p[k - 1]) * t;
    out.fx = (p[k] - p[k - 3]) / l * g; out.fz = (p[k + 2] - p[k - 1]) / l * g; out.slope = (p[k + 1] - p[k - 2]) / l * g; return out;
  }
  /** Sideways offset, positive to the right, of the lane a left-driving car should use. */
  laneOffset(d: Dir, s = 0) { const e = this.edges[d >> 1], [a, b] = this.span(d, s); return e.ow ? (e.ln && e.ln > 1 ? a + (b - a) / e.ln / 2 : (a + b) / 2) : a + (b - a) / 4; }
  /** The strip of tarmac a road may use at this point, from left to right of its recorded line as seen by the driver. */
  span(d: Dir, s: number): [number, number] {
    const e = this.edges[d >> 1]; if (e.st !== 1 || !this.decks[e.i]) return this.strip(d, s, this.spans); let [a, b] = this.strip(d, s, this.decks); const n = Math.max(1, e.ln ?? 1, e.ow ? 1 : 2);
    if (this.spans[e.i]) { [a, b] = this.strip(d, s, this.spans); } // measured lanes: beside a central railing, or across a deck that several lines share
    // Lanes on a flyover keep clear of the barriers, and are no wider than real ones, so they stay in the middle of a broad deck.
    const m = (a + b) / 2, w = Math.min(Math.max(b - a - 1, Math.min(e.w, b - a)), n * 3.7) / 2; return [m - w, m + w]; }
  /** Whether a raised railing from (ax, az) to (bx, bz) is the central one of a flyover: traffic runs the other way on its far side, or another road does further off.
   * With `clear` given, it must also stand that far from every lane. */
  central(ax: number, az: number, bx: number, bz: number, clear?: number): boolean {
    const L = Math.hypot(bx - ax, bz - az) || 1, x = (ax + bx) / 2, z = (az + bz) / 2, nx = -(bz - az) / L, nz = (bx - ax) / L, up = this.near(x, z, 12).filter(h => this.edges[h.e].st === 1); if (!up.length) return false;
    const w = up.filter(h => Math.abs(h.y - up[0].y) < 1.5).map(h => { const f = this.pose(h.e * 2, h.s); return { h, across: nx * f.fx + nz * f.fz, way: Math.sign(nz * f.fx - nx * f.fz), to: (h.x - x) * nx + (h.z - z) * nz, out: this.out(h), ow: this.edges[h.e].ow }; }).filter(q => Math.abs(q.across) < .5); if (!w.length || w[0].h.d < 1) return false;
    const l = w.filter(q => q.to > 0), r = w.filter(q => q.to < 0), apart = Math.min(...w.map(q => q.out)) < .3 && l.some(p => r.some(q => p.ow && q.ow && p.way !== q.way)), beside = w[0].h.d > 1.5 && l.some(q => q.out < 1) && r.some(q => q.out < 1); if (!apart && !beside) return false;
    return clear === undefined || w.every(({ h }) => { const [a, b] = this.span(h.e * 2, h.s), o = h.d * h.side; return o < a - clear || o > b + clear; });
  }
  /** From edge to edge of the deck of a raised road, left and right of its recorded line. */
  deck(e: number, s: number): [number, number] { return this.strip(e * 2, s, this.decks); }
  /** Whether the edge of a raised road is open here; `side` is negative for the left one. */
  gap(e: number, s: number, side: number): boolean { const l = this.gaps[e], g = side < 0 ? 0 : 1; if (l) for (let i = 0; i < l.length; i += 3) if (l[i] === g && s >= l[i + 1] && s <= l[i + 2]) return true; return false; }
  /** The part of a deck that a pillar is centred under: where it reaches out to a wall it shares with another, only its own lanes. */
  under(e: number, s: number): [number, number] { const [a, b] = this.deck(e, s), h = this.edges[e].w / 2; return [this.gap(e, s, -1) ? Math.max(a, Math.min(-h, a + 3.2)) : a, this.gap(e, s, 1) ? Math.min(b, Math.max(h, b - 3.2)) : b]; }
  /** Where along a raised road the pillar belongs that would stand at s: moved off the tarmac below, or -1 for none (side 2 in the list of gaps, see scripts/build-midgaps.ts). */
  /** How far right of the recorded line the pillar stands that belongs at s: under the middle of the deck, or moved sideways to free ground (side 3 in the list of gaps). */
  aside(e: number, s: number): number { const l = this.gaps[e]; if (l) for (let i = 0; i < l.length; i += 3) if (l[i] === 3 && l[i + 1] === s) return l[i + 2] / 10; const [a, b] = this.under(e, s); return (a + b) / 2; }
  pillar(e: number, s: number): number { const l = this.gaps[e]; if (l) for (let i = 0; i < l.length; i += 3) if (l[i] === 2 && l[i + 1] === s) return l[i + 2]; return s; }
  /** Two decks that touch with no wall between them are one road surface, though their recorded heights differ by some centimetres to a metre. Each bends over its last RIM metres to meet the other halfway; without this one looked into the hollow between them. This is how far the edge of a deck is raised or lowered at s; `side` is negative for the left one. */
  brim(e: number, s: number, side: number): number { const E = this.edges[e], n = Math.ceil(E.len / 2), q = Math.max(0, Math.min(n, s / E.len * n)), i = Math.min(n - 1, Math.floor(q)), g = side < 0 ? 0 : 1, l = this.brims[e * 2 + g] ??= Array.from({ length: n + 1 }, (_, i) => this.meet(e, Math.min(E.len - .01, Math.max(.01, E.len * i / n)), side)); return l[i] + (l[i + 1] - l[i]) * (q - i); }
  static readonly RIM = 2.4; private brims: Record<number, number[]> = {};
  private meet(e: number, s: number, side: number): number { if (this.edges[e].st !== 1 || !this.decks[e]) return 0; const p = this.pose(e * 2, s), g = side < 0 ? 0 : 1, edge = this.deck(e, s)[g], o = edge + (g ? .15 : -.15), x = p.x - p.fz * o, z = p.z + p.fx * o; let best = 0, near = .3;
    for (const h of this.near(x, z, 14, p.y, 1.2)) { if (h.e === e || this.edges[h.e].st !== 1 || !this.decks[h.e]) continue; const f = this.pose(h.e * 2, h.s), out = this.out(h); if (out >= near || out < -1 || Math.abs(f.fx * p.fx + f.fz * p.fz) < .9 || Math.abs((x - h.x) * f.fx + (z - h.z) * f.fz) > .3) continue; /* not where a wall stands between them */ if ([[e, x, z, p] as const, [h.e, x, z, f] as const].some(([k, u, v, c]) => { const l = this.mids[k], at = k === e ? s : h.s, w = (v - c.z) * c.fx - (u - c.x) * c.fz; if (l) for (let i = 0; i < l.length; i += 4) if (Math.abs(3 + l[i] * 6 - at) < 5 && Math.abs(l[i + 1] / 10 - w) < 1.3) return true; return false; })) continue; near = out; best = (h.y - p.y) / 2; }
    return best; }
  /** Height of the deck under a point near such a seam, or NaN where it is flat. `like` is a height known to be close. */
  rise(x: number, z: number, like = NaN): number { let best = 1e9, y = NaN; for (const h of this.near(x, z, 14, isNaN(like) ? undefined : like, 1.5)) { if (this.edges[h.e].st !== 1 || !this.decks[h.e]) continue; const out = this.out(h), c = Math.max(0, out) + h.d * .12 + (isNaN(like) ? 0 : Math.abs(h.y - like) * 4); if (out > .1 || c >= best) continue; best = c; const [a, b] = this.deck(h.e, h.s), o = h.d * h.side, W = Math.min(RoadMap.RIM, (b - a) / 2), l = 1 - (o - a) / W, r = 1 - (b - o) / W, u = (l > 0 ? Math.min(1, l) * this.brim(h.e, h.s, -1) : 0) + (r > 0 ? Math.min(1, r) * this.brim(h.e, h.s, 1) : 0); y = u ? h.y + u : NaN; /* up on a footpath */ const w = walkAt(h.e, h.s, Math.sign(o)); if (w && (o - kerbOf(this, w, h.s)) * w.side > .1) y = h.y + HIGH; } return y; }
  /** The same by the measured edge of the tarmac on that side, where a carriageway at another height lies beside it, or of the bridge deck; NaN elsewhere. */
  outMeasured(h: Hit): number { if (this.edges[h.e].st === 1 && this.decks[h.e]) return this.out(h); const l = this.edges[h.e].vg; if (!l) return NaN; const side = h.side > 0 ? 1 : 0, i = h.s / 10; let a = NaN, b = NaN, u = 1.01, v = 1.01; for (let k = 0; k < l.length; k += 3) { if (l[k] !== side) continue; const d = l[k + 1] - i; if (d <= 0 && -d < u) { u = -d; a = l[k + 2]; } if (d >= 0 && d < v) { v = d; b = l[k + 2]; } }
    if (isNaN(a) && isNaN(b)) return NaN; return h.d - (isNaN(a) ? b : isNaN(b) ? a : u + v < 1e-6 ? a : (a * v + b * u) / (u + v)) / 10; }
  /** How far a place found by near() lies outside that road; negative inside it. */
  out(h: Hit): number { const e = this.edges[h.e]; if (e.st !== 1 || !this.decks[h.e]) return h.d - (e.rw ?? e.w) / 2; const [a, b] = this.deck(h.e, h.s), o = h.d * h.side; return Math.max(a - o, o - b); }
  private strip(d: Dir, s: number, from: Record<number, number[]>): [number, number] { const e = this.edges[d >> 1], H = e.w / 2, l = from[d >> 1]; if (!l) return [-H, H]; const n = l.length / 2 - 1, q = Math.max(0, Math.min(n, ((d & 1 ? e.len - s : s) / e.len) * n)), i = Math.min(n - 1, Math.floor(q)), t = q - i, a = -H + (l[i * 2] * (1 - t) + l[i * 2 + 2] * t) / 10, b = H + (l[i * 2 + 1] * (1 - t) + l[i * 2 + 3] * t) / 10; return d & 1 ? [-b, -a] : [a, b]; }
  lanePose(d: Dir, s: number): Pose { const p = this.pose(d, s), o = this.laneOffset(d, s); p.x += -p.fz * o; p.z += p.fx * o; return p; }

  /** The road pieces in one cell, side by side in memory: road, piece, start x and z, run x and z, and the squared length. Made the first time a cell is asked about. */
  private pack(c: number): Float64Array | undefined {
    const l = this.grid.get(c); if (!l) return; const o = new Float64Array(l.length * 7);
    l.forEach((v, n) => { const k = v % 1024, ei = (v - k) / 1024, p = this.edges[ei].pts, m = k * 3, ax = p[m - 3], az = p[m - 1], dx = p[m] - ax, dz = p[m + 2] - az; o.set([ei, k, ax, az, dx, dz, dx * dx + dz * dz], n * 7); }); this.packed.set(c, o); return o;
  }
  /** Roads within r metres, nearest first. With y given, roads on another level are left out. */
  near(x: number, z: number, r: number, y?: number, dy = 3.2): Hit[] {
    // This runs millions of times while the map is built. Far segments are thrown out first, and candidates are kept in fixed arrays, so only the answers themselves take new memory.
    const far = r * r * (1 + 1e-9) + 1e-9, i1 = Math.floor((x + r) / CELL), j0 = Math.floor((z - r) / CELL), j1 = Math.floor((z + r) / CELL); let n = 0;
    for (let i = Math.floor((x - r) / CELL); i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const q = key(i, j), cell = this.packed.get(q) ?? this.pack(q); if (!cell) continue;
      for (let c = 0; c < cell.length; c += 7) {
        const ax = cell[c + 2], az = cell[c + 3], dx = cell[c + 4], dz = cell[c + 5], L = cell[c + 6];
        let t = L ? ((x - ax) * dx + (z - az) * dz) / L : 0; t = t < 0 ? 0 : t > 1 ? 1 : t; const ux = x - (ax + dx * t), uz = z - (az + dz * t); if (ux * ux + uz * uz > far) continue;
        const d = Math.hypot(ux, uz); if (d > r) continue; const ei = cell[c], k = cell[c + 1];
        if (y !== undefined) { const p = this.edges[ei].pts, m = k * 3; if (Math.abs(p[m - 2] + (p[m + 1] - p[m - 2]) * t - y) > dy) continue; }
        let o = 0; while (o < n && EDGE[o] !== ei) o++; if (o < n ? d >= DIST[o] : n === EDGE.length) continue; if (o === n) n++;
        EDGE[o] = ei; SEG[o] = k; DIST[o] = d; PART[o] = t;
      }
    }
    // Nearest first; equal ones stay in the order they were found.
    for (let a = 0; a < n; a++) { let b = a; while (b > 0 && DIST[ORDER[b - 1]] > DIST[a]) { ORDER[b] = ORDER[b - 1]; b--; } ORDER[b] = a; }
    const out: Hit[] = new Array(n);
    for (let a = 0; a < n; a++) { const o = ORDER[a], ei = EDGE[o], k = SEG[o], t = PART[o], e = this.edges[ei], p = e.pts, m = k * 3, ax = p[m - 3], az = p[m - 1], dx = p[m] - ax, dz = p[m + 2] - az; out[a] = { e: ei, s: e.cum[k - 1] + (e.cum[k] - e.cum[k - 1]) * t, d: DIST[o], side: Math.sign(dx * (z - az) - dz * (x - ax)) || 1, y: p[m - 2] + (p[m + 1] - p[m - 2]) * t, x: ax + dx * t, z: az + dz * t }; }
    return out;
  }
  nearest(x: number, z: number, y?: number, ok: (e: Edge) => boolean = () => true): Hit | undefined { for (const r of [15, 60, 250, 1200]) { const h = this.near(x, z, r, y).find(q => ok(this.edges[q.e])); if (h) return h; } }
}

export async function loadRoads(url: string): Promise<RoadMap> {
  const r = await get(url); if (!r.ok) throw new Error(`Map data missing (${r.status}). Run npm run data:fetch, then npm run data:build.`);
  return new RoadMap(await new Response(r.body!.pipeThrough(new DecompressionStream('gzip'))).json());
}
export async function loadSpans(url: string): Promise<RoadMap['spans']> { const r = await get(url); return r.ok ? new Response(r.body!.pipeThrough(new DecompressionStream('gzip'))).json() : {}; }
