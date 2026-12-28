/** Turns thin strips of paving that lie across a driving lane back into road. The survey draws the edging stones at entrances and old kerb lines as outlines some 25 cm wide, and streets:build
 * takes those for raised kerbs. Cars drive over these, so they are level with the road. Run after streets:build and lanes:build, before seams:build. Running it again changes nothing. Usage: npm run slivers:build */
import fs from 'node:fs'; import { gunzipSync, gzipSync } from 'node:zlib'; import { nodeRoads } from './roads-node'; import { TILE } from '../src/config/areas';
type P = [number, number]; const D = 'public/data/s/', THIN = .45, m = nodeRoads(true), side = (p: P, q: P, r: P) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]), meet = (a: P, b: P, c: P, d: P) => side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0;
/** Whether the middle of a lane runs over this side of a strip, and not just along it. Long strips are real dividers unless a lane crosses them squarely. */
function crossed(a: P, b: P, long: number): boolean {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < .3) return false;
  for (const h of m.near(a[0], a[1], 9)) { const e = m.edges[h.e]; if (e.st !== 0) continue; for (const d of [h.e * 2, h.e * 2 + 1]) { if (!m.open(d)) continue; const s = d & 1 ? e.len - h.s : h.s, n = e.ow ? Math.max(1, e.ln || 1) : 1, [lo, hi] = m.span(d, s), first = m.laneOffset(d, s), w = (hi - lo) / n;
    for (let c = 0; c < n; c++) for (let u = Math.max(0, s - 6); u < Math.min(e.len, s + 6); u += 2) { const p = m.pose(d, u), q = m.pose(d, Math.min(e.len, u + 2)), o = first + c * w; if (Math.abs((b[0] - a[0]) * p.fz - (b[1] - a[1]) * p.fx) / L < (long > 12 ? .8 : .5)) continue; if (meet(a, b, [p.x - p.fz * o, p.z + p.fx * o], [q.x - q.fz * o, q.z + q.fx * o])) return true; } } }
  return false;
}
/** Strips and railings of the survey that Street View (January 2024) and the satellite picture show to be open road, each by its first point. */
const AWAY: P[] = [[7693.8, 565.8], [7687.7, 578.7], [2149.3, -358.9], [2149.8, -357.7], [2157, -363.9]], away = (p: P) => AWAY.some(a => Math.hypot(a[0] - p[0], a[1] - p[1]) < .15);
/** The divider of Caroline Hill Road was drawn on across the zebra crossing. Its railing starts south of the crossing, and so does the kerb now. */
const TRIM: { at: P; z: number }[] = [{ at: [2141.9, -350.7], z: -344.9 }];
const trim = (l: P[], z: number) => l.flatMap((a, i): P[] => { const b = l[(i + 1) % l.length], t = (z - a[1]) / (b[1] - a[1]); return [...(a[1] >= z ? [a] : []), ...((a[1] >= z) !== (b[1] >= z) ? [[a[0] + (b[0] - a[0]) * t, z] as P] : [])]; });
let n = 0, metres = 0, squares = 0, kept = 0;
for (const f of fs.readdirSync(D)) { const q = f.match(/^(-?\d+)_(-?\d+)\.bin$/); if (!q) continue; const S = JSON.parse(gunzipSync(fs.readFileSync(D + f)).toString()) as Record<string, number[][][]>; let changed = false;
  { const r = S.rails as unknown as [number, number, number[]][], keep = r.filter(([, up, v]) => up || !away([+q[1] * TILE + v[0] / 100, +q[2] * TILE + v[1] / 100])); if (keep.length < r.length) { S.rails = keep as unknown as number[][][]; changed = true; } }
  /* a strip that carries a railing is a real kerb, wherever the lanes are thought to run */ const bars: [P, P][] = []; for (const [, up, v] of S.rails as unknown as [number, number, number[]][]) { if (up) continue; let x = 0, y = 0, last: P | null = null; for (let i = 0; i < v.length; i += 2) { x += v[i]; y += v[i + 1]; const c: P = [+q[1] * TILE + x / 100, +q[2] * TILE + y / 100]; if (last) bars.push([last, c]); last = c; } }
  const railed = (l: P[]) => l.some(([x, z]) => bars.some(([a, b]) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(a[0] + dx * t - x, a[1] + dz * t - z) < .5; }));
  for (const it of S.strip ?? []) { let x = 0, y = 0; const v = it[0], l: P[] = []; for (let i = 0; i < v.length; i += 2) { x += v[i]; y += v[i + 1]; l.push([+q[1] * TILE + x / 100, +q[2] * TILE + y / 100]); } const c = TRIM.find(c => Math.hypot(c.at[0] - l[0][0], c.at[1] - l[0][1]) < .15); if (!c) continue;
    const pack = (r: P[]) => { let u = 0, w = 0; return r.flatMap(p => { const a = Math.round((p[0] - +q[1] * TILE) * 100), b = Math.round((p[1] - +q[2] * TILE) * 100), d = [a - u, b - w]; u = a; w = b; return d; }); }, gone = [...l].map(p => [p[0], -p[1]] as P); it[0] = pack(trim(l, c.z)); S.road.push([pack(trim(gone, -c.z).map(p => [p[0], -p[1]] as P))]); changed = true; }
  for (const k of ['walk', 'strip']) { if (!S[k]) continue; S[k] = S[k].filter(it => { let x = 0, y = 0, A = 0, R = 0; const v = it[0], l: P[] = []; for (let i = 0; i < v.length; i += 2) { x += v[i]; y += v[i + 1]; l.push([+q[1] * TILE + x / 100, +q[2] * TILE + y / 100]); } if (l.length < 3 || it.length > 1) return true;
    l.forEach((a, i) => { const b = l[(i + 1) % l.length]; A += a[0] * b[1] - b[0] * a[1]; R += Math.hypot(b[0] - a[0], b[1] - a[1]); }); if (!away(l[0]) && (R < 3 || Math.abs(A) / R > THIN || !l.some((a, i) => crossed(a, l[(i + 1) % l.length], R / 2)) || railed(l))) return true;
    /* a few squares hold a second, cleaned-up copy of the paving, which is the one that is drawn */ if (k === 'walk' && S.walkFill) { const i = S.walkFill.findIndex(w => w.length === 1 && w[0].join() === v.join()); if (i < 0) { kept++; return true; } S.walkFill.splice(i, 1); }
    S.road.push(it); S.roadFill?.push(it); changed = true; n++; metres += R / 2; return false; }); }
  if (changed) { squares++; fs.writeFileSync(D + f, gzipSync(JSON.stringify(S), { level: 9 })); } }
console.log(`${n} thin strips across lanes made level, ${(metres / 1000).toFixed(1)} km in ${squares} squares; ${kept} left alone`);
