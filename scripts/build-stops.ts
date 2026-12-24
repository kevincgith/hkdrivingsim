/** Bus and minibus stops from OpenStreetMap, moved to the nearest kerb. Writes public/data/s/stops.json: x, z, facing (radians), shelter (1 or 0). */
import fs from 'node:fs'; import { toGeoJSON } from './gis'; import { nodeRoads } from './roads-node'; import { ORIGIN } from '../src/config/areas';
const F = (await toGeoJSON('data/raw/hk.osm.pbf', [], 'points', ['-spat', '114.10', '22.18', '114.28', '22.30', '-lco', 'RFC7946=NO', '-lco', 'COORDINATE_PRECISION=3', '-t_srs', 'EPSG:2326', '-where', 'highway is not null'])).filter(f => f.properties.highway === 'bus_stop'), map = nodeRoads(), out: number[] = []; let far = 0, twin = 0, roofs = 0;
for (const f of F) {
  const c = f.geometry.coordinates as number[], x = c[0] - ORIGIN.e, z = ORIGIN.n - c[1], h = map.near(x, z, 16).filter(q => map.edges[q.e].st === 0 && !map.edges[q.e].rt)[0]; if (!h) { far++; continue; }
  const e = map.edges[h.e], s = h.side < 0 ? -1 : 1, p = map.pose(h.e * 2, h.s), o = (e.w / 2 + .75) * s, X = p.x - p.fz * o, Z = p.z + p.fx * o; // side is negative on the left of the drawn direction
  if (map.near(X, Z, 12).some(q => map.edges[q.e].st === 0 && q.d < map.edges[q.e].w / 2 + .3)) { far++; continue; } let near = false; for (let i = 0; i < out.length && !near; i += 4) near = Math.hypot(out[i] - X, out[i + 1] - Z) < 6; if (near) { twin++; continue; }
  const roof = /"shelter"=>"yes"/.test(f.properties.other_tags ?? '') || f.properties.shelter === 'yes' ? 1 : 0; roofs += roof; out.push(+X.toFixed(2), +Z.toFixed(2), +Math.atan2(p.x - X, p.z - Z).toFixed(3), roof);
}
fs.writeFileSync('public/data/s/stops.json', JSON.stringify(out)); console.log(`${F.length} stops in the data, ${out.length / 4} placed, ${roofs} with a shelter, ${far} not beside a drawn road, ${twin} within 6 m of another`);
