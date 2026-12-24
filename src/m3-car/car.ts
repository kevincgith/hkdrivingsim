import type { Dir, Hit, RoadMap } from '../m1-data/graph';
export interface Input { gas: number; brake: number; steer: number } // steer: -1 left, 1 right
export const CAP = 80 / 3.6, REVERSE = 15 / 3.6, BASE = 2.6;
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
/** A moving point with steering. No physics engine: the car follows the road surface and stays inside road edges. */
export class Car {
  x = 0; y = 0; z = 0; h = 0; v = 0; steer = 0; pitch = 0; edge = -1; s = 0; side = 0; assist = true; touching = false; /** Roads on the planned route. Where roads overlap, these win. */ prefer: Set<number> | null = null;
  constructor(public map: RoadMap) {}
  get fx() { return Math.sin(this.h); } get fz() { return -Math.cos(this.h); }
  get dir(): Dir { const p = this.map.pose(this.edge * 2, this.s); return this.edge * 2 + (p.fx * this.fx + p.fz * this.fz >= 0 ? 0 : 1); }
  /** Distance travelled along the current direction. */
  get along() { return this.dir & 1 ? this.map.edges[this.edge].len - this.s : this.s; }
  place(d: Dir, s: number) { const p = this.map.lanePose(d, s); this.x = p.x; this.y = p.y; this.z = p.z; this.h = Math.atan2(p.fx, -p.fz); this.v = 0; this.steer = 0; this.edge = d >> 1; this.s = d & 1 ? this.map.edges[d >> 1].len - s : s; this.pitch = Math.atan(p.slope); this.side = 0; }
  /** Back to the closest road a private car may use, facing the legal way. */
  reset(x = this.x, z = this.z, y: number | undefined = this.y) { const ok = (e: { i: number }) => this.map.open(e.i * 2) || this.map.open(e.i * 2 + 1); const n = this.map.nearest(x, z, y, ok) ?? this.map.nearest(x, z, undefined, ok); if (!n) return; const p = this.map.pose(n.e * 2, n.s), fwd = p.fx * this.fx + p.fz * this.fz >= 0; let d = n.e * 2 + (fwd ? 0 : 1); if (!this.map.open(d)) d ^= 1; const L = this.map.edges[n.e].len, s = d & 1 ? L - n.s : n.s; this.place(d, Math.max(Math.min(2, L / 2), Math.min(L - Math.min(2, L / 2), s))); }
  update(dt: number, i: Input) {
    dt = Math.min(dt, .05); const { map } = this;
    if (i.gas > 0) this.v += (this.v < 0 ? 8 : 3.6 * (1 - this.v / CAP * .6)) * i.gas * dt; if (i.brake > 0) this.v -= (this.v > .1 ? 8 : 2.2) * i.brake * dt; if (!i.gas && !i.brake) this.v -= Math.sign(this.v) * Math.min(Math.abs(this.v), .9 * dt);
    this.v = Math.max(-REVERSE, Math.min(CAP, this.v));
    const max = .6 / (1 + Math.max(0, Math.abs(this.v) - 3) * .16), want = i.steer * max; this.steer += (want - this.steer) * Math.min(1, dt * (i.steer ? 5 : 9));
    this.h = wrap(this.h + this.v * Math.tan(this.steer) / BASE * dt);
    if (this.assist && !i.steer && this.edge >= 0 && Math.abs(this.v) > 1) { const d = this.dir, L = map.edges[this.edge].len, p = map.pose(d, Math.min(L, this.along + Math.max(2, this.v * .35))), a = wrap(Math.atan2(p.fx, -p.fz) - this.h); if (Math.abs(a) < .7) this.h = wrap(this.h + a * Math.min(1, dt * 2.6)); }
    this.x += this.fx * this.v * dt; this.z += this.fz * this.v * dt; this.follow(dt);
  }
  private follow(dt: number) {
    const { map } = this, hits = map.near(this.x, this.z, 16, this.y, 3); this.touching = false; let best: Hit | undefined, bc = 1e9; const cur = this.edge >= 0 ? map.edges[this.edge] : undefined;
    const cost = (h: Hit) => { const e = map.edges[h.e], p = map.pose(h.e * 2, h.s), al = Math.abs(p.fx * this.fx + p.fz * this.fz), joined = !cur || cur.i === e.i || e.a === cur.a || e.b === cur.b || e.a === cur.b || e.b === cur.a; return Math.max(0, h.d - e.w / 2) * 3 + h.d * .5 + (1 - al) * 7 + (cur?.i === e.i ? -.8 : 0) + (joined ? 0 : 6) - (this.prefer?.has(e.i) ? 5 : 0); };
    const inside = hits.filter(h => h.d <= map.edges[h.e].w / 2 + .1); for (const h of inside.length ? inside : hits) { const c = cost(h); if (c < bc) { bc = c; best = h; } }
    if (!best) { this.v = 0; return; }
    if (!inside.length) { const lim = map.edges[best.e].w / 2, k = lim / best.d; this.x = best.x + (this.x - best.x) * k; this.z = best.z + (this.z - best.z) * k; this.touching = true; this.v *= Math.max(0, 1 - 1.2 * dt); }
    this.edge = best.e; this.s = best.s; const p = map.pose(best.e * 2, best.s), g = p.fx * this.fx + p.fz * this.fz >= 0 ? 1 : -1; this.side = best.d * best.side * g;
    this.y += (best.y - this.y) * Math.min(1, dt * 14); this.pitch += (Math.atan(p.slope * (p.fx * this.fx + p.fz * this.fz)) - this.pitch) * Math.min(1, dt * 7);
  }
}
