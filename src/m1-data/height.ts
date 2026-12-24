/** Road surface height anywhere near a road, blended between the roads that meet there and smoothed over a 2.5 m grid. */
import type { RoadMap } from './graph';
const G = 2.5;
export class Heights {
  private memo = new Map<number, number>();
  constructor(private map: RoadMap, private level: 0 | 1 = 0, private keep = 60000) {}
  private raw(i: number, j: number): number {
    const k = (i + 8192) * 32768 + j + 16384, m = this.memo.get(k); if (m !== undefined) return m; const x = i * G, z = j * G; let y = 0, w = 0;
    for (const r of [16, 45]) { for (const h of this.map.near(x, z, r)) { if (this.map.edges[h.e].st !== this.level) continue; const q = 1 / (h.d * h.d + .6) ** 1.6; y += h.y * q; w += q; } if (w) break; }
    const v = w ? y / w : NaN; if (this.memo.size > this.keep) this.memo.clear(); this.memo.set(k, v); return v;
  }
  at(x: number, z: number): number {
    const i = Math.floor(x / G), j = Math.floor(z / G), u = x / G - i, v = z / G - j; let y = 0, w = 0;
    for (const [a, b, k] of [[i, j, (1 - u) * (1 - v)], [i + 1, j, u * (1 - v)], [i, j + 1, (1 - u) * v], [i + 1, j + 1, u * v]] as const) { if (k < 1e-6) continue; const h = this.raw(a, b); if (!isNaN(h)) { y += h * k; w += k; } } return w ? y / w : NaN;
  }
}
