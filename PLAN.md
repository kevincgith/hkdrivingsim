# HK Driving Sim: plan

Goal: help a new driver learn the real roads of Hong Kong Island and Ap Lei Chau.
Order of importance: learning value, then a truthful map, then the car.

| Module | Folder | What it does |
| --- | --- | --- |
| M1 | `src/m1-data`, `scripts` | Road graph: names, direction, level, banned turns, limits, stopping zones |
| M2 | `src/m2-city` | Terrain, buildings, road surfaces, streamed around the car |
| M3 | `src/m3-car` | Kinematic car, keyboard and touch, views, three mirrors |
| M4 | `src/m4-guide` | Road panel, junction exits, warnings, minimap, full map, search |
| M5 | `src/m5-routes` | Legal-only routing, prompts, re-routing, 8 routes, preview |
| M6 | `src/m6-spots` | 10 confusing junctions with cited data |
| M7 | `src/m7-practice` | Quiz, repeats, road colouring, saving |
| M8 | `src/m8-app` | Screens, two languages, layout, performance |

Areas are defined once, in `src/config/areas.ts`.

## Data flow
`npm run data:fetch` downloads raw files to `data/raw`. `npm run data:build` turns them into
`public/data/roads.json` (whole graph) and one small binary per 500 m square (terrain and buildings).
The browser loads the graph once and only the squares near the car. Neither folder is committed.

## Coordinates
Everything uses the Hong Kong 1980 Grid in metres, shifted to a local origin. x is east, z is south, y is height.

## Efficiency rules
- Load only nearby squares, drop distant ones, and merge each square into a few draw calls.
- Coarser terrain far away. Mirrors are small and take turns, one per frame.
- No per-frame allocation in the drive loop, and spatial indexes for every "nearest" question.

## Sequence
1. M1 to M4 in Wan Chai, then widen the area polygon to the whole island.
2. M5 to M8 on the whole island.
Each module ends with its own tests, a commit and a push to `build-v1`.
