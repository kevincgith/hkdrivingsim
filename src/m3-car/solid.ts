/** What the car can run into beside the road, and the height of the ground there. Everything here is something the player can see. */
export interface Touch { x: number; z: number; g: number }
/** The world off the road. `ground` is null over water. */
export interface World { ground(x: number, z: number, like: number): number | null; hit(x: number, z: number, h: number, y: number): Touch | null }
/** Six numbers for each solid piece: both ends of its foot, then its lowest and highest point. Both ends in one place make a post. */
export const SIZE = 6;
const C = 8, /** The car is taken as three circles in a row. */ RIM = .86, AT = [1.22, 0, -1.22];
export class Solids {
  private sets = new Map<string, { l: Float32Array; at: Map<number, number[]> }>();
  private key(i: number, j: number) { return (i + 32768) * 65536 + j + 32768; }
  add(name: string, l: Float32Array) { const at = new Map<number, number[]>(); for (let k = 0; k < l.length; k += SIZE) { const n = Math.max(1, Math.ceil(Math.hypot(l[k + 2] - l[k], l[k + 3] - l[k + 1]) / (C / 2))); let was = -1; for (let q = 0; q <= n; q++) { const c = this.key(Math.floor((l[k] + (l[k + 2] - l[k]) * q / n) / C), Math.floor((l[k + 1] + (l[k + 3] - l[k + 1]) * q / n) / C)); if (c === was) continue; was = c; const o = at.get(c); if (o) o.push(k); else at.set(c, [k]); } } this.sets.set(name, { l, at }); }
  remove(name: string) { this.sets.delete(name); }
  /** The deepest contact of a car at this place, with the direction towards what it touches. */
  hit(x: number, z: number, h: number, y: number): Touch | null {
    let best: Touch | null = null; const fx = Math.sin(h), fz = -Math.cos(h);
    for (const a of AT) { const u = x + fx * a, v = z + fz * a, i0 = Math.floor((u - 1) / C), i1 = Math.floor((u + 1) / C), j0 = Math.floor((v - 1) / C), j1 = Math.floor((v + 1) / C);
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) for (const { l, at } of this.sets.values()) for (const k of at.get(this.key(i, j)) ?? []) {
        if (l[k + 4] > y + 1.3 || l[k + 5] < y + .25) continue; const dx = l[k + 2] - l[k], dz = l[k + 3] - l[k + 1], t = Math.max(0, Math.min(1, ((u - l[k]) * dx + (v - l[k + 1]) * dz) / (dx * dx + dz * dz || 1))), px = l[k] + dx * t - u, pz = l[k + 1] + dz * t - v, d = Math.hypot(px, pz), g = RIM - d; if (g <= (best?.g ?? 0) || d < 1e-4) continue; best = { x: px / d, z: pz / d, g };
      } }
    return best;
  }
}
