/** Building outlines for the maps, read from a ground square. */
export interface Print { h: number; q: Float32Array; x: number; z: number; r: number }
/** Height, number of corners, then the corners, one building after another. Very small ones and needless corners are left out. */
export function prints(d: Int16Array, x0: number, z0: number) {
  const o: number[] = []; for (let k = 0; k < d.length;) { const lo = d[k++] / 10, hi = d[k++] / 10; k++; const nr = d[k++]; for (let r = 0; r < nr; r++) { const n = d[k++], q: number[] = []; let A = 0; for (let i = 0; i < n; i++) { const x = x0 + d[k++] / 10, z = z0 + d[k++] / 10, l = q.length; if (!l || Math.hypot(x - q[l - 2], z - q[l - 1]) > 1.5) q.push(x, z); } if (r || q.length < 6) continue; for (let i = 0; i < q.length; i += 2) { const j = (i + 2) % q.length; A += (q[i] - x0) * (q[j + 1] - z0) - (q[j] - x0) * (q[i + 1] - z0); } if (Math.abs(A) > 120) o.push(hi - lo, q.length / 2, ...q); } }
  return new Float32Array(o);
}
export const outlines = (f: Float32Array) => { const o: Print[] = []; for (let i = 0; i < f.length;) { const h = f[i++], n = f[i++], q = f.subarray(i, i += n * 2); let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let k = 0; k < q.length; k += 2) { a = Math.min(a, q[k]); c = Math.max(c, q[k]); b = Math.min(b, q[k + 1]); d = Math.max(d, q[k + 1]); } o.push({ h, q, x: (a + c) / 2, z: (b + d) / 2, r: Math.hypot(c - a, d - b) / 2 }); } return o; };
