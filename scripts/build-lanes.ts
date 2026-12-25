/** Where the tarmac really lies beside each road's recorded centre line: public/data/lanes.bin. Measured across the surveyed streets every 6 m, so that lanes keep inside
 * the kerbs. Only roads whose recorded width does not fit are listed. Run after build-streets. Usage: npm run lanes:build */
import fs from 'node:fs'; import { gunzipSync, gzipSync } from 'node:zlib'; import { nodeRoads } from './roads-node'; import { TILE } from '../src/config/areas'; import { tarmac } from './tarmac'; import { SPAN } from '../src/m1-data/graph';
const map = nodeRoads();
// Railings and crash barriers on the tarmac, 3 m at a time. Lanes stay clear of those that run along the road, as they do of kerbs. Small circles are bollards.
type P = [number, number]; const C = 12, rail = new Map<string, [P, P][]>(), SQ = 'public/data/s';
for (const f of fs.readdirSync(SQ)) { const q = f.match(/^(-?\d+)_(-?\d+)\.bin$/); if (!q) continue; for (const [, up, v] of JSON.parse(gunzipSync(fs.readFileSync(`${SQ}/${f}`)).toString()).rails as [number, number, number[]][]) { if (up) continue; let x = 0, y = 0; const l: P[] = []; for (let i = 0; i < v.length; i += 2) { x += v[i]; y += v[i + 1]; l.push([+q[1] * TILE + x / 100, +q[2] * TILE + y / 100]); } if (l.length > 6 && l.every(p => Math.hypot(p[0] - l[0][0], p[1] - l[0][1]) < 1.6)) continue;
  for (let i = 1; i < l.length; i++) { const [a, b] = [l[i - 1], l[i]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3); for (let k = 0; k < n; k++) { const at = (t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], u = at(k / n), w = at((k + 1) / n), c = `${Math.floor(u[0] / C)}_${Math.floor(u[1] / C)}`, o = rail.get(c); if (o) o.push([u, w]); else rail.set(c, [[u, w]]); } } } }
