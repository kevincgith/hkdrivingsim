/** Taxi stands from the Transport Department, as short queues along the kerb. Writes public/data/s/taxis.json: x, z, heading, minus the length with ten times the colour added. How many cabs wait is a guess: the data has only the place and the kind of stand. */
import fs from 'node:fs'; import { nodeRoads } from './roads-node';
const L = (JSON.parse(fs.readFileSync('data/raw/csdi/taxis.json', 'utf8')).list as { a: Record<string, string>; p: number[][] }[]), map = nodeRoads(), out: number[] = [], put: number[][] = []; let far = 0, tight = 0, used = 0, night = 0;
for (const { a, p: [[x, z]] } of L) {
  if (/\((00|22|23)/.test(a.Status_EN)) { night++; continue; } // the game is set in daytime
  const near = map.near(x, z, 22).filter(q => map.edges[q.e].st === 0 && !map.edges[q.e].rt).sort((p, q) => p.d - map.edges[p.e].w / 2 - (q.d - map.edges[q.e].w / 2)), h = near[0]; if (!h) { far++; continue; }
  // A queue faces the way its side of the road runs: on a two-way road the left kerb, seen by the driver.
  const e = map.edges[h.e], s = h.side < 0 ? -1 : 1, back = !e.ow && s > 0, cab = /lantau/i.test(a.Status_EN) ? 2 : /urban|harbour/i.test(a.Status_EN) ? 0 : 1, n = 2 + Math.floor(Math.abs(Math.sin(x * 3.1 + z * 7.7)) * 3); let k = 0;
  for (let i = 0; i < n; i++) { const t = h.s + (i - (n - 1) / 2) * 5.7; if (t < 20 || t > e.len - 20) continue; /* a bus turning in needs the room */ const p = map.pose(h.e * 2, t), o = (e.w / 2 - 1.05) * s, X = p.x - p.fz * o, Z = p.z + p.fx * o; if (put.some(q => Math.hypot(q[0] - X, q[1] - Z) < 5)) continue; const f = back ? -1 : 1; put.push([X, Z]); out.push(+X.toFixed(2), +Z.toFixed(2), +Math.atan2(p.fx * f, -p.fz * f).toFixed(3), -(cab * 10 + 5)); k++; }
  if (k) used++; else tight++;
}
fs.writeFileSync('public/data/s/taxis.json', JSON.stringify(out)); console.log(`${L.length} stands in the data, ${used} placed with ${out.length / 4} cabs, ${far} not beside a drawn road, ${tight} on a road too short or already taken, ${night} open at night only`);
