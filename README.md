# HK Driving Sim

An open-world drive through the real roads of Hong Kong Island, Kowloon, the New Territories and Lantau, in the browser. Streets, signs, signals, trees and building heights come from government maps.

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
| Turn around (180 degrees) | T | Turn around |
| Look around | Drag with the mouse | Drag across the screen |
| Map | M | Map |

## What is real and what is not

- **From the Transport Department:** road lines, names, directions, levels, route numbers, banned turns, no-stopping zones, and speed limits where recorded.
- **From the Lands Department:** ground heights.
- **From the Lands Department 1:1000 maps:** building outlines, base and roof levels, kerbs, railings and spot heights.
- **From OpenStreetMap:** kinds of building, the few buildings outside the map sheets, parks and woods, lane counts, and some missing road names.
- **Worked out by this project:** road heights between surveyed points, road widths where no kerb is mapped, and the height of 1,289 small buildings with no recorded level.
- **From the Transport, Highways, Leisure and Cultural Services and Architectural Services Departments:** road markings, signs, signals, railings, crash barriers and recorded trees.
- **Generic, not real:** building fronts and shopfronts without photos, paving patterns, other vehicles, people, and signal timing. Use the Photo button to see the real place in Google Street View.
- **Not included:** temporary changes.

## Adding a district

1. In `src/config/areas.ts`, add an entry with an outline and `enabled: true`.
2. Run `npm run data:build`, then `npm run basemap:fetch` (it reads the sheet list from the roads just built), then `npm run data:build` again, `npm run shore:build` (lets the sea in under raised roads along the shore), `npm run bridgeends:build` (lengthens bridges that the road map ends too early), `npm run smooth:build` then `npm run smooth:build -- --around=170` (raised roads get long, even curves), `npm run level:build` (raised lanes on one deck get one height), `npm run streets:build`, `npm run lanecount:build && npm run lanes:build` and `node src/m4-guide/make-land.mjs`. The road, height and building downloads already cover all of Hong Kong; street maps come from `npm run basemap:fetch`.
3. Run `npm test` and `npm run test:drive`.

## Layout

`src/m1-data` road graph, `m2-city` 3D city, `m3-car` car and mirrors, `m4-guide` signs, maps and warnings, `m5-routes` routing, `m6-spots` tricky spots, `m7-practice` quiz and progress, `m8-app` screens. See [PLAN.md](PLAN.md) and [DECISIONS.md](DECISIONS.md).

## Data credits

Road Network (2nd Generation), Transport Department, and Digital Terrain Model, Lands Department, both through DATA.GOV.HK. Barriers and trees: Highways Department, Leisure and Cultural Services Department and Architectural Services Department, through the Common Spatial Data Infrastructure. Map data from OpenStreetMap contributors, under the Open Database Licence, extracted by Geofabrik. The lettering of the direction signs is traced from drawings TM1 to TM3 of the UK Department for Transport: contains public sector information licensed under the Open Government Licence v3.0. Chinese sign lettering is set in Noto Sans HK, under the SIL Open Font License 1.1 (`public/NotoSansHK-OFL.txt`).

### Real streets and buildings

