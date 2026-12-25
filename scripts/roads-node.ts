/** The built road map, read from disk for scripts. */
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { RoadMap } from '../src/m1-data/graph';
/** Lanes follow the kerbs only where asked, since build-lanes itself starts from the plain map. */
export const nodeRoads = (kerbs = false) => { const g = (f: string) => JSON.parse(gunzipSync(fs.readFileSync(`public/data/${f}`)).toString()), m = new RoadMap(g('roads.bin')); if (kerbs) m.spans = g('lanes.bin'); return m; };
