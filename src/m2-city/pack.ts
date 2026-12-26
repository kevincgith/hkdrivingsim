/** Packs the shapes of the photo buildings so that gzip can shrink them well, without losing anything. Numbers are stored as steps from the one before, and their low and high bytes apart.
 * Plain layout, as the graphics card wants it: int32 sheets, then for each sheet int32 corners and int32 indices, then for each sheet int16 x, y, z, 0 and uint16 u, v per corner, and the uint32 indices.
 * Packed layout: the same head with the number of sheets negative, then the bytes. Files in the plain layout are still read, since browsers may hold old ones. */
const zig = (d: number) => (d << 1) ^ (d >> 31), zag = (v: number) => (v >>> 1) ^ -(v & 1);
interface Sheet { P: Int16Array; T: Uint16Array; I: Uint32Array }
export function sheetsOf(b: ArrayBuffer): Sheet[] { const n = new Int32Array(b, 0, 1)[0], h = new Int32Array(b, 4, n * 2), l: Sheet[] = []; let o = 4 + n * 8; for (let s = 0; s < n; s++) { const v = h[s * 2], i = h[s * 2 + 1]; l.push({ P: new Int16Array(b, o, v * 4), T: new Uint16Array(b, o + v * 8, v * 2), I: new Uint32Array(b, o + v * 12, i) }); o += v * 12 + i * 4; } return l; }
export function pack(sheets: { P: ArrayLike<number>; T: ArrayLike<number>; I: ArrayLike<number> }[]): Uint8Array {
  const n = sheets.length; let size = 4 + n * 8; for (const s of sheets) size += s.P.length / 4 * 10 + s.I.length * 3; const out = new Uint8Array(size), head = new DataView(out.buffer); head.setInt32(0, -n, true); sheets.forEach((s, i) => { head.setInt32(4 + i * 8, s.P.length / 4, true); head.setInt32(8 + i * 8, s.I.length, true); });
  let o = 4 + n * 8; const steps = (a: ArrayLike<number>, from: number, by: number) => { const c = a.length / by; let last = 0; for (let i = 0; i < c; i++) { const v = a[i * by + from], z = zig(((v - last) << 16) >> 16); last = v; out[o + i] = z & 255; out[o + c + i] = (z >> 8) & 255; } o += c * 2; };
  for (const s of sheets) { for (let i = 3; i < s.P.length; i += 4) if (s.P[i]) throw new Error('The fourth number of a corner must be 0'); for (let k = 0; k < 3; k++) steps(s.P, k, 4); } for (const s of sheets) for (let k = 0; k < 2; k++) steps(s.T, k, 2);
  /* an index is stored as how far it lies below the first corner not yet used */ for (const s of sheets) { const c = s.I.length; let top = 0; for (let i = 0; i < c; i++) { const v = s.I[i], z = zig(top - v); if (z >>> 24) throw new Error('A building sheet has too many corners'); if (v >= top) top = v + 1; out[o + i] = z & 255; out[o + c + i] = (z >> 8) & 255; out[o + c * 2 + i] = z >> 16; } o += c * 3; }
  return out;
}
/** The plain layout again, from either kind of file. */
export function unpack(b: ArrayBuffer): ArrayBuffer {
  const h = new Int32Array(b, 0, 1)[0]; if (h >= 0) return b; const n = -h, H = new Int32Array(b, 4, n * 2), q = new Uint8Array(b); let size = 4 + n * 8; for (let i = 0; i < n; i++) size += H[i * 2] * 12 + H[i * 2 + 1] * 4; const out = new ArrayBuffer(size), head = new Int32Array(out, 0, 1 + n * 2); head[0] = n; head.set(H, 1); const l = sheetsOf(out);
  let o = 4 + n * 8; const steps = (a: Int16Array | Uint16Array, from: number, by: number) => { const c = a.length / by; let v = 0; for (let i = 0, k = from; i < c; i++, k += by) { v += zag(q[o + i] | (q[o + c + i] << 8)); a[k] = v; } o += c * 2; };
  for (const s of l) for (let k = 0; k < 3; k++) steps(s.P, k, 4); for (const s of l) for (let k = 0; k < 2; k++) steps(s.T, k, 2);
  for (const { I } of l) { const c = I.length; let top = 0; for (let i = 0; i < c; i++) { const v = top - zag(q[o + i] | (q[o + c + i] << 8) | (q[o + c * 2 + i] << 16)); I[i] = v; if (v >= top) top = v + 1; } o += c * 3; } return out;
}
/** Ground squares get the same treatment for their heights: each is stored as how far it is from what its three neighbours suggest. The width of the square is negative in a packed file; everything after the heights is left as it is. */
const heights = (b: Uint8Array, way: 1 | -1): Uint8Array => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength), W = v.getInt32(0, true); if (W * way < 0) return b; const N = Math.abs(W), out = new Uint8Array(b) /* slice() on a Node buffer would share its memory */, M = N * N, d = new DataView(out.buffer), h = new Int16Array(M); d.setInt32(0, -W, true);
  for (let i = 0; i < M; i++) { const x = i % N, up = i >= N, hint = x && up ? h[i - 1] + h[i - N] - h[i - N - 1] : x ? h[i - 1] : up ? h[i - N] : 0; if (way > 0) { h[i] = v.getInt16(8 + i * 2, true); const z = zig(((h[i] - hint) << 16) >> 16); out[8 + i] = z & 255; out[8 + M + i] = (z >> 8) & 255; } else { h[i] = hint + zag(b[8 + i] | (b[8 + M + i] << 8)); d.setInt16(8 + i * 2, h[i], true); } } return out; };
export const packGround = (b: Uint8Array) => heights(b, 1), unpackGround = (b: Uint8Array) => heights(b, -1);
