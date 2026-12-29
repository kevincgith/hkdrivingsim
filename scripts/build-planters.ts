/** Dividers that are really a concrete planter with low shrubs, waist high, where the survey draws a plain strip. Each was seen on Street View (DECISIONS.md, entry 316). The strip's outline is copied into `plant`, and the game builds the
 * planter on it. Run after streets:build and slivers:build; a second run gives the same result. Usage: npm run planters:build */
import fs from 'node:fs'; import { gunzipSync, gzipSync } from 'node:zlib'; import { TILE } from '../src/config/areas';
/** One point on each planter's outline: Lockhart Road from Luard Road side to Percival Street side. The first block has a railing instead and the last a hedge at kerb height, so they are not here. */
const HERE: [string, number, number][] = [['1_-1', 651.5, -481.3], ['1_-1', 877.1, -481.2], ['1_-1', 1000, -493.8], ['2_-2', 1236.4, -521.1], ['2_-2', 1351.8, -549.8], ['2_-2', 1500, -596.1], ['3_-2', 1690.8, -671.5]];
let n = 0, metres = 0; for (const key of new Set(HERE.map(h => h[0]))) { const f = `public/data/s/${key}.bin`, S = JSON.parse(gunzipSync(fs.readFileSync(f)).toString()), [tx, tz] = key.split('_').map(Number), plant: number[][] = [];
  for (const [k, x, z] of HERE) { if (k !== key) continue; const hit = (S.strip ?? []).filter((p: number[][]) => Math.hypot(tx * TILE + p[0][0] / 100 - x, tz * TILE + p[0][1] / 100 - z) < .15); if (hit.length !== 1) throw new Error(`${hit.length} strips start at ${x}, ${z}`); plant.push(hit[0][0]); n++; let L = 0; for (let i = 2; i < hit[0][0].length; i += 2) L += Math.hypot(hit[0][0][i], hit[0][0][i + 1]) / 200; metres += L; }
  const was = JSON.stringify(S.plant); S.plant = plant; if (was !== JSON.stringify(plant)) fs.writeFileSync(f, gzipSync(JSON.stringify(S), { level: 9 })); }
console.log(`${n} planters, about ${metres.toFixed(0)} m`);
