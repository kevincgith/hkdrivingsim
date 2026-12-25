/** Draws land.webp, all of Hong Kong, and island.webp, Hong Kong Island and the harbour in finer detail: land, sea and green under the flat maps, from the ground squares. Run again after the map data is rebuilt: node src/m4-guide/make-land.mjs */
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { fileURLToPath } from 'node:url'; import sharp from 'sharp';
const D = 'public/data/t/', SEA = -60, LAND = [43, 45, 60], GREEN = [38, 71, 64], PITCH = [50, 98, 82]; // squares of 500 m; the corners are the same in map2d.ts
async function draw(name, X0, X1, Z0, Z1, shrink, blur, quality) {
  const W = (X1 - X0) * 100, H = (Z1 - Z0) * 100, px = Buffer.alloc(W * H * 4), out = [];
  for (const f of fs.readdirSync(D)) {
    const [tx, tz] = f.slice(0, -4).split('_').map(Number); if (tx < X0 || tx >= X1 || tz < Z0 || tz >= Z1) { out.push(f); continue; }
    const b = gunzipSync(fs.readFileSync(D + f)), u = b.buffer.slice(b.byteOffset, b.byteOffset + b.length), [N, L] = new Int32Array(u, 0, 2), hs = new Int16Array(u, 8, N * N), kind = new Uint8Array(u, 8 + N * N * 2 + L * 2, N * N);
    for (let j = 0; j < 100; j++) for (let i = 0; i < 100; i++) { const k = j * N + i, v = kind[k], o = (((tz - Z0) * 100 + j) * W + (tx - X0) * 100 + i) * 4; px.set(v === 1 || v === 6 ? GREEN : v === 2 ? PITCH : LAND, o); px[o + 3] = hs[k] === SEA || v === 3 || v === 8 ? 0 : 255; }
  }
  const r = await sharp(px, { raw: { width: W, height: H, channels: 4 } }).blur(blur).resize(Math.round(W / shrink)).webp({ quality, alphaQuality: 90, effort: 6 }).toFile(fileURLToPath(new URL(name, import.meta.url)));
  console.log(`${name}: ${r.width} x ${r.height}, ${(r.size / 1024).toFixed(0)} KB${out.length && shrink > 1 ? `, squares outside the picture: ${out.join(' ')}` : ''}`);
}
await draw('land.webp', -66, 47, -66, 18, 3.2, .7, 60); await draw('island.webp', -13, 18, -9, 15, 1, 1, 88);
