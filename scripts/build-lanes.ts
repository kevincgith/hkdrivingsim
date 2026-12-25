/** Where the tarmac really lies beside each road's recorded centre line: public/data/lanes.bin. Measured across the surveyed streets every 6 m, so that lanes keep inside
 * the kerbs. Only roads whose recorded width does not fit are listed. Run after build-streets. Usage: npm run lanes:build */
import fs from 'node:fs'; import { gunzipSync, gzipSync } from 'node:zlib'; import { nodeRoads } from './roads-node'; import { TILE } from '../src/config/areas'; import { SPAN } from '../src/m1-data/graph';
const map = nodeRoads(), C = 10, cache = new Map<string, Map<number, [number, number, number, number][]> | null>();
/** Tarmac outlines of a square, sorted into strips of 10 m. */
const square = (k: string) => {
  let g = cache.get(k); if (g !== undefined) return g; const f = `public/data/s/${k}.bin`; if (!fs.existsSync(f)) { cache.set(k, null); return null; }
  g = new Map(); for (const p of JSON.parse(gunzipSync(fs.readFileSync(f)).toString()).road as number[][][]) for (const r of p) { const P: [number, number][] = []; let a = 0, b = 0; for (let i = 0; i < r.length; i += 2) { a += r[i]; b += r[i + 1]; P.push([a / 100, b / 100]); }
    P.forEach(([x, z], i) => { const [u, v] = P[(i + 1) % P.length]; if (z !== v) for (let j = Math.floor(Math.min(z, v) / C); j <= Math.floor(Math.max(z, v) / C); j++) { const l = g!.get(j); if (l) l.push([x, z, u, v]); else g!.set(j, [[x, z, u, v]]); } }); }
  cache.set(k, g); return g;
};
const tarmac = (x: number, z: number): boolean | null => { const i = Math.floor(x / TILE), j = Math.floor(z / TILE), g = square(`${i}_${j}`); if (!g) return null; const u = x - i * TILE, v = z - j * TILE; let c = false; for (const [a, b, p, q] of g.get(Math.floor(v / C)) ?? []) if (b > v !== q > v && u < ((p - a) * (v - b)) / (q - b) + a) c = !c; return c; };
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
  if (cache.size > 60) for (const k of [...cache.keys()].slice(0, 30)) cache.delete(k);
}
const z = gzipSync(JSON.stringify(out), { level: 9 }); fs.writeFileSync('public/data/lanes.bin', z); console.log(`${points} cross-sections, ${moved} of them on ${Object.keys(out).length} roads whose lanes follow the kerbs, ${(z.length / 1000).toFixed(0)} kB`);
