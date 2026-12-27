/**
 * Lands Department "3D Visualisation Map (Individualised models)" from Open3Dhk, one 1:1000 map sheet at a time.
 *   npm run buildings:fetch -- 11-SW-15A [more sheets]
 *   npm run buildings:fetch -- --bridges 11-SW-15A    the small folder of footbridges, flyovers and subways instead
 *   npm run buildings:fetch -- --accept-missing 11-NW-25B    use the sheet although one or two of its models keep failing
 * A sheet is about 1 GB, nearly all photos. This reads single buildings out of the remote zip, keeps each photo at up to SIZE pixels, stored smaller. It can be stopped and started again. LANDSD_DOWNLOAD_KEY must be in .env: accept the terms at https://3d.map.gov.hk/download-api.
 */
import fs from 'node:fs'; import path from 'node:path'; import { inflateRawSync, gzipSync } from 'node:zlib'; import sharp from 'sharp';
const SIZE = 4096, AT_ONCE = 6, HOST = 'https://data11.map.gov.hk/api/3d-zip/GLTF';
const key = process.env.LANDSD_DOWNLOAD_KEY ?? (fs.existsSync('.env') ? /^LANDSD_DOWNLOAD_KEY=(.+)$/m.exec(fs.readFileSync('.env', 'utf8'))?.[1].trim() : ''); if (!key) { console.error('LANDSD_DOWNLOAD_KEY is missing from .env'); process.exit(1); }
const bridges = process.argv.includes('--bridges'), FOLDER = bridges ? /^INFRASTRUCTURE\/([^/]+)\/.+/ : /^BUILDING\/([^/]+)\/.+/, sheets = process.argv.slice(2).filter(a => !a.startsWith('--')); if (!sheets.length) { console.error('Name at least one sheet, for example 11-SW-15A'); process.exit(1); }
interface Entry { name: string; at: number; size: number; method: number }
let got = 0;
async function range(sheet: string, a: number, b: number): Promise<{ data: Buffer; total: number }> {
  for (let t = 1; ; t++) try { const r = await fetch(`${HOST}/${sheet}.zip?key=${key}`, { headers: { Range: a < 0 ? `bytes=${a}` : `bytes=${a}-${b}`, 'User-Agent': 'hk-map-fetch/1.0' }, signal: AbortSignal.timeout(400000) }); if (r.status !== 206) throw new Error(`status ${r.status}`); const data = Buffer.from(await r.arrayBuffer()), total = Number(r.headers.get('content-range')!.split('/')[1]); if (a >= 0 && data.length !== b - a + 1) throw new Error('short read'); got += data.length; return { data, total }; }
  catch (e) { if (t >= 5) throw new Error(`${sheet}: ${String((e as Error).message).replaceAll(key!, 'KEY')}`); await new Promise(r => setTimeout(r, 2000 * t)); }
}
async function listing(sheet: string) {
  const tail = await range(sheet, -65557, 0), i = tail.data.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6])); if (i < 0) throw new Error('not a zip'); let n = tail.data.readUInt32LE(i + 12), cd = tail.data.readUInt32LE(i + 16);
  // Sheets over 4 GB keep the place of the list in a second record, which a pointer just before the usual one names.
  if (cd === 0xffffffff || n === 0xffffffff) { if (tail.data.readUInt32LE(i - 20) !== 0x07064b50) throw new Error('no zip64 record'); const at = Number(tail.data.readBigUInt64LE(i - 12)), { data: z } = await range(sheet, at, at + 55); if (z.readUInt32LE(0) !== 0x06064b50) throw new Error('bad zip64 record'); n = Number(z.readBigUInt64LE(40)); cd = Number(z.readBigUInt64LE(48)); }
  const { data: d } = await range(sheet, cd, cd + n - 1), o: Entry[] = []; for (let p = 0; p < d.length && d.readUInt32LE(p) === 0x02014b50;) { const N = d.readUInt16LE(p + 28), x = p + 46 + N, X = x + d.readUInt16LE(p + 30); let at = d.readUInt32LE(p + 42), size = d.readUInt32LE(p + 20); for (let q = x; q + 4 <= X; q += 4 + d.readUInt16LE(q + 2)) if (d.readUInt16LE(q) === 1) { let v = q + 4; const next = () => { v += 8; return Number(d.readBigUInt64LE(v - 8)); }; if (d.readUInt32LE(p + 24) === 0xffffffff) next(); if (size === 0xffffffff) size = next(); if (at === 0xffffffff) at = next(); } o.push({ name: d.toString('utf8', x - N, x), at, size, method: d.readUInt16LE(p + 10) }); p += 46 + N + d.readUInt16LE(p + 30) + d.readUInt16LE(p + 32); }
  return { list: o.sort((a, b) => a.at - b.at), end: cd };
}
/** Some models name a picture a little differently from the file: .PNG for .png, or _1 for _001. */
const same = (f: string) => path.basename(f).toLowerCase().replace(/_0*(\d+)\.(\w+)$/, '_$1.$2').replace(/\.jpeg$/, '.jpg');
for (const sheet of sheets) {
  const dir = `data/raw/${bridges ? 'b3dinfra' : 'b3dfull'}/${sheet}`; fs.mkdirSync(dir, { recursive: true }); const { list, end } = await listing(sheet), groups = new Map<string, { e: Entry; next: number }[]>();
  list.forEach((e, i) => { const m = FOLDER.exec(e.name); if (m) groups.set(m[1], [...(groups.get(m[1]) ?? []), { e, next: list[i + 1]?.at ?? end }]); });
  const todo = [...groups].filter(([id]) => !fs.existsSync(`${dir}/${id}.json.gz`)), t0 = Date.now(); let done = 0; console.log(`${sheet}: ${groups.size} models, ${todo.length} to fetch`);
  const one = async ([id, l]: (typeof todo)[number]) => {
    const file = new Map<string, Buffer>(); for (const { e, next } of l) { const { data: d } = await range(sheet, e.at, next - 1), s = 30 + d.readUInt16LE(26) + d.readUInt16LE(28), raw = d.subarray(s, s + e.size); file.set(path.basename(e.name), e.method === 8 ? inflateRawSync(raw) : raw); }
    const g = JSON.parse(file.get(`${id}.gltf`)!.toString()), bin = file.get(`${id}.bin`)!, node = g.nodes.find((n: any) => n.matrix)?.matrix; if (!node) throw new Error(`${id}: no position`);
    const read = (k: number): number[] => { const a = g.accessors[k], v = g.bufferViews[a.bufferView], w = ({ SCALAR: 1, VEC2: 2, VEC3: 3 } as any)[a.type], B = a.componentType === 5126 || a.componentType === 5125 ? 4 : a.componentType === 5121 ? 1 : 2, st = v.byteStride ?? w * B, o: number[] = []; for (let i = 0; i < a.count; i++) for (let j = 0; j < w; j++) { const p = (v.byteOffset ?? 0) + (a.byteOffset ?? 0) + i * st + j * B; o.push(a.componentType === 5126 ? Math.round(bin.readFloatLE(p) * 1e4) / 1e4 : B === 4 ? bin.readUInt32LE(p) : B === 1 ? bin.readUInt8(p) : bin.readUInt16LE(p)); } return o; };
    const prims = g.meshes[0].primitives.map((p: any) => { const m = g.materials?.[p.material], x = m?.pbrMetallicRoughness?.baseColorTexture?.index; return { p: read(p.attributes.POSITION), n: read(p.attributes.NORMAL), u: p.attributes.TEXCOORD_0 === undefined ? [] : read(p.attributes.TEXCOORD_0), i: read(p.indices), img: x === undefined ? -1 : g.textures[x].source, col: m?.pbrMetallicRoughness?.baseColorFactor ?? null }; });
    for (const [k, im] of (g.images ?? []).entries()) { const b = file.get(im.uri) ?? file.get([...file.keys()].find(f => same(f) === same(im.uri)) ?? ''); if (!b) throw new Error(`${id}: ${im.uri} missing`); await sharp(b, { limitInputPixels: false }).flatten({ background: '#999' }).resize(SIZE, SIZE, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 82, effort: 2 }).toFile(`${dir}/${id}_${k}.webp`); }
    fs.writeFileSync(`${dir}/${id}.json.gz`, gzipSync(JSON.stringify({ m: node, prims }))); if (++done % 25 === 0) console.log(`${sheet}: ${done}/${todo.length}, ${(got / 1e6).toFixed(0)} MB, ${(got / 1e3 / (Date.now() - t0)).toFixed(2)} MB/s`);
  };
  const q = [...todo], bad: string[] = []; await Promise.all(Array.from({ length: AT_ONCE }, async () => { while (q.length) { const t = q.shift()!; try { await one(t); } catch (e) { bad.push(`${t[0]}: ${(e as Error).message}`); } } })); console.log(`${sheet}: finished, ${done} fetched, ${bad.length} failed`, bad.slice(0, 5)); /* a sheet with models missing is not used, unless they were looked at and accepted; the file then lists them */ const spare = process.argv.includes('--accept-missing') && bad.length < 3; if (bad.length && !spare) process.exitCode = 1; else fs.writeFileSync(`${dir}/done`, bad.join('\n'));
}
