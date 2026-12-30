/** Where cars drive: every lane of a box and every turn a car may make there, along the same paths as the traffic, half a metre at a time. */
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { nodeRoads } from './roads-node'; import { Traffic } from '../src/m3-car/traffic';
export type Way = { x: number; y: number; z: number; fx: number; fz: number; /** The road it is on, and how far along. */ e: number; s: number };
export const ISLAND = [-5000, -2400, 10500, 8500] as const, STEP = .5;
const rd = (f: string) => JSON.parse(gunzipSync(fs.readFileSync('public/data/' + f)).toString());
export function ways([X0, Z0, X1, Z1]: readonly number[] = ISLAND) {
  const map = nodeRoads(true); map.decks = rd('decks.bin'); const t = Object.create(Traffic.prototype) as any; Object.assign(t, { map, taken: new Map(), piers: new Map(), near: new Map(), slim: new Map(), postAt: new Map(), arcs: new Map(), joins: new Map(), curves: new Map(), posts: [], tight: 0 }); t.pillars(JSON.parse(fs.readFileSync('public/data/b/pillars.json', 'utf8'))); t.bends(rd('curves.bin'));
  const all: Way[] = [], C = 2, grid = new Map<string, number[]>(), k = 1 - Math.exp(-5 * STEP / 8);
  for (const e of map.edges) for (const d of [e.i * 2, e.i * 2 + 1]) { if (!map.open(d)) continue; const c = map.pose(d, e.len / 2); if (c.x < X0 || c.x > X1 || c.z < Z0 || c.z > Z1) continue; const next = map.next(d).filter(n => n !== (d ^ 1));
    (next.length ? next : [-1]).forEach((n, q) => { for (let lane = 0; lane < t.lanes(d); lane++) { const L = e.len, m = { kind: 1, dir: d, lane, next: n, prev: -1, was: 0, s: q ? Math.max(0, L - 24) : 1 }, end = n < 0 ? L - 1 : L + Math.min(24, map.edges[n >> 1].len - .5); let x = 0, z = 0, h = 0, on = false;
      for (; m.s < end; m.s += STEP) { const a = t.track(m, 0); if (!on) { x = a.x; z = a.z; h = a.h; on = true; } else { x += Math.sin(a.h) * STEP; z -= Math.cos(a.h) * STEP; x += (a.x - x) * k; z += (a.z - z) * k; h += Math.atan2(Math.sin(a.h - h), Math.cos(a.h - h)) * k; } const past = m.s > L && n >= 0, o = past ? n : d, s = past ? m.s - L : m.s, g = `${Math.floor(x / C)}_${Math.floor(z / C)}`, i = all.push({ x, y: a.y, z, fx: Math.sin(h), fz: -Math.cos(h), e: o >> 1, s: o & 1 ? map.edges[o >> 1].len - s : s }) - 1, l = grid.get(g); if (l) l.push(i); else grid.set(g, [i]); } } }); }
  /** The ways that pass within `r` metres of a place at about its height, with how far to the side of each it lies. */
  const near = (x: number, z: number, y: number, r: number, dy = 1.5) => { const o: { w: Way; off: number }[] = [], n = Math.ceil(r / C), i = Math.floor(x / C), j = Math.floor(z / C); for (let a = i - n; a <= i + n; a++) for (let b = j - n; b <= j + n; b++) for (const v of grid.get(`${a}_${b}`) ?? []) { const w = all[v]; if (Math.abs(w.y - y) > dy) continue; const dx = x - w.x, dz = z - w.z; if (Math.abs(dx * w.fx + dz * w.fz) > STEP * .75) continue; const off = Math.abs(dz * w.fx - dx * w.fz); if (off < r) o.push({ w, off }); } return o; };
  /** Metres from a place to the middle of the nearest way; 9 if none is within 3 m. */
  const clear = (x: number, z: number, y: number) => near(x, z, y, 3).reduce((m, q) => Math.min(m, q.off), 9);
  return { map, all, near, clear };
}
