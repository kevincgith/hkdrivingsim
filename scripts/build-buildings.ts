/**
 * Packs the fetched Lands Department buildings into small files the app can stream: public/data/b/<square>.bin and <square>_<n>.webp.
 * Each photo keeps only the part its building uses, sized by how much wall it covers, and many share one sheet of pictures.
 */
import fs from 'node:fs'; import { gunzipSync, gzipSync } from 'node:zlib'; import sharp, { type OverlayOptions, type Sharp } from 'sharp'; import { ORIGIN, TILE } from '../src/config/areas';
const SRC = 'data/raw/b3d', OUT = 'public/data/b', SHEET = 2048, PAD = 2, UNIT = .02;
interface Part { p: number[]; n: number[]; u: number[]; i: number[]; img: string; box: number[]; px: number; col: number[] | null }
const squares = new Map<string, Part[]>(), cover: number[][] = []; let count = 0;
for (const sheet of fs.existsSync(SRC) ? fs.readdirSync(SRC).filter(s => !s.startsWith('.')) : []) {
  const cell = new Map<string, number>();
  for (const f of fs.readdirSync(`${SRC}/${sheet}`).filter(f => f.endsWith('.json.gz'))) {
    const id = f.slice(0, -8), { m, prims } = JSON.parse(gunzipSync(fs.readFileSync(`${SRC}/${sheet}/${f}`)).toString()); count++;
    const cx = m[12] - ORIGIN.e, cz = m[14] + ORIGIN.n, key = `${Math.floor(cx / TILE)}_${Math.floor(cz / TILE)}`, c = `${Math.floor((m[12] - 836000) / 750)}_${Math.floor((-m[14] - 815000) / 600)}`; cell.set(c, (cell.get(c) ?? 0) + 1);
    for (const q of prims) {
      const p: number[] = [], n: number[] = []; for (let i = 0; i < q.p.length; i += 3) { const [x, y, z] = [q.p[i], q.p[i + 1], q.p[i + 2]], [a, b, d] = [q.n[i], q.n[i + 1], q.n[i + 2]]; p.push(m[0] * x + m[4] * y + m[8] * z + cx, m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + cz); n.push(m[0] * a + m[4] * b + m[8] * d, m[1] * a + m[5] * b + m[9] * d, m[2] * a + m[6] * b + m[10] * d); }
      let area = 0; for (let i = 0; i < q.i.length; i += 3) { const [A, B, C] = [q.i[i] * 3, q.i[i + 1] * 3, q.i[i + 2] * 3], v = (k: number) => [p[k] - p[A], p[k + 1] - p[A + 1], p[k + 2] - p[A + 2]], r = v(B), s = v(C); area += Math.hypot(r[1] * s[2] - r[2] * s[1], r[2] * s[0] - r[0] * s[2], r[0] * s[1] - r[1] * s[0]) / 2; }
      const img = q.img < 0 || !q.u.length ? '' : `${SRC}/${sheet}/${id}_${q.img}.webp`, box = [1, 1, 0, 0]; for (let i = 0; i < q.u.length; i += 2) { box[0] = Math.min(box[0], q.u[i]); box[1] = Math.min(box[1], q.u[i + 1]); box[2] = Math.max(box[2], q.u[i]); box[3] = Math.max(box[3], q.u[i + 1]); } for (let k = 0; k < 4; k++) box[k] = Math.max(0, Math.min(1, box[k]));
      const l = squares.get(key) ?? []; l.push({ p, n, u: q.u, i: q.i, img, box, px: !img ? 32 : area > 2200 ? 512 : area > 350 ? 256 : 128, col: q.col }); squares.set(key, l);
    }
  }
  const best = [...cell].sort((a, b) => b[1] - a[1])[0]; if (!best) continue; const [i, j] = best[0].split('_').map(Number), x0 = 836000 + i * 750 - ORIGIN.e, z1 = ORIGIN.n - (815000 + j * 600); cover.push([x0, z1 - 600, x0 + 750, z1]);
}
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true }); const tiles: Record<string, number> = {}; let bytes = 0;
for (const [key, parts] of squares) {
  const [tx, tz] = key.split('_').map(Number); parts.sort((a, b) => b.px - a.px); const sheets: { free: number[][]; pics: OverlayOptions[]; parts: Part[]; at: number[][] }[] = [];
  // Square slots, halved as needed: the free list always holds power-of-two squares.
  const slot = (px: number): [number, number, number] => { for (let s = 0; ; s++) { sheets[s] ??= { free: [[0, 0, SHEET]], pics: [], parts: [], at: [] }; const F = sheets[s].free; let b = -1; F.forEach((f, i) => { if (f[2] >= px && (b < 0 || f[2] < F[b][2])) b = i; }); if (b < 0) continue; let [x, y, w] = F.splice(b, 1)[0]; while (w > px) { w /= 2; F.push([x + w, y, w], [x, y + w, w], [x + w, y + w, w]); } return [s, x, y]; } };
  for (const q of parts) {
    const [s, x, y] = slot(q.px), w = q.px - PAD * 2; let im: Sharp;
    if (q.img) { const M = (await sharp(q.img).metadata()).width!, L = Math.min(M - 1, Math.floor(q.box[0] * M)), T = Math.min(M - 1, Math.floor(q.box[1] * M)), R = Math.max(L + 1, Math.ceil(q.box[2] * M)), B = Math.max(T + 1, Math.ceil(q.box[3] * M)); q.box = [L / M, T / M, R / M, B / M]; im = sharp(await sharp(q.img).extract({ left: L, top: T, width: R - L, height: B - T }).toBuffer()).resize(w, w, { fit: 'fill' }); }
    else { const c = (q.col ?? [.7, .7, .68]).map((v: number) => Math.round(255 * v ** (1 / 2.2))); im = sharp({ create: { width: w, height: w, channels: 3, background: { r: c[0], g: c[1], b: c[2] } } }); }
    sheets[s].pics.push({ input: await im.extend({ top: PAD, bottom: PAD, left: PAD, right: PAD, extendWith: 'copy' }).png({ compressionLevel: 1 }).toBuffer(), left: x, top: y }); sheets[s].parts.push(q); sheets[s].at.push([x + PAD, y + PAD, w]);
  }
  const head: number[] = [sheets.length], body: Buffer[] = [];
  for (const [k, S] of sheets.entries()) {
    const f = `${OUT}/${key}_${k}.webp`; await sharp({ create: { width: SHEET, height: SHEET, channels: 3, background: '#8c8a84' } }).composite(S.pics).webp({ quality: 72, effort: 5 }).toFile(f); bytes += fs.statSync(f).size;
    const P: number[] = [], N: number[] = [], U: number[] = [], I: number[] = []; S.parts.forEach((q, a) => { const o = P.length / 4, [x, y, w] = S.at[a], [l, t, r, b] = q.box; for (let i = 0; i < q.p.length / 3; i++) { P.push(Math.round((q.p[i * 3] - tx * TILE) / UNIT), Math.round(q.p[i * 3 + 1] / UNIT), Math.round((q.p[i * 3 + 2] - tz * TILE) / UNIT), 0); N.push(...[0, 1, 2].map(j => Math.round(Math.max(-1, Math.min(1, q.n[i * 3 + j])) * 127)), 0); const u = q.img ? (q.u[i * 2] - l) / (r - l) : .5, v = q.img ? (q.u[i * 2 + 1] - t) / (b - t) : .5; U.push(Math.round((x + Math.max(0, Math.min(1, u)) * w) / SHEET * 65535), Math.round((y + Math.max(0, Math.min(1, v)) * w) / SHEET * 65535)); } for (const i of q.i) I.push(o + i); });
    if (P.some(v => v < -32768 || v > 32767)) throw new Error(`${key}: a building is too far from its square`);
    head.push(P.length / 4, I.length); body.push(Buffer.from(new Int16Array(P).buffer), Buffer.from(new Int8Array(N).buffer), Buffer.from(new Uint16Array(U).buffer), Buffer.from(new Uint32Array(I).buffer));
  }
  const z = gzipSync(Buffer.concat([Buffer.from(new Int32Array(head).buffer), ...body]), { level: 9 }); fs.writeFileSync(`${OUT}/${key}.bin`, z); bytes += z.length; tiles[key] = sheets.length;
}
fs.writeFileSync(`${OUT}/index.json`, JSON.stringify({ unit: UNIT, cover, tiles })); console.log(`${count} buildings, ${Object.keys(tiles).length} squares, ${Object.values(tiles).reduce((a, b) => a + b, 0)} picture sheets, ${(bytes / 1e6).toFixed(1)} MB`, JSON.stringify(tiles), JSON.stringify(cover));
