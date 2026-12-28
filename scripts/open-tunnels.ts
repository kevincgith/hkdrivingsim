/** Opens the stretches of road that the records call a tunnel but that lie under the open sky, and gives them their real heights. A road that is covered for part of its length is split at the tunnel's mouths; the pieces share its number.
 * Heights come from the Lands Department's 5 m ground survey; for the slip road at Quarry Bay, whose canopy hides the ground, from the room needed under the two ramps and from Street View by eye (DECISIONS.md, entry 270).
 * Run after heights:mend; running it again changes nothing. Usage: npm run tunnels:open */
import fs from 'node:fs'; import { gunzipSync, gzipSync } from 'node:zlib'; import type { RawEdge, RoadFile } from '../src/m1-data/types';
/** By the Transport Department's road number. `open` drops the tunnel altogether; `roof` is the part that really is covered, in metres along the road; `at` lists heights along it. */
export const OPENED: Record<number, { open?: 1; roof?: [number, number]; at: [number, number][] }> = {
  34957: { open: 1, at: [[0, 13.4], [41, 12.5]] },
  15838: { roof: [154, 198], at: [[0, 12.5], [17, 12], [34, 11.7], [51, 11], [67, 10.3], [84, 9.9], [101, 9.6], [118, 9], [152, 8.8], [200, 8.9], [219, 9.7], [237, 10.6]] },
  15841: { open: 1, at: [[0, 10.6], [30, 11.2], [70, 11.4], [95, 11], [117, 10.5]] },
  15840: { roof: [152, 198], at: [[0, 10.9], [26, 11.3], [60, 11.9], [100, 11.4], [125, 10.6], [150, 9.2], [160, 8.9], [205, 8.8], [236, 9], [262, 9.8], [288, 10.7], [314, 11.1], [340, 11.9], [368, 12.6]] },
  // The roads that join them had been drawn down towards the false tunnel.
  15839: { at: [[0, 12.6], [38, 13.9], [66, 14.4], [96, 14.7]] }, 35620: { at: [[368, 14.7], [398, 13.9], [430, 13.4]] }, 35667: { at: [[0, 13.4], [60, 9.8]] }, 17277: { at: [[0, 10.5], [18, 10.3]] }, 17276: { at: [[0, 10.9], [28, 10.9]] }, 3279: { at: [[133, 11], [170, 10.3]] }, 17269: { at: [[0, 10.3], [40, 9.3]] },
  26254: { open: 1, at: [[0, -.7], [14, -1.1], [30, -1], [158, 8.5]] }, 26455: { at: [[0, 8.5], [96, 15.6]] },
};
if (process.argv[1]?.endsWith('open-tunnels.ts')) {
  const F = 'public/data/roads.bin', file: RoadFile = JSON.parse(gunzipSync(fs.readFileSync(F)).toString()), log: string[] = []; let changed = 0;
  type V = [number, number, number]; const read = (p: number[]): V[] => { let x = 0, z = 0, y = 0; const l: V[] = []; for (let i = 0; i < p.length; i += 3) l.push([x += p[i], z += p[i + 1], y += p[i + 2]]); return l; }, pack = (l: V[]) => l.flatMap((v, i) => (i ? v.map((c, k) => c - l[i - 1][k]) : [...v]));
  for (const [id, { open, roof, at }] of Object.entries(OPENED)) {
    const same = file.edges.filter(e => e.id === +id); if (!same.length) throw new Error(`road ${id} is gone`); if (same.length > 1) { log.push(`${id}: already split`); continue; }
    const E = same[0], e = file.edges.indexOf(E), from = at[0][0], to = at[at.length - 1][0], want = (s: number) => { for (let i = 1; i < at.length; i++) if (s <= at[i][0]) { const [a, b] = [at[i - 1], at[i]]; return a[1] + (b[1] - a[1]) * (s - a[0]) / (b[0] - a[0]); } return at[at.length - 1][1]; };
    // Points at every entry of the table, every 12 m between them, and at the mouths.
    const src = read(E.p), cum = [0]; for (let i = 1; i < src.length; i++) cum.push(cum[i - 1] + Math.hypot(src[i][0] - src[i - 1][0], src[i][1] - src[i - 1][1]) / 10); const len = cum[cum.length - 1], put = (s: number): V => { let i = 1; while (i < cum.length - 1 && cum[i] < s) i++; const t = (s - cum[i - 1]) / (cum[i] - cum[i - 1] || 1), a = src[i - 1], b = src[i]; return [0, 1, 2].map(k => Math.round(a[k] + (b[k] - a[k]) * t)) as V; };
    const S = [...cum]; for (const s of [...at.map(a => a[0]), ...(roof ?? []), ...Array.from({ length: Math.floor(len / 12) }, (_, i) => (i + 1) * 12)]) if (s > .5 && s < len - .5 && (roof?.includes(s) || !S.some(q => Math.abs(q - s) < 1.5))) S.push(s); S.sort((a, b) => a - b);
    let most = 0; const pts = S.map(s => { const v = put(s); if (s >= from && s <= to) { const y = Math.round(want(s) * 100); most = Math.max(most, Math.abs(y - v[2])); v[2] = y; } return v; }); if (open && E.st === 2) { E.st = 0; E.ss = 1; changed++; } if (most > 2) changed++;
    if (!roof) { E.p = pack(pts); log.push(`${id}: moved up to ${(most / 100).toFixed(1)} m${open ? ', now open' : ''}`); continue; }
    const cut = roof.map(r => S.findIndex(s => Math.abs(s - r) < .01)), n = file.nodes.length; for (const c of cut) file.nodes.push([pts[c][0] / 10, pts[c][1] / 10]); const end = E.b, e1 = file.edges.length, e2 = e1 + 1, part = (a: number, b: number, i: number, j: number, st: 0 | 2): RawEdge => ({ ...E, a, b, st, ...(st ? {} : { ss: 1 as const }), p: pack(pts.slice(i, j + 1)) });
    const p1 = part(n, n + 1, cut[0], cut[1], 2), p2 = part(n + 1, end, cut[1], pts.length - 1, 0); file.edges[e] = part(E.a, n, 0, cut[0], 0); file.edges.push(p1, p2); changed++;
    // Turns out of its far end now start on the last piece, and those that pass through take in all three.
    for (const t of file.turns) { if (!t.e.includes(e)) continue; const first = t.e[0] === e && t.end === 1; t.e = t.e.flatMap((q, i) => (q !== e ? [q] : i === 0 ? [first ? e2 : e] : i === t.e.length - 1 ? [t.e.length > 1 && [file.edges[t.e[i - 1]]?.a, file.edges[t.e[i - 1]]?.b].includes(end) ? e2 : e] : [e, e1, e2])); }
    for (const q of [...file.nsr]) if (q.e === e) { const [a, b] = [q.f, q.t]; [[e, 0, roof[0]], [e1, roof[0], roof[1]], [e2, roof[1], len]].forEach(([k, u, v]) => { const f = Math.max(a, u), t = Math.min(b, v); if (t - f >= 3) file.nsr.push({ ...q, e: k, f: Math.round(f - u), t: Math.round(t - u) }); }); file.nsr.splice(file.nsr.indexOf(q), 1); }
    log.push(`${id}: moved up to ${(most / 100).toFixed(1)} m, covered only from ${roof[0]} to ${roof[1]} m of ${len.toFixed(0)}; pieces ${e}, ${e1}, ${e2}`); }
  if (changed) fs.writeFileSync(F, gzipSync(JSON.stringify(file), { level: 9 })); console.log(log.join('\n')); console.log(`${changed} changes`);
}