const out: Record<number, number[]> = {}; let points = 0, moved = 0;
for (const e of [...map.edges].filter(e => e.st === 0).sort((a, b) => Math.floor(a.pts[2] / TILE) - Math.floor(b.pts[2] / TILE) || a.pts[0] - b.pts[0])) {
  const n = Math.max(1, Math.round(e.len / SPAN)), H = e.w / 2, need = 2.3 * Math.max(e.ow ? 1 : 2, e.ln || 1), A: number[] = [], B: number[] = [], A0: number[] = [], B0: number[] = []; /* 0: by the kerbs alone */
  for (let i = 0; i <= n; i++) {
    // The ends lie in junctions, where the tarmac is wide open. The nearest clear cross-section speaks for them.
    const s = Math.max(Math.min(8, e.len / 2), Math.min(Math.max(e.len - 8, e.len / 2), (e.len * i) / n)), p = map.pose(e.i * 2, s), far = H + 7, at = (o: number) => tarmac(p.x - p.fz * o, p.z + p.fx * o); points++;
    if (!at(0)) { A.push(-H); B.push(H); A0.push(-H); B0.push(H); continue; } let l = 0, r = 0; while (l > -far && at(l - .2)) l -= .2; while (r < far && at(r + .2)) r += .2;
    let rl = l, rr = r; { const cx = Math.floor(p.x / C), cz = Math.floor(p.z / C), reach = e.len / n / 2 + 1; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const [u, w] of rail.get(`${cx + i}_${cz + j}`) ?? []) { const L = Math.hypot(w[0] - u[0], w[1] - u[1]); if (L < .05 || Math.abs((w[0] - u[0]) * p.fx + (w[1] - u[1]) * p.fz) / L < .85) continue; for (const [x, z] of [u, w]) { const s = (x - p.x) * p.fx + (z - p.z) * p.fz, o = (z - p.z) * p.fx - (x - p.x) * p.fz; if (Math.abs(s) > reach || Math.abs(o) < .8) continue; if (o > 0) rr = Math.min(rr, o - .4); else rl = Math.max(rl, o + .4); } } }
    // Only a kerb moves a lane. Where another road runs beside this one on the same tarmac, the move ends halfway to it.
    const l0 = l, r0 = r, fitTo = (l: number, r: number) => { let L = l, R = r;
    for (const h of map.near(p.x, p.z, far)) { if (h.e === e.i || map.edges[h.e].st !== 0) continue; /* the next stretch of this road begins further on, it does not run beside */ if (h.s < .3 || h.s > map.edges[h.e].len - .3) continue; const f = map.pose(h.e * 2, h.s); if (Math.abs(f.fx * p.fx + f.fz * p.fz) < .9) continue; const o = (h.z - p.z) * p.fx - (h.x - p.x) * p.fz, W = map.edges[h.e].w / 2; if (Math.abs(o) < 1.5) continue; /* several lines drawn along one carriageway: its lanes fill the tarmac together */ if (e.ow && map.edges[h.e].ow && f.fx * p.fx + f.fz * p.fz > .9 && o > l0 && o < r0 && r0 - l0 < e.w + 3) continue; const m = Math.abs(o) < (H + W) * .6 ? 0 : (o * H) / (H + W); /* 0: already too close to move towards */ if (o > 0) R = Math.min(R, m); else L = Math.max(L, m); }
    let a = -H, b = H; if (l > a) { const d = Math.min(l - a, Math.max(0, R - b)); a += d; b += d; a = Math.max(a, l); } else if (r < b) { const d = Math.min(b - r, Math.max(0, a - L)); a -= d; b -= d; b = Math.min(b, r); } return [a, b]; };
    // Railings count only where every lane still fits beside them.
    let [a, b] = fitTo(l, r); if (b - a < 2.2) { a = -H; b = H; } A0.push(a); B0.push(b); if (rl > l || rr < r) { const [c, d] = fitTo(rl, rr); if (d - c >= Math.min(b - a, need) - .01) [a, b] = [c, d]; }
    A.push(a); B.push(b);
  }
  // Even out steps, but never lose room that a narrow place needs.
  const even = (v: number[], pick: (...q: number[]) => number) => { const t = v.map((_, i) => pick(...v.slice(Math.max(0, i - 1), i + 2))); return t.map((q, i) => { const l = t.slice(Math.max(0, i - 1), i + 2); return pick(q, l.reduce((x, y) => x + y, 0) / l.length); }); };
  const evened = (A: number[], B: number[]) => { const a = even(A, Math.max).map(v => Math.round((v + H) * 10)), b = even(B, Math.min).map(v => Math.round((v - H) * 10)); a.forEach((v, i) => { if (b[i] / 10 - v / 10 + 2 * H < 2.2) { a[i] = Math.round((A[i] + H) * 10); b[i] = Math.round((B[i] - H) * 10); } }); return [a, b]; };
  // Evening out must not squeeze lanes against a railing either. There the kerbs alone decide.
  const [a, b] = evened(A, B), [a0, b0] = evened(A0, B0), wide = (a: number[], b: number[], i: number) => (b[i] - a[i]) / 10 + 2 * H; a.forEach((_, i) => { if (wide(a, b, i) < Math.min(need, wide(a0, b0, i)) - .01) { a[i] = a0[i]; b[i] = b0[i]; } });
  if (a.some(v => Math.abs(v) > 1) || b.some(v => Math.abs(v) > 1)) { out[e.i] = a.flatMap((v, i) => [v, b[i]]); moved += a.length; }
}
const z = gzipSync(JSON.stringify(out), { level: 9 }); fs.writeFileSync('public/data/lanes.bin', z); console.log(`${points} cross-sections, ${moved} of them on ${Object.keys(out).length} roads whose lanes follow the kerbs, ${(z.length / 1000).toFixed(0)} kB`);
