/**
 * Road strips are only as wide as their own road, so thin holes are left where roads split, merge or run side by side.
 * This finds ground-level gaps up to WIDE metres across, and enclosed ones up to AREA square metres. They are filled with
 * plain concrete, not road, because the data does not say what is there. Wider gaps show the ground.
 */
import type { RoadMap } from '../m1-data/graph';
export const WIDE = 4, AREA = 45; const M = 8, AXES = [[1, 0], [0, 1], [1, 1], [1, -1]];
/** Returns the 1 m cells to fill, by their low corner, for the square that starts at x0, z0. */
export function gaps(map: RoadMap, edges: number[], x0: number, z0: number, size: number): [number, number][] {
  const n = size + M * 2, g = new Uint8Array(n * n), ox = x0 - M, oz = z0 - M;
  for (const e of edges) {
    const E = map.edges[e], r = E.w / 2; if (E.st !== 0) continue;
    for (let q = 1; q < E.cum.length; q++) {
      const x = E.pts[q * 3 - 3] - ox, z = E.pts[q * 3 - 1] - oz, bx = E.pts[q * 3] - ox, bz = E.pts[q * 3 + 2] - oz, dx = bx - x, dz = bz - z, L = dx * dx + dz * dz;
      for (let j = Math.max(0, Math.floor(Math.min(z, bz) - r)); j <= Math.min(n - 1, Math.ceil(Math.max(z, bz) + r)); j++) for (let i = Math.max(0, Math.floor(Math.min(x, bx) - r)); i <= Math.min(n - 1, Math.ceil(Math.max(x, bx) + r)); i++) {
        const px = i + .5 - x, pz = j + .5 - z, k = L ? Math.max(0, Math.min(1, (px * dx + pz * dz) / L)) : 0; if (Math.hypot(px - dx * k, pz - dz * k) < r) g[j * n + i] = 1;
      }
    }
  }
  const out = new Set<number>(), reach = (i: number, j: number, a: number, b: number) => { const step = a && b ? 1.414 : 1; for (let k = 1; k * step <= WIDE + 1; k++) { const u = i + a * k, v = j + b * k; if (u < 0 || v < 0 || u >= n || v >= n) return 99; if (g[v * n + u] === 1) return (k - .5) * step; } return 99; };
  for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) if (!g[j * n + i] && AXES.some(([a, b]) => { const f = reach(i, j, a, b); return f < 99 && f + reach(i, j, -a, -b) <= WIDE; })) out.add(j * n + i);
  for (let s = 0; s < g.length; s++) {
    if (g[s]) continue; const q = [s]; g[s] = 2; let open = false;
    for (let k = 0; k < q.length; k++) { const i = q[k] % n, j = (q[k] / n) | 0; if (!i || !j || i === n - 1 || j === n - 1) { open = true; } for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = i + a, v = j + b, c = v * n + u; if (u >= 0 && v >= 0 && u < n && v < n && !g[c]) { g[c] = 2; q.push(c); } } }
    if (!open && q.length <= AREA) for (const c of q) out.add(c);
  }
  return [...out].map(c => [c % n - M, ((c / n) | 0) - M]).filter(([i, j]) => i >= 0 && j >= 0 && i < size && j < size).map(([i, j]) => [x0 + i, z0 + j] as [number, number]);
}
