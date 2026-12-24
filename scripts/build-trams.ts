/** Tram running lines from OpenStreetMap, as directed tracks joined end to end: public/data/s/trams.json. Usage: npm run trams:build */
import fs from 'node:fs'; import { toGeoJSON } from './gis'; import { ORIGIN } from '../src/config/areas';
const F = await toGeoJSON('data/raw/hk.osm.pbf', [], 'lines', ['-t_srs', 'EPSG:2326', '-where', "railway = 'tram'"]), key = (p: number[]) => p.map(v => Math.round(v * 2) / 2).join(), start = new Map<string, number[]>();
const L = F.filter(f => !/"service"=>/.test(f.properties.other_tags ?? '')).map(f => f.geometry.coordinates as number[][]); L.forEach((l, i) => { const k = key(l[0]); start.set(k, [...(start.get(k) ?? []), i]); });
const out = L.map(l => ({ p: l.flatMap(p => [Math.round((p[0] - ORIGIN.e) * 100) / 100, Math.round((ORIGIN.n - p[1]) * 100) / 100]), n: start.get(key(l[l.length - 1])) ?? [] }));
fs.writeFileSync('public/data/s/trams.json', JSON.stringify(out)); console.log(`${out.length} tracks, ${out.filter(t => !t.n.length).length} with no way on, ${(fs.statSync('public/data/s/trams.json').size / 1000).toFixed(0)} kB`);
