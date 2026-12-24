/** Thin wrapper around GDAL compiled to WebAssembly, so no system GIS install is needed. */
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import initGdalJs from 'gdal3.js/node.js';

export type Feature = { type: 'Feature'; id?: number; properties: Record<string, any>; geometry: any };
let gdal: any;
export async function toGeoJSON(file: string, vsi: string[], layer: string, args: string[]): Promise<Feature[]> {
  const key = createHash('md5').update(JSON.stringify([fs.statSync(file).size, fs.statSync(file).mtimeMs, layer, args])).digest('hex').slice(0, 12), cache = `data/raw/cache/${layer}-${key}.json`;
  if (fs.existsSync(cache)) return JSON.parse(fs.readFileSync(cache, 'utf8')).features;
  gdal ??= await (initGdalJs as any)({ path: 'node_modules/gdal3.js/dist/package', useWorker: false });
  const r = await gdal.open(fs.realpathSync(file), [], vsi);
  if (!r.datasets?.length) throw new Error(`cannot open ${file}: ${JSON.stringify(r.errors)}`);
  const out = await gdal.ogr2ogr(r.datasets[0], ['-f', 'GeoJSON', ...args, layer], `${path.basename(file).replace(/\W/g, '')}_${layer}`);
  const f = out.local;
  const txt = Buffer.from(await gdal.getFileBytes(out)).toString('utf8');
  if (f && fs.existsSync(f)) fs.unlinkSync(f);
  await gdal.close(r.datasets[0]);
  fs.mkdirSync('data/raw/cache', { recursive: true }); fs.writeFileSync(cache, txt);
  return JSON.parse(txt).features;
}