- `npm run basemap:fetch` then `npm run streets:build` makes surveyed streets. The fetch can be stopped and resumed. Then run `npm run lanes:build`, which measures where the kerbs lie so that traffic keeps to the tarmac.
- `npm run buildings:fetch -- 11-SW-15A` then `npm run buildings:build` and `npm run buildings:open` make photo-textured buildings. It needs `LANDSD_DOWNLOAD_KEY` in `.env`. Add `--bridges` to fetch the footbridges of a sheet.
- Sheets in use: 11-NW-19B, 19D, 24B, 24D, 25A, 25C, 11-SE-1D, 6A, 7B, 8A, 8C, 8D, 13B, 11-SW-4B, 4D, 5A, 5B, 5C, 6D, 7A, 7B, 8A, 8B, 8D, 9C, 9D, 10C, 10D, 13C, 14A, 14B, 15A, 15B, 11D, 20B, 23D, 24D, 25C, 11-SE-2C, 11A, 19A, 15-NW-4A, 11-SW-7D, 8C, 13B, 15D, 24C, 11-SE-6B, 6C, 7A, 7D, 19B, 11-SW-17C, 7C, 23C, 15C, 11-SE-1C, 4A, 4C, 11C and 20A. In the new towns: 11-NE-23B, 11-NE-18D, 7-SW-15D, 7-SW-16A, 7-SE-11C and 6-SE-20B.
- Chinese sign lettering: `scripts/han-glyphs.py` takes the characters out of Noto Sans HK, then `npm run boards:learn` (about 4 minutes) learns how the drawings write each one. Run both before the first `boards:build`.
- After new sheets, run `npm run buildings:float` before `buildings:build`: it lists building models that hang in the air. `buildings:build` also writes `data/raw/roofs.json`, the noise covers over flyovers. The street lamps and sign gantries read it, so rebuild `streets:build` and `boards:build` when it changes.
- `npm run trees:fetch` gets the Highways Department's tree records (about 1.3 MB). Run it before `npm run streets:build`.
- `npm run layers:fetch` gets crash barriers, park and slope trees, sign gantries, street name plates, taxi stands and meters from the government's open map service.
- `npm run basemap:fetch -- --all` gets the street maps of the whole territory (about 7 GB with those already held). Add `--count` to see how many are missing first.
- After the ground data changes, run `node src/m4-guide/make-land.mjs` to redraw the land under the flat maps.
- `npm run lift:build`, after `decks:build`, moves painted lines that lie under a flyover up onto it. Run `lanes:build` and `decks:build` again after it.
- `npm run paint:build` runs after `lanes:build` and `decks:build`, always both first. It lines the lanes up with the surveyed painted lines. Run it three times in a row: each run starts from the last one, and the lanes settle on the paint.
- `npm run curves:build` runs after `paint:build`, once lanes no longer change. It chooses the curve that traffic follows through each junction.
- `npm run heights:mend`, after `smooth:build`, sets right two stretches of raised road whose heights the fits get wrong; it can be run again safely.
- `npm run yards:build`, after `slivers:build`, paves the roads of bus termini and vehicle ferry piers from OpenStreetMap; it can be run again safely.
- `npm run parapets:build`, after `decks:build`, measures which raised roads have a low kerb with rails and which a wall. `npm run marks:build`, after `paint:build` and `crossings:build`, paints the edge lines and hatching listed in `scripts/seen-marks.ts`; it can be run again safely.
- `npm run slivers:build` makes thin strips that lie across lanes level with the road. Run it after `lanes:build` and before `seams:build`.
- `npm run dividers:build`, after `streets:build`, makes the barriers between the two directions of a road on Hong Kong Island concrete; it can be run again safely.
- `npm run surfaces:build`, after `data:build`, writes which roads are concrete and which have red brick pavements (`public/data/surfaces.bin`), from OpenStreetMap and a list of streets checked against Street View.
- `npm run mids:build`, after `decks:build`, measures the walls between the two directions of flyovers in the 3D models. Run `decks:build` again after it, then `paint:build`. `npm run midgaps:build`, after `clear:build`, makes the decks reach that wall and clear the painted edge lines, and moves pillars off the road below. `npm run screens:build`, after that, measures the clear noise walls beside the Island Eastern Corridor. `npm run parapets:build -- --styles` writes only the colours of bridge rails.
- `npm run tubes:build` lays the lanes of the Central-Wan Chai Bypass side by side in its two tubes. Run it after `lanecount:build` and before `curves:build`.
- `npm run bypass:build`, after `tubes:build`, lays the bypass on its surveyed lanes. `npm run bypass:paint` puts the surveyed paint of the tunnel into the squares; run it again after `streets:build`.
- `npm run undersea:build` adds the squares of open sea that the harbour tunnels run through. Run it after `data:build` and before `seams:build`.
- `npm run seams:build` makes neighbouring map squares meet. Run it last, after anything that changes the land, the streets or the walls.
- `npm run crossings:build` fills in the yellow bars of crossings the drawings give as loose strokes, and paints the traffic-light crossings they leave out. Run it after `streets:build` and before `stoplines:build`; it can be run again safely. `npm run zebras:build`, right after it, turns the crossings with zigzag lines white and puts amber globes beside them, and globes and keep-left bollards on their refuges. `npm run rails:build` and `npm run yellow:build` follow: railings and no-stopping lines are put along the real kerb.
- `npm run outlines:build`, after `marks:build` and `yellow:build`, adds the words and arrows that the drawings of Hong Kong Island hold as outlines. It can be run again safely.
- `npm run grounded:build`, after `paint:build` and before `curves:build`, brings streets down to the ground that the records wrongly call raised. May Road is split into its bridge and the street after it.
- `npm run deckyellow:build`, after `yellow:build`, paints the yellow lines on the raised roads where Street View shows them (list in `scripts/seen-marks.ts`). Footpaths on bridges are listed in `src/m1-data/walks.ts`.
- `npm run lanes:bays`, after `yellow:build`, ends the space for driving at a yellow line that runs outside a row of bays. It can be run again safely.
- `npm run stoplines:build` adds the stop lines the drawings leave out, before surveyed near-side signals. Run it after `streets:build`; it can be run again safely. `-- --list` only prints the places.
- `npm run boxes:build` gives yellow box junctions on Hong Kong Island the line widths of the manual, and the criss-cross where the drawings show an outline only. Run it after `stoplines:build`; it can be run again safely.
- `npm run isles:build` cuts the traffic islands of Hong Kong Island out of the road in their surveyed shape. Run it after `slivers:build`, and again after `widen:build`; then `planters:build`, `yellow:build` and the lane steps.
- `npm run widen:build -- FOLDER` brings road that an older `streets:build` left out into the squares in use. Build the squares into a folder of their own first (`STREETS_TO=FOLDER npm run streets:build -- squares`), so that later steps are kept. New squares do not need it.
- After any change to road surfaces or lanes: `HAND=1 npm run lanecount:build`, the lane steps, then `curves:build`, `clear:build`, `trim:build`, `deckrails:build`, `curves:build`, `round:build`, `curves:build`, `clear:build` and `plugs:build`, in that order. `round:build` (about 6 minutes) leads cars round traffic islands instead of over them; the last ones move what stands in the way of the final lanes.
- `npm run raisedisles:build` moves the few traffic islands that stand on a bridge up to its deck. Run it after `isles:build`; it can be run again safely.
- `npm run laneposts:build` sets the red and white plastic posts between two directions, on the stretches listed in the script from Street View. Run it after `decks:trim`.
- `npm run kerbs:build` sets the few kerbs corrected by hand from Street View. Run it after `slivers:build` and `isles:build`, before `clear:build`; it can be run again safely.
- `npm run planters:build` turns seven dividers on Lockhart Road into the concrete planters with shrubs that stand there. It also adds the low hedges and palms in the middle of Hennessy Road. Run it after `slivers:build`; it can be run again safely.
- `npm run walls:build` runs after `streets:build` and `build-data.ts`. It reads the retaining walls of Hong Kong Island from the survey.
- `npm run trams:build` makes the tram tracks and `npm run stops:build` the bus stops, both from OpenStreetMap. `npm run routes:build` matches the real bus and minibus routes to the roads, also from OpenStreetMap. `npm run places:build` lists the stations, hospitals and petrol stations shown on the map, `npm run decks:build` the surveyed edges of raised roads, and `npm run names:build` the names of buildings and places. `npm run letters:build` redraws the words painted on the road (`streets:build` does it too). `npm run people:build` makes the people from the MakeHuman files in `data/raw/makehuman`: the CC0 system assets pack unpacked in `pack`, and the base mesh, default skeleton, its weights and the body targets from the makehuman repository in `base`. `npm run taxis:build` places waiting cabs at the Transport Department's taxi stands. `npm run test:drive` drives for two minutes in each of five places and checks for holes, overlaps and lost surface.

Sources: Open3Dhk (3d.map.gov.hk) and iB1000 Digital Topographic Map, Lands Department; Traffic Aids Drawings (2nd Generation), Transport Department. The Government of the Hong Kong Special Administrative Region owns the intellectual property in this data. Sign artwork: public-domain files on Wikimedia Commons. People: MakeHuman (makehumancommunity.org), assets under CC0 1.0.
