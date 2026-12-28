/** Sets right the few stretches of raised road whose heights the fits get wrong, from surveyed heights, the 3D models or the undisturbed road on either side. Run after smooth:build; running it again changes nothing. Usage: npm run heights:mend */
import fs from 'node:fs'; import { gunzipSync, gzipSync } from 'node:zlib'; import { nodeRoads } from './roads-node'; import type { RoadFile } from '../src/m1-data/types';
/** By the Transport Department's road number: metres along the road and the height there. Between two entries the road runs straight. */
const MEND: Record<number, { why: string; at: [number, number][] }> = {
  26354: { why: 'Lantau Link, lower deck: the two decks were drawn towards each other where their centre lines cross on the map', at: [[1059, 49.3], [1203, 51.8]] },
  8905: { why: 'Lantau Link, upper deck: the same place', at: [[1059, 55.2], [1203, 57.8]] },
  19830: { why: 'Sassoon Road: sagged up to 3.7 m below the 3D model and four surveyed heights', at: [[0, 137.2], [14, 137.6], [28, 136.9], [56, 135.4], [84, 133.8], [98, 133.2]] },
};
const F = 'public/data/roads.bin', map = nodeRoads(), file: RoadFile = JSON.parse(gunzipSync(fs.readFileSync(F)).toString()); let n = 0;
for (const [id, { why, at }] of Object.entries(MEND)) { const e = map.edges.findIndex(e => e.id === +id); if (e < 0) throw new Error(`road ${id} is gone`); const E = map.edges[e], end = at[at.length - 1][0], want = (s: number) => { for (let i = 1; i < at.length; i++) if (s <= at[i][0]) { const [a, b] = [at[i - 1], at[i]]; return a[1] + (b[1] - a[1]) * (s - a[0]) / (b[0] - a[0]); } return at[at.length - 1][1]; };
  const p = file.edges[e].p; let x = 0, z = 0, y = 0, s = 0, most = 0; const l = Array.from({ length: p.length / 3 }, (_, i) => { const px = x, pz = z; x += p[i * 3]; z += p[i * 3 + 1]; y += p[i * 3 + 2]; if (i) s += Math.hypot(x - px, z - pz) / 10; const v = [x, z, y]; /* the ends belong to the roads that meet there */ if (i && i < p.length / 3 - 1 && s >= at[0][0] && s <= end) { const h = Math.round(want(s) * 100); most = Math.max(most, Math.abs(h - y)); v[2] = h; } return v; });
  file.edges[e].p = l.flatMap((v, i) => (i ? v.map((c, k) => c - l[i - 1][k]) : v)); if (most > 1) n++; console.log(`${map.name(e).en} ${id}: moved up to ${(most / 100).toFixed(2)} m of ${E.len.toFixed(0)} m. ${why}`); }
if (n) fs.writeFileSync(F, gzipSync(JSON.stringify(file), { level: 9 })); console.log(`${n} roads changed`);
