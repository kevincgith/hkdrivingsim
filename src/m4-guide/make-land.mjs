/** Draws land.webp, the picture of land, sea and green under the flat maps, from the ground squares. Run again after the map data is rebuilt: node src/m4-guide/make-land.mjs */
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { fileURLToPath } from 'node:url'; import sharp from 'sharp';
const D = 'public/data/t/', X0 = -66, X1 = 47, Z0 = -66, Z1 = 18, W = (X1 - X0) * 100, H = (Z1 - Z0) * 100, SEA = -60; // squares of 500 m; the same numbers are in map2d.ts
const px = Buffer.alloc(W * H * 4), LAND = [47, 55, 63], GREEN = [37, 64, 54], PITCH = [44, 82, 66], out = [];
for (const f of fs.readdirSync(D)) {
  const [tx, tz] = f.slice(0, -4).split('_').map(Number); if (tx < X0 || tx >= X1 || tz < Z0 || tz >= Z1) { out.push(f); continue; }
  const b = gunzipSync(fs.readFileSync(D + f)), u = b.buffer.slice(b.byteOffset, b.byteOffset + b.length), [N, L] = new Int32Array(u, 0, 2), hs = new Int16Array(u, 8, N * N), kind = new Uint8Array(u, 8 + N * N * 2 + L * 2, N * N);
  for (let j = 0; j < 100; j++) for (let i = 0; i < 100; i++) { const k = j * N + i, v = kind[k], o = (((tz - Z0) * 100 + j) * W + (tx - X0) * 100 + i) * 4; px.set(v === 1 || v === 6 ? GREEN : v === 2 ? PITCH : LAND, o); px[o + 3] = hs[k] === SEA || v === 3 || v === 8 ? 0 : 255; }
}
const r = await sharp(px, { raw: { width: W, height: H, channels: 4 } }).blur(.7).resize(Math.round(W / 3.2)).webp({ quality: 60, alphaQuality: 80, effort: 6 }).toFile(fileURLToPath(new URL('land.webp', import.meta.url)));
console.log(`${r.width} x ${r.height}, ${(r.size / 1024).toFixed(0)} KB${out.length ? `, squares outside the picture: ${out.join(' ')}` : ''}`);
