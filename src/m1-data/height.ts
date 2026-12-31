/** Road surface height anywhere near a road, blended between the roads that meet there and smoothed over a 2.5 m grid. */
import type { RoadMap } from './graph';
const G = 2.5, APART = 2.2;
export class Heights {
  private memo = new Map<number, number>(); private two = new Map<number, boolean>();
  constructor(private map: RoadMap, private level: 0 | 1 = 0, private keep = 60000) {}
  /** The road a point lies on counts for nearly everything, so a street keeps its own height beside a higher or lower one.
   *  With `ref`, roads on another deck than that height are left out. */
  private mix(x: number, z: number, ref = NaN): number {
    let y = 0, w = 0;
    for (const r of [16, 45]) { for (const h of this.map.near(x, z, r)) { const e = this.map.edges[h.e]; if (e.st !== this.level || (!isNaN(ref) && Math.abs(h.y - ref) > APART)) continue; const o = Math.max(0, this.map.out(h)) + h.d * .12, q = 1 / (o * o + .25) ** 2; y += h.y * q; w += q; } if (w) break; }
    return w ? y / w : NaN;
  }
  private raw(i: number, j: number): number {
    const k = (i + 8192) * 32768 + j + 16384, m = this.memo.get(k); if (m !== undefined) return m;
    const v = this.mix(i * G, j * G); if (this.memo.size > this.keep) this.memo.clear(); this.memo.set(k, v); return v;
  }
  /** Whether roads at clearly different heights lie close together around this 10 m cell. */
  private split(x: number, z: number): boolean {
    const i = Math.floor(x / 10), j = Math.floor(z / 10), k = (i + 8192) * 32768 + j + 16384, m = this.two.get(k); if (m !== undefined) return m;
    let a = 1e9, b = -1e9; for (const h of this.map.near(i * 10 + 5, j * 10 + 5, 24)) if (this.map.edges[h.e].st === this.level) { a = Math.min(a, h.y); b = Math.max(b, h.y); }
    const v = b - a > APART; if (this.two.size > this.keep) this.two.clear(); this.two.set(k, v); return v;
  }
  /** Whether a point lies past the end of a road that runs on into a tunnel or onto a bridge there. Where another street runs right over that tunnel, or right under that bridge, the road that ends has no say in its height. */
  private past(h: { e: number; s: number; x: number; y: number; z: number }, x: number, z: number): boolean {
    const e = this.map.edges[h.e], a = h.s < .05, b = h.s > e.len - .05; if (!a && !b) return false; const on = this.map.at[a ? e.a : e.b].map(o => this.map.edges[o].st), dive = on.includes(2), rise = on.includes(1); if (!dive && !rise) return false;
    const f = this.map.pose(h.e * 2, h.s); return ((x - h.x) * f.fx + (z - h.z) * f.fz) * (a ? -1 : 1) > .2 && this.map.near(x, z, 12).some(q => this.map.edges[q.e].st === 0 && ((dive && q.y > h.y + 3.5) || (rise && q.y < h.y - 3.5)) && this.map.out(q) < 2.5);
  }
  /** A road keeps its own height up to halfway to the next one, however high the carriageway beside it lies: the grid is too coarse to keep the step under the divider. Fades out gently towards that middle and towards junctions, so nothing jolts. */
  private own(x: number, z: number, v: number, ref = NaN, like = NaN): number {
    const E = this.map.edges; let all = this.map.near(x, z, 14).filter(h => E[h.e].st === this.level && (isNaN(ref) || Math.abs(h.y - ref) <= APART)); if (all.length < 2) return v;
    /* a road that ends here and runs on as another one that is counted anyway */ const over = (h: { e: number; s: number }) => (h.s < .05 ? E[h.e].a : h.s > E[h.e].len - .05 ? E[h.e].b : -1); all = all.filter(h => { const n = over(h); return n < 0 || !all.some(q => q.e !== h.e && over(q) !== n && (E[q.e].a === n || E[q.e].b === n)); }); if (all.length < 2) return v;
    let k = -1; const d = all.map(h => { const m = this.map.outMeasured(h); return isNaN(m) ? this.map.out(h) : m; }); d.forEach((o, i) => { if (k < 0 || o < d[k]) k = i; }); /* on two decks at once: the one at the height asked for */ if (this.level && !isNaN(like) && d[k] < 0) d.forEach((o, i) => { if (o < 0 && Math.abs(all[i].y - like) < Math.abs(all[k].y - like) - .2) k = i; }); const me = all[k], o = d[k], m = E[me.e]; if (o > 5) return v;
    const ease = (t: number) => { const q = Math.max(0, Math.min(1, t)); return q * q * (3 - 2 * q); }; let free = 1, beside = 0, gap = 9, next = me.y;
    all.forEach((h, i) => { if (i === k) return; const q = E[h.e], differ = ease((Math.abs(h.y - me.y) - .15) / .3), /* a street that joins this one: near the junction the two have to meet */ meet = Math.min(q.a === m.a || q.b === m.a ? me.s : 99, q.a === m.b || q.b === m.b ? m.len - me.s : 99);
      /* both edges measured: the two surfaces keep their heights and only the divider between them slopes */ if (d[i] < 4 && !isNaN(this.map.outMeasured(me)) && !isNaN(this.map.outMeasured(h))) { if (d[i] < gap) { gap = d[i]; next = h.y; } } else free = Math.min(free, ease((d[i] - o - .5) / 1.2));
      free = Math.min(free, 1 - differ * (1 - ease((meet - 3) / 9))); beside = Math.max(beside, ease((6 - d[i]) / 3) * differ); });
    const y = o <= 0 ? me.y : me.y + (next - me.y) * o / (o + Math.max(.01, gap)); return v + (y - v) * ease((5 - o) / 2) * free * beside;
  }
  /** `like` is a height already known to be close, such as the car's; it picks the deck where several are stacked. */
  at(x: number, z: number, like = NaN): number {
    if (this.split(x, z)) { let best = 1e9, ref = NaN; for (const h of this.map.near(x, z, 16)) { const e = this.map.edges[h.e]; if (e.st !== this.level) continue; const c = Math.max(0, this.map.out(h)) + h.d * .12 + (isNaN(like) ? 0 : Math.abs(h.y - like) * 4) + (this.level === 0 && this.past(h, x, z) ? 6 : 0); if (c < best) { best = c; ref = h.y; } } if (!isNaN(ref)) return this.own(x, z, this.mix(x, z, ref), ref, like); }
    const i = Math.floor(x / G), j = Math.floor(z / G), u = x / G - i, v = z / G - j; let y = 0, w = 0, lo = 1e9, hi = -1e9;
    for (const [a, b, k] of [[i, j, (1 - u) * (1 - v)], [i + 1, j, u * (1 - v)], [i, j + 1, (1 - u) * v], [i + 1, j + 1, u * v]] as const) { if (k < 1e-6) continue; const h = this.raw(a, b); if (!isNaN(h)) { y += h * k; w += k; lo = Math.min(lo, h); hi = Math.max(hi, h); } }
    /* no road climbs this fast: two legs of a hairpin lie on either side of this cell, and blending them would tilt the lane */ if (hi - lo > 1.6) return this.mix(x, z); return w ? this.own(x, z, y / w, NaN, like) : NaN;
  }
}
