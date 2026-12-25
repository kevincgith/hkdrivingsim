/** Looks up whether a place is tarmac on the surveyed streets already built in public/data/s. Null where a square has none. */
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { TILE } from '../src/config/areas';
const C = 10, cache = new Map<string, Map<number, [number, number, number, number][]> | null>();
/** Tarmac outlines of a square, sorted into strips of 10 m. */
const square = (k: string) => {
  let g = cache.get(k); if (cache.size > 60 && g === undefined) for (const o of [...cache.keys()].slice(0, 30)) cache.delete(o); if (g !== undefined) return g; const f = `public/data/s/${k}.bin`; if (!fs.existsSync(f)) { cache.set(k, null); return null; }
  g = new Map(); for (const p of JSON.parse(gunzipSync(fs.readFileSync(f)).toString()).road as number[][][]) for (const r of p) { const P: [number, number][] = []; let a = 0, b = 0; for (let i = 0; i < r.length; i += 2) { a += r[i]; b += r[i + 1]; P.push([a / 100, b / 100]); }
    P.forEach(([x, z], i) => { const [u, v] = P[(i + 1) % P.length]; if (z !== v) for (let j = Math.floor(Math.min(z, v) / C); j <= Math.floor(Math.max(z, v) / C); j++) { const l = g!.get(j); if (l) l.push([x, z, u, v]); else g!.set(j, [[x, z, u, v]]); } }); }
  cache.set(k, g); return g;
};
export const tarmac = (x: number, z: number): boolean | null => { const i = Math.floor(x / TILE), j = Math.floor(z / TILE), g = square(`${i}_${j}`); if (!g) return null; const u = x - i * TILE, v = z - j * TILE; let c = false; for (const [a, b, p, q] of g.get(Math.floor(v / C)) ?? []) if (b > v !== q > v && u < ((p - a) * (v - b)) / (q - b) + a) c = !c; return c; };
/** True where the tarmac runs unbroken from one place to the other. */
export const unbroken = (ax: number, az: number, bx: number, bz: number) => { const n = Math.ceil(Math.hypot(bx - ax, bz - az) / .4); for (let i = 0; i <= n; i++) if (!tarmac(ax + (bx - ax) * i / n, az + (bz - az) * i / n)) return false; return true; };
