# HK Driving Sim

A 3D map of Hong Kong Island and Ap Lei Chau in the browser. It helps a new driver learn the real roads: names, exits, banned turns and confusing junctions.

**This is a study aid. On the road, real signs, markings and police directions always come first.** The map data can be out of date or wrong.

Preview: https://app.kevinlhc.com/hkdrivingsim/

## Setup

You need Node 22 or later. The browser tests also need Google Chrome.

```bash
npm install
npm run data:fetch
npm run data:build
npm run dev
```

`data:fetch` downloads the source files into `data/raw`. `data:build` turns them into the small files the app loads, in `public/data`. Neither folder is in git.

| Command | What it does |
| --- | --- |
| `npm run build` | Type check and production build into `dist` |
| `npm test` | Unit tests, then browser tests in Chrome |
| `npm run publish:preview` | Builds and pushes to the `preview` branch, which GitHub Pages serves |

### Lands Department 3D buildings (optional, untested)

Copy `.env.example` to `.env` and set `LANDSD_KEY`. The local server adds the key to each request, so it never reaches the browser or the build. This works only with `npm run dev` or `npm run preview` on your own machine. No key was available when this was built, so this part has never been run with real tiles. Without a key, buildings are simple shapes from the Lands Department 1:1000 maps, with photo buildings in the areas already built.

## Controls

| | Keyboard | Touch |
| --- | --- | --- |
| Forward, brake and reverse | Up and Down, or W and S | Arrow buttons on the right |
| Steer | Left and Right, or A and D | Arrow buttons on the left |
| Change view | V | View |
| Real photo of this spot | | Photo |
| Reset to nearest road | R | Reset |
| Map | M | Map |

## What is real and what is not

- **From the Transport Department:** road lines, names, directions, levels, route numbers, banned turns, no-stopping zones, and speed limits where recorded.
- **From the Lands Department:** ground heights.
- **From the Lands Department 1:1000 maps:** building outlines, base and roof levels, kerbs, railings and spot heights.
- **From OpenStreetMap:** kinds of building, the few buildings outside the map sheets, parks and woods, lane counts, and some missing road names.
- **Worked out by this project:** road heights between surveyed points, road widths where no kerb is mapped, and the height of 1,289 small buildings with no recorded level.
- **Generic, not real:** building fronts, shopfronts, pavements, kerbs and where each tree stands. Use the Photo button to see the real place in Google Street View.
- **Not included:** traffic lights, overhead signs, real lane arrows, other traffic and temporary changes.

## Adding Kowloon

1. In `src/config/areas.ts`, set `enabled: true` on the `kowloon` entry. To add another district, copy an entry and give it a new outline.
2. Run `npm run data:build`. The downloaded files already cover all of Hong Kong.
3. Run `npm test`.

This was tried once with the island and Kowloon together. The build finished in about 37 seconds, and 51 of the 53 unit tests of the time passed. The other two need a decision first:

- **The Cross-Harbour Tunnel test** expects no way back, because on the island alone the tunnel is a dead end. With Kowloon it is not, so change that test and the matching tricky-spot text.
- **One Kowloon flyover** clears the road below by 4.36 m. The test asks for 4.4 m. Check that crossing in `scripts/build-data.ts`. Do not lower the limit.

The Kowloon result was not checked by eye.

## Layout

`src/m1-data` road graph, `m2-city` 3D city, `m3-car` car and mirrors, `m4-guide` signs, maps and warnings, `m5-routes` routing, `m6-spots` tricky spots, `m7-practice` quiz and progress, `m8-app` screens. See [PLAN.md](PLAN.md) and [DECISIONS.md](DECISIONS.md).

## Data credits

Road Network (2nd Generation), Transport Department, and Digital Terrain Model, Lands Department, both through DATA.GOV.HK. Map data from OpenStreetMap contributors, under the Open Database Licence, extracted by Geofabrik.

### Real streets and buildings

- `npm run basemap:fetch` then `npm run streets:build` makes surveyed streets. The fetch can be stopped and resumed.
- `npm run buildings:fetch -- 11-SW-15A` then `npm run buildings:build` makes photo-textured buildings. It needs `LANDSD_DOWNLOAD_KEY` in `.env`. Add `--bridges` to fetch the footbridges of a sheet.
- Sheets in use: 11-SW-8D, 10D, 13C, 14B, 15A, 15B, 23D and 15-NW-4A.
- `npm run trees:fetch` gets the Highways Department's tree records (about 1.3 MB). Run it before `npm run streets:build`.
- `npm run trams:build` makes the tram tracks and `npm run stops:build` the bus stops, both from OpenStreetMap. `npm run test:drive` drives for two minutes in each of five places and checks for holes, overlaps and lost surface.

Sources: Open3Dhk (3d.map.gov.hk) and iB1000 Digital Topographic Map, Lands Department; Traffic Aids Drawings (2nd Generation), Transport Department. The Government of the Hong Kong Special Administrative Region owns the intellectual property in this data. Sign artwork: public-domain files on Wikimedia Commons.
