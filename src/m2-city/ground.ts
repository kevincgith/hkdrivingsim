import type { Moved } from './walls';
const HOLE = -32768, SEA = -60;
/** How far each point of the 5 m ground grid was shifted to the foot of a wall, in hundredths of a step: x, z. */
export function shifts(m: Moved | null): Int8Array { if (!m) return new Int8Array(0); const o = new Int8Array(m.on.length * 2); for (let k = 0; k < m.on.length; k++) if (m.on[k]) { o[k * 2] = Math.round(m.x[k] * 100); o[k * 2 + 1] = Math.round(m.z[k] * 100); } return o; }
/** Height of the ground as drawn, `u` and `v` metres into a square: on the same triangles, with the points beside walls where they were shifted to. Null over a hole or the sea. */
export function groundHeight(hs: Int16Array, sh: Int8Array, u: number, v: number): number | null {
  const N = Math.sqrt(hs.length), U = u / 5, V = v / 5, i = Math.max(0, Math.min(N - 2, Math.floor(U))), j = Math.max(0, Math.min(N - 2, Math.floor(V))), a = U - i, b = V - j; let y = 0, w = 0;
  for (const [p, q, f] of [[0, 0, (1 - a) * (1 - b)], [1, 0, a * (1 - b)], [0, 1, (1 - a) * b], [1, 1, a * b]]) { const h = hs[(j + q) * N + i + p]; if (h === HOLE || h <= SEA) { if (f > .3) return null; continue; } y += h / 20 * f; w += f; }
  if (!w) return null; if (w < .999) return y / w;
  const side = (A: number, B: number, C: number) => { const x = (k: number) => k % N + (sh.length ? sh[k * 2] / 100 : 0), z = (k: number) => Math.floor(k / N) + (sh.length ? sh[k * 2 + 1] / 100 : 0), ax = x(A), az = z(A), bx = x(B) - ax, bz = z(B) - az, cx = x(C) - ax, cz = z(C) - az, d = bx * cz - bz * cx; if (Math.abs(d) < 1e-6) return null; const s = ((U - ax) * cz - (V - az) * cx) / d, t = (bx * (V - az) - bz * (U - ax)) / d; return s < -1e-4 || t < -1e-4 || s + t > 1.0001 ? null : (hs[A] + (hs[B] - hs[A]) * s + (hs[C] - hs[A]) * t) / 20; };
  for (const [p, q] of sh.length ? [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]] : [[0, 0]]) { const I = i + p, J = j + q; if (I < 0 || J < 0 || I > N - 2 || J > N - 2) continue; const A = J * N + I, B = A + 1, C = A + N, D = C + 1; if ([A, B, C, D].some(k => hs[k] === HOLE || hs[k] <= SEA)) continue; const flat = Math.abs(hs[A] - hs[D]) < Math.abs(hs[B] - hs[C]), h = flat ? side(A, C, D) ?? side(A, D, B) : side(A, C, B) ?? side(B, C, D); if (h !== null) return h; }
  return y;
}
