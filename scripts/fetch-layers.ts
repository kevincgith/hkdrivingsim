/** Small open layers from the government's CSDI portal, for the enabled areas: crash barriers, park and slope trees, sign gantries, street name plates, taxi stands and meters. Writes data/raw/csdi/<name>.json. Usage: npm run layers:fetch [-- name …] */
import fs from 'node:fs'; import { limits, ORIGIN } from '../src/config/areas';
const DIR = 'data/raw/csdi', UA = { 'User-Agent': 'hk-map-fetch/1.0' }, STEP = 2000; fs.mkdirSync(DIR, { recursive: true });
const LAYERS: Record<string, { id: string; from: string; keep: string }> = {
  barriers: { id: 'hyd_rcd_1632210391486_52565', from: 'Barrier Fence, Highways Department', keep: '*' },
  parktrees: { id: 'lcsd_rcd_1760154188966_59086', from: 'Trees in venues, Leisure and Cultural Services Department', keep: '*' },
  bigparktrees: { id: 'lcsd_rcd_1730101435734_98947', from: 'Trees in major parks, Leisure and Cultural Services Department', keep: '*' },
  slopetrees: { id: 'archsd_rcd_1629267205233_1276', from: 'Trees on slopes, Architectural Services Department', keep: '*' },
  gantries: { id: 'hyd_rcd_1632361137205_47283', from: 'Sign Gantry, Highways Department', keep: '*' },
  nameplates: { id: 'hyd_rcd_1632211119955_31211', from: 'Street Name Plate, Highways Department', keep: '*' },
  taxis: { id: 'td_rcd_1697081907714_17556', from: 'Taxi stands, Transport Department', keep: '*' },
  meters: { id: 'td_rcd_1638930345315_81787', from: 'Metered parking spaces, Transport Department', keep: '*' },
};
const get = async (u: string) => { for (let n = 0; ; n++) try { const r = await fetch(u, { headers: UA }), j = await r.json() as any; if (!r.ok || j.error) throw new Error(JSON.stringify(j.error ?? r.status)); return j; } catch (e) { if (n > 4) throw e; await new Promise(r => setTimeout(r, 2000 * (n + 1))); } };
const loc = (p: number[]) => [+(p[0] - ORIGIN.e).toFixed(2), +(ORIGIN.n - p[1]).toFixed(2)], want = process.argv.slice(2);
for (const [name, l] of Object.entries(LAYERS)) {
  if (want.length && !want.includes(name)) continue; const L = `https://portal.csdi.gov.hk/server/rest/services/common/${l.id}/MapServer/0`, q = `geometry=${limits().join()}&geometryType=esriGeometryEnvelope&inSR=4326&outSR=2326&spatialRel=esriSpatialRelIntersects&where=1%3D1`;
  const info = await get(`${L}?f=json`), oid = info.fields.find((f: any) => f.type === 'esriFieldTypeOID').name, { count } = await get(`${L}/query?${q}&returnCountOnly=true&f=json`), out: any[] = [], step = Math.min(STEP, info.maxRecordCount ?? STEP); let seen = 0;
  for (let o = 0; o < count; o += step) { const j = await get(`${L}/query?${q}&outFields=${l.keep}&returnGeometry=true&orderByFields=${oid}&resultOffset=${o}&resultRecordCount=${step}&f=json`); for (const f of j.features) { seen++; const g = f.geometry; if (!g) continue; const a = Object.fromEntries(Object.entries(f.attributes).filter(([k, v]) => v !== null && v !== '' && !/^(OBJECTID|SHAPE|Shape|GlobalID)/i.test(k))); out.push({ a, p: g.x !== undefined ? [loc([g.x, g.y])] : (g.paths ?? g.rings).map((r: number[][]) => r.map(loc)) }); } }
  if (seen !== count) throw new Error(`${name}: got ${seen} of ${count}`); fs.writeFileSync(`${DIR}/${name}.json`, JSON.stringify({ from: l.from, got: new Date().toISOString().slice(0, 10), list: out })); console.log(`${name} ${out.length}  ${(fs.statSync(`${DIR}/${name}.json`).size / 1e6).toFixed(1)} MB  ${JSON.stringify(out[0]).slice(0, 420)}`);
}
