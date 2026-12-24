/** The built road map, read from disk for scripts. */
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { RoadMap } from '../src/m1-data/graph';
export const nodeRoads = () => new RoadMap(JSON.parse(gunzipSync(fs.readFileSync('public/data/roads.bin')).toString()));
