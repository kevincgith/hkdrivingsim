/** Where the tarmac really lies beside each road's recorded centre line: public/data/lanes.bin. Measured across the surveyed streets every 6 m, so that lanes keep inside
 * the kerbs. Only roads whose recorded width does not fit are listed. Run after build-streets. Usage: npm run lanes:build */
import fs from 'node:fs'; import { gzipSync } from 'node:zlib'; import { nodeRoads } from './roads-node'; import { TILE } from '../src/config/areas'; import { tarmac } from './tarmac'; import { SPAN } from '../src/m1-data/graph';
const map = nodeRoads();
const out: Record<number, number[]> = {}; let points = 0, moved = 0;
for (const e of [...map.edges].filter(e => e.st === 0).sort((a, b) => Math.floor(a.pts[2] / TILE) - Math.floor(b.pts[2] / TILE) || a.pts[0] - b.pts[0])) {
  const n = Math.max(1, Math.round(e.len / SPAN)), H = e.w / 2, A: number[] = [], B: number[] = [];
  for (let i = 0; i <= n; i++) {
    // The ends lie in junctions, where the tarmac is wide open. The nearest clear cross-section speaks for them.
    const s = Math.max(Math.min(8, e.len / 2), Math.min(Math.max(e.len - 8, e.len / 2), (e.len * i) / n)), p = map.pose(e.i * 2, s), far = H + 7, at = (o: number) => tarmac(p.x - p.fz * o, p.z + p.fx * o); points++;
    if (!at(0)) { A.push(-H); B.push(H); continue; } let l = 0, r = 0; while (l > -far && at(l - .2)) l -= .2; while (r < far && at(r + .2)) r += .2;
    // Only a kerb moves a lane. Where another road runs beside this one on the same tarmac, the move ends halfway to it.
    let L = l, R = r;
    for (const h of map.near(p.x, p.z, far)) { if (h.e === e.i || map.edges[h.e].st !== 0) continue; const f = map.pose(h.e * 2, h.s); if (Math.abs(f.fx * p.fx + f.fz * p.fz) < .9) continue; const o = (h.z - p.z) * p.fx - (h.x - p.x) * p.fz, W = map.edges[h.e].w / 2; if (Math.abs(o) < 1.5) continue; const m = Math.abs(o) < (H + W) * .6 ? 0 : (o * H) / (H + W); /* 0: already too close to move towards */ if (o > 0) R = Math.min(R, m); else L = Math.max(L, m); }
    let a = -H, b = H; if (l > a) { const d = Math.min(l - a, Math.max(0, R - b)); a += d; b += d; a = Math.max(a, l); } else if (r < b) { const d = Math.min(b - r, Math.max(0, a - L)); a -= d; b -= d; b = Math.min(b, r); }
    if (b - a < 2.2) { a = -H; b = H; } A.push(a); B.push(b);
  }
  // Even out steps, but never lose room that a narrow place needs.
  const even = (v: number[], pick: (...q: number[]) => number) => { const t = v.map((_, i) => pick(...v.slice(Math.max(0, i - 1), i + 2))); return t.map((q, i) => { const l = t.slice(Math.max(0, i - 1), i + 2); return pick(q, l.reduce((x, y) => x + y, 0) / l.length); }); };
  const fit = (a: number, b: number) => b - a >= 2.2;
  const a = even(A, Math.max).map(v => Math.round((v + H) * 10)), b = even(B, Math.min).map(v => Math.round((v - H) * 10)); a.forEach((v, i) => { if (!fit(v / 10 - H, b[i] / 10 + H)) { a[i] = Math.round((A[i] + H) * 10); b[i] = Math.round((B[i] - H) * 10); } }); if (a.some(v => Math.abs(v) > 1) || b.some(v => Math.abs(v) > 1)) { out[e.i] = a.flatMap((v, i) => [v, b[i]]); moved += a.length; }
}
const z = gzipSync(JSON.stringify(out), { level: 9 }); fs.writeFileSync('public/data/lanes.bin', z); console.log(`${points} cross-sections, ${moved} of them on ${Object.keys(out).length} roads whose lanes follow the kerbs, ${(z.length / 1000).toFixed(0)} kB`);
