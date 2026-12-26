/** Turns a picture sheet into compressed graphics-card texture data (BC1, an eighth of the memory), with all its smaller sizes. */
import { get } from './store';
const S = 4;
function shrink(d: Uint8ClampedArray, w: number, h: number): Uint8ClampedArray { const n = Math.max(1, w >> 1), m = Math.max(1, h >> 1), o = new Uint8ClampedArray(n * m * 4), dx = w > 1 ? 4 : 0, dy = h > 1 ? w * 4 : 0; for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) { const a = (y * (h > 1 ? 2 : 1) * w + x * (w > 1 ? 2 : 1)) * 4, b = a + dy, q = (y * n + x) * 4; for (let k = 0; k < 3; k++) o[q + k] = (d[a + k] + d[a + dx + k] + d[b + k] + d[b + dx + k] + 2) >> 2; o[q + 3] = 255; } return o; }
export function bc1(d: Uint8ClampedArray, w: number, h = w): Uint8Array {
  const n = Math.max(1, w >> 2), rows = Math.max(1, h >> 2), out = new Uint8Array(n * rows * 8), px = new Int32Array(48); let at = 0;
  for (let by = 0; by < rows; by++) for (let bx = 0; bx < n; bx++, at += 8) {
    let mr = 0, mg = 0, mb = 0; if (w >= S && h >= S) for (let y = 0, k = 0; y < S; y++) { let i = ((by * 4 + y) * w + bx * 4) * 4; for (let x = 0; x < S; x++, i += 4, k += 3) { mr += px[k] = d[i]; mg += px[k + 1] = d[i + 1]; mb += px[k + 2] = d[i + 2]; } } else for (let y = 0, k = 0; y < S; y++) for (let x = 0; x < S; x++, k += 3) { const i = (Math.min(h - 1, by * 4 + y) * w + Math.min(w - 1, bx * 4 + x)) * 4; mr += px[k] = d[i]; mg += px[k + 1] = d[i + 1]; mb += px[k + 2] = d[i + 2]; } mr /= 16; mg /= 16; mb /= 16;
    // The main direction the colours vary in, found by repeated multiplication.
    let rr = 0, rg = 0, rb = 0, gg = 0, gb = 0, bb = 0; for (let k = 0; k < 48; k += 3) { const r = px[k] - mr, g = px[k + 1] - mg, b = px[k + 2] - mb; rr += r * r; rg += r * g; rb += r * b; gg += g * g; gb += g * b; bb += b * b; }
    let ax = rr, ay = rg, az = rb; if (gg > rr && gg > bb) { ax = rg; ay = gg; az = gb; } else if (bb > rr) { ax = rb; ay = gb; az = bb; } if (rr + gg + bb < 1e-6) ax = ay = az = 1; else for (let i = 0; i < 2; i++) { const x = ax * rr + ay * rg + az * rb, y = ax * rg + ay * gg + az * gb, z = ax * rb + ay * gb + az * bb, m = Math.max(Math.abs(x), Math.abs(y), Math.abs(z)); if (m < 1e-6) break; ax = x / m; ay = y / m; az = z / m; } const l = Math.sqrt(ax * ax + ay * ay + az * az); ax /= l; ay /= l; az /= l;
    let lo = 1e9, hi = -1e9; for (let k = 0; k < 48; k += 3) { const t = (px[k] - mr) * ax + (px[k + 1] - mg) * ay + (px[k + 2] - mb) * az; if (t < lo) lo = t; if (t > hi) hi = t; } const inset = (hi - lo) / 24; lo += inset; hi -= inset;
    const q = (v: number, m: number) => Math.max(0, Math.min(m, Math.round(v * m / 255))), pack = (t: number) => (q(mr + ax * t, 31) << 11) | (q(mg + ay * t, 63) << 5) | q(mb + az * t, 31); let a = pack(hi), b = pack(lo); if (a < b) { const t = a; a = b; b = t; const u = hi; hi = lo; lo = u; }
    out[at] = a & 255; out[at + 1] = a >> 8; out[at + 2] = b & 255; out[at + 3] = b >> 8; if (a === b) continue; const D = hi - lo || 1; for (let y = 0; y < 4; y++) { let v = 0; for (let x = 0; x < 4; x++) { const k = (y * 4 + x) * 3, t = ((px[k] - mr) * ax + (px[k + 1] - mg) * ay + (px[k + 2] - mb) * az - lo) / D; v |= (t > .8333 ? 0 : t > .5 ? 2 : t > .1667 ? 3 : 1) << (x * 2); } out[at + 4 + y] = v; }
  } return out;
}
if (typeof self !== 'undefined' && 'postMessage' in self && typeof document === 'undefined') {
  // Two pictures are fetched ahead while one is being packed, so the packing never waits for the network. No more than that, so waiting pictures hold few connections and little memory.
  let last: Promise<void> = Promise.resolve(), before: Promise<void> = last;
  self.onmessage = (e: MessageEvent<{ id: number; url: string; half: boolean }>) => { const file = before.then(() => fetched(e.data.url)); file.catch(() => {}); before = last; last = last.then(() => one(e.data, file)); };
}
async function fetched(url: string): Promise<Blob> { const r = await get(url); if (!r.ok) throw new Error(String(r.status)); return r.blob(); }
async function one({ id, half }: { id: number; half: boolean }, file: Promise<Blob>): Promise<void> { try {
  const b = await createImageBitmap(await file, half ? { colorSpaceConversion: 'none', resizeWidth: 1024, resizeQuality: 'medium' } : { colorSpaceConversion: 'none' }), c = new OffscreenCanvas(b.width, b.height), g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(b, 0, 0); let w = b.width, h = b.height, d = g.getImageData(0, 0, w, h).data as Uint8ClampedArray; b.close(); const mips: { data: Uint8Array; width: number; height: number }[] = [];
  for (;;) { mips.push({ data: bc1(d, w, h), width: w, height: h }); if (w === 1 && h === 1) break; d = shrink(d, w, h); w = Math.max(1, w >> 1); h = Math.max(1, h >> 1); } (self as any).postMessage({ id, mips }, mips.map(m => m.data.buffer)); } catch (x) { (self as any).postMessage({ id, error: String(x) }); } }
