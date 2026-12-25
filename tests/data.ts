import fs from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { RoadMap } from '../src/m1-data/graph';
export const raw = JSON.parse(gunzipSync(fs.readFileSync('public/data/roads.bin')).toString()); export const map = new RoadMap(raw); map.spans = JSON.parse(gunzipSync(fs.readFileSync('public/data/lanes.bin')).toString()); map.decks = JSON.parse(gunzipSync(fs.readFileSync('public/data/decks.bin')).toString());
export const truth = JSON.parse(fs.readFileSync('tests/fixtures/truth.json', 'utf8'));
