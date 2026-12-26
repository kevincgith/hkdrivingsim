/** Road surfaces of the flyovers in the Lands Department's 3D models, as a second measurement of how high each deck lies. */
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { ORIGIN } from '../src/config/areas';
const DIR = 'data/raw/b3dinfra', C = 6; type T = number[];
/** Gives the heights of all level faces above or below a point, highest first. */
export function deckModels(): { at: (x: number, z: number) => number[]; faces: number } {
  const cells = new Map<string, T[]>(); let faces = 0; if (!fs.existsSync(DIR)) return { at: () => [], faces };
  const seen = new Set<string>(); for (const s of fs.readdirSync(DIR)) { if (!fs.existsSync(`${DIR}/${s}/done`)) continue; for (const f of fs.readdirSync(`${DIR}/${s}`)) { if (!f.endsWith('.json.gz') || seen.has(f)) continue; seen.add(f); const { m, prims } = JSON.parse(gunzipSync(fs.readFileSync(`${DIR}/${s}/${f}`)).toString());
    for (const q of prims) { const P = (i: number) => { const [x, y, z] = [q.p[i * 3], q.p[i * 3 + 1], q.p[i * 3 + 2]]; return [m[0] * x + m[4] * y + m[8] * z + m[12] - ORIGIN.e, m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14] + ORIGIN.n]; };
      for (let i = 0; i < q.i.length; i += 3) { const a = P(q.i[i]), b = P(q.i[i + 1]), c = P(q.i[i + 2]), u = b.map((v, j) => v - a[j]), v = c.map((w, j) => w - a[j]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], L = Math.hypot(...n); /* level faces that look up */ if (L < .3 || n[1] < L * .97) continue; faces++;
        const [x0, x1] = [Math.min(a[0], b[0], c[0]), Math.max(a[0], b[0], c[0])], [z0, z1] = [Math.min(a[2], b[2], c[2]), Math.max(a[2], b[2], c[2])], t = [...a, ...b, ...c]; for (let I = Math.floor(x0 / C); I <= x1 / C; I++) for (let J = Math.floor(z0 / C); J <= z1 / C; J++) { const k = `${I}_${J}`, l = cells.get(k); if (l) l.push(t); else cells.set(k, [t]); } } } } }
  return { faces, at: (x, z) => { const o: number[] = []; for (const t of cells.get(`${Math.floor(x / C)}_${Math.floor(z / C)}`) ?? []) { const D = (t[3] - t[0]) * (t[8] - t[2]) - (t[6] - t[0]) * (t[5] - t[2]), p = ((x - t[0]) * (t[8] - t[2]) - (t[6] - t[0]) * (z - t[2])) / D, r = ((t[3] - t[0]) * (z - t[2]) - (x - t[0]) * (t[5] - t[2])) / D; if (p >= 0 && r >= 0 && p + r <= 1) o.push(t[1] + p * (t[4] - t[1]) + r * (t[7] - t[1])); } return o.sort((a, b) => b - a); } };
}
