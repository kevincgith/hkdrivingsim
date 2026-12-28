/** What the car can run into beside the road, and the height of the ground there. Everything here is something the player can see. */
export interface Touch { x: number; z: number; g: number; /** Which of the car's circles touched: how far ahead of its middle. */ a?: number; /** Set where the thing can break away. */ thing?: Thing }
export interface Thing { set: string; id: number; kind: number; loose: boolean }
/** What each kind of thing takes to break: the speed into it (m/s), the energy it costs per kilo of car (m2/s2), and how much of the car's speed it flies off with. In order: railing, crash barrier, steel bollard, stone bollard, traffic sign, street lamp, traffic light, bus stop pole, direction sign. All guesses, noted in DECISIONS.md. */
export const BREAK = [[1.6, 5, .8], [4, 45, .6], [2.5, 12, .9], [7, 85, .5], [1.4, 3, .8], [5.5, 60, .4], [4.5, 32, .5], [1.6, 5, .75], [2, 9, .6]].map(([hold, cost, fly]) => ({ hold, cost, fly }));
/** The world off the road. `ground` is null over water. */
export interface World { ground(x: number, z: number, like: number): number | null; /** The height of the street whose tarmac a place lies on, whatever the height of the car. */ street?(x: number, z: number): number; hit(x: number, z: number, h: number, y: number): Touch | null; /** Breaks a thing the car hit at this velocity; `into` is the speed straight into it. */ smash?(t: Touch, vx: number, vz: number, into: number): void }
/** Six numbers for each solid piece: both ends of its foot, then its lowest and highest point. Both ends in one place make a post. */
export const SIZE = 6;
const C = 8, /** The car is taken as three circles in a row. */ RIM = .86, AT = [1.22, 0, -1.22];
export class Solids {
  private sets = new Map<string, { l: Float32Array; at: Map<number, number[]>; of: Map<number, Thing> }>();
  private key(i: number, j: number) { return (i + 32768) * 65536 + j + 32768; }
  add(name: string, l: Float32Array, things: { kind: number; a: number; b: number; loose: boolean }[] = []) { const of = new Map<number, Thing>(); things.forEach((t, id) => { const T = { set: name, id, kind: t.kind, loose: t.loose }; for (let k = t.a; k < t.b; k++) of.set(k * SIZE, T); }); const at = new Map<number, number[]>(); for (let k = 0; k < l.length; k += SIZE) { const n = Math.max(1, Math.ceil(Math.hypot(l[k + 2] - l[k], l[k + 3] - l[k + 1]) / (C / 2))); let was = -1; for (let q = 0; q <= n; q++) { const c = this.key(Math.floor((l[k] + (l[k + 2] - l[k]) * q / n) / C), Math.floor((l[k + 1] + (l[k + 3] - l[k + 1]) * q / n) / C)); if (c === was) continue; was = c; const o = at.get(c); if (o) o.push(k); else at.set(c, [k]); } } this.sets.set(name, { l, at, of }); }
  /** Takes away a broken piece. */
  drop(name: string, a: number, b: number) { const s = this.sets.get(name); if (s) for (let k = a; k < b; k++) { s.l[k * SIZE + 4] = 1e9; s.l[k * SIZE + 5] = -1e9; } }
  /** The way out of a wall, tree or anything else that does not break, for something small at this place. */
  block(x: number, z: number, y: number, r = .4): Touch | null { let best: Touch | null = null; const i = Math.floor(x / C), j = Math.floor(z / C); for (const { l, at, of } of this.sets.values()) for (const k of at.get(this.key(i, j)) ?? []) { if (of.has(k) || l[k + 4] > y + .3 || l[k + 5] < y) continue; const dx = l[k + 2] - l[k], dz = l[k + 3] - l[k + 1], t = Math.max(0, Math.min(1, ((x - l[k]) * dx + (z - l[k + 1]) * dz) / (dx * dx + dz * dz || 1))), px = l[k] + dx * t - x, pz = l[k + 1] + dz * t - z, d = Math.hypot(px, pz), g = r - d; if (g > (best?.g ?? 0) && d > 1e-4) best = { x: px / d, z: pz / d, g }; } return best; }
  /** How much of the straight line from one place to another is clear of walls taller than the line, from 0 to 1. Posts, trunks and things that break do not count. */
  sight(x: number, z: number, y: number, X: number, Z: number, Y: number): number { let best = 1; const dx = X - x, dz = Z - z, n = Math.ceil(Math.hypot(dx, dz) / (C / 2)), seen = new Set<number>(); for (let q = 0; q <= n; q++) { const c = this.key(Math.floor((x + dx * q / n) / C), Math.floor((z + dz * q / n) / C)); if (seen.has(c)) continue; seen.add(c); for (const { l, at, of } of this.sets.values()) for (const k of at.get(c) ?? []) { const ex = l[k + 2] - l[k], ez = l[k + 3] - l[k + 1], D = dx * ez - dz * ex; if (Math.abs(D) < 1e-6 || of.has(k)) continue; const ax = l[k] - x, az = l[k + 1] - z, t = (ax * ez - az * ex) / D, u = (ax * dz - az * dx) / D; if (t <= 0 || t >= best || u < 0 || u > 1) continue; const h = y + (Y - y) * t; if (l[k + 4] < h && l[k + 5] > h) best = t; } } return best; }
  remove(name: string) { this.sets.delete(name); }
  /** The deepest contact of a car at this place, with the direction towards what it touches. */
  hit(x: number, z: number, h: number, y: number): Touch | null {
    let best: Touch | null = null; const fx = Math.sin(h), fz = -Math.cos(h);
    for (const a of AT) { const u = x + fx * a, v = z + fz * a, i0 = Math.floor((u - 1) / C), i1 = Math.floor((u + 1) / C), j0 = Math.floor((v - 1) / C), j1 = Math.floor((v + 1) / C);
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) for (const { l, at, of } of this.sets.values()) for (const k of at.get(this.key(i, j)) ?? []) {
        if (l[k + 4] > y + 1.3 || l[k + 5] < y + .25) continue; const dx = l[k + 2] - l[k], dz = l[k + 3] - l[k + 1], t = Math.max(0, Math.min(1, ((u - l[k]) * dx + (v - l[k + 1]) * dz) / (dx * dx + dz * dz || 1))), px = l[k] + dx * t - u, pz = l[k + 1] + dz * t - v, d = Math.hypot(px, pz), g = RIM - d; if (g <= (best?.g ?? 0) || d < 1e-4) continue; best = { x: px / d, z: pz / d, g, a, thing: of.get(k) };
      } }
    return best;
  }
}
