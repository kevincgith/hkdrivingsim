/** Re-downloads every raw map file into data/raw. Resumable, and verified by content, not only by HTTP status. */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const RAW = path.resolve('data/raw');
const UA = { 'User-Agent': 'hk-map-fetch/1.0' };
const PARTS = 4;
interface Source { file: string; url: string; md5Url?: string }
const SOURCES: Source[] = [
  { file: 'RdNet_IRNP.gdb.zip', url: 'https://static.data.gov.hk/td/road-network-v2/RdNet_IRNP.gdb.zip' },
  { file: 'rdnet-updated.csv', url: 'https://static.data.gov.hk/td/road-network-v2/DATA_LAST_UPDATED_DATE.csv' },
  { file: 'dTAD_IRNP.gdb.zip', url: 'https://static.data.gov.hk/td/traffic-aids-drawings-v2/dTAD_IRNP.gdb.zip' },
  { file: 'dtm.zip', url: 'https://www.landsd.gov.hk/landsd_psi_data/SMO/data/Whole_HK_DTM_5m.zip' },
  { file: 'hk.osm.pbf', url: 'https://download.geofabrik.de/asia/china/hong-kong-latest.osm.pbf', md5Url: 'https://download.geofabrik.de/asia/china/hong-kong-latest.osm.pbf.md5' },
];

async function part(url: string, file: string, from: number, to: number) {
  for (let attempt = 0; attempt < 30; attempt++) {
    const have = fs.existsSync(file) ? fs.statSync(file).size : 0;
    if (have >= to - from + 1) return;
    try {
      const r = await fetch(url, { headers: { ...UA, Range: `bytes=${from + have}-${to}` } });
      if (r.status !== 206 || !r.body) throw new Error(`HTTP ${r.status}`);
      const fd = fs.openSync(file, 'a');
      try { for await (const b of r.body as any) fs.writeSync(fd, b); } finally { fs.closeSync(fd); }
    } catch (e) { console.log(`  retry ${path.basename(file)}: ${(e as Error).message}`); await new Promise(r => setTimeout(r, 2000)); }
  }
  throw new Error(`gave up on ${file}`);
}

async function get(s: Source, force: boolean) {
  const out = path.join(RAW, s.file);
  if (fs.existsSync(out) && !force) return console.log(`have  ${s.file}`);
  const head = await fetch(s.url, { method: 'HEAD', headers: UA });
  const size = Number(head.headers.get('content-length') ?? 0);
  const ranged = size > 1e6 && head.headers.get('accept-ranges') === 'bytes';
  if (!ranged) {
    const b = Buffer.from(await (await fetch(s.url, { headers: UA })).arrayBuffer());
    if (size && b.length !== size) throw new Error(`${s.file}: got ${b.length} of ${size} bytes`);
    fs.writeFileSync(out, b);
  } else {
    const step = Math.ceil(size / PARTS);
    const tag = createHash('md5').update(head.url + (head.headers.get('etag') ?? '') + size).digest('hex').slice(0, 8);
    const files = Array.from({ length: PARTS }, (_, i) => `${out}.${tag}.part${i}`);
    await Promise.all(files.map((f, i) => part(head.url, f, i * step, Math.min(size, (i + 1) * step) - 1)));
    const buf = Buffer.concat(files.map(f => fs.readFileSync(f)));
    if (buf.length !== size) throw new Error(`${s.file}: got ${buf.length} of ${size} bytes`);
    if (s.md5Url) {
      const want = (await (await fetch(s.md5Url, { headers: UA })).text()).trim().split(/\s+/)[0];
      const got = createHash('md5').update(buf).digest('hex');
      if (want !== got) throw new Error(`${s.file}: checksum mismatch, run again`);
    }
    fs.writeFileSync(out, buf);
    files.forEach(f => fs.unlinkSync(f));
  }
  console.log(`saved ${s.file} (${(fs.statSync(out).size / 1e6).toFixed(1)} MB)`);
}

fs.mkdirSync(RAW, { recursive: true });
const force = process.argv.includes('--force');
const res = await Promise.allSettled(SOURCES.map(s => get(s, force)));
const bad = res.flatMap((r, i) => (r.status === 'rejected' ? [`${SOURCES[i].file}: ${r.reason}`] : []));
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
