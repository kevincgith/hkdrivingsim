# Decisions

1. **Repo.** The working folder was empty and git resolved to the home directory. Cloned `kevincgith/hkdrivingsim` into it, so work stays on `build-v1` of that repo.
2. **No LANDSD_KEY.** There is no `.env`, so buildings use OpenStreetMap shapes and heights as instructed. The keyed path is written but cannot be tested here.
3. **Road data codes** come from the Transport Department data specification: direction 1 is two-way, 3 is one-way in the digitised direction; level 0 ground, above 0 flyover, below 0 underground.
4. **Turn restrictions** join to roads by geodatabase feature ID. Checked: all 1,875 records near the island touch the joined road at distance 0.
5. **OpenStreetMap source.** Overpass returned HTTP 200 with truncated files, so the Geofabrik Hong Kong extract is used, with its MD5 checked.
6. **Terrain** is the Lands Department 5 m Digital Terrain Model.
7. **Inspiration.** hodgson-driving-test.vercel.app: borrowed ideas (road-sign look, few choices before one clear Start button, route drawn as a map). No code, text or art copied.
8. **Turn records that disagree with the map.** In 47 records the stated road end does not match where the two roads meet. The junction the roads really share is used. Two records whose roads never touch are skipped.
9. **Road heights** are worked out, not recorded. They follow the terrain model with a 20% steepness limit and at least 5.4 m between crossing levels. The terrain file is in whole metres, so small slopes are approximate. Eight OpenStreetMap bridge tags that contradict the road data are ignored.
10. **Building heights.** 7,958 of 15,073 building outlines on the island have no height in OpenStreetMap, so theirs is estimated.
11. **No roads added from OpenStreetMap.** It supplies only buildings, land cover, lane counts, and names missing from the Transport Department file. Such names are marked.
12. **Speed limit.** Where none is recorded, the general 50 km/h limit is shown with a dotted ring and marked as not recorded.
13. **Part-time turn bans** are treated as full-time when planning a route. The road guide says that they apply only at certain times.
14. **After a missed turn** the new route goes straight to the destination and drops any planned via-point.
15. **Thin gaps between roads** (up to 4 m) are filled with plain concrete. The data does not say whether they are kerbs, dividers or painted areas.
16. **Floating exit labels** are hidden from the mirrors, where they would appear back to front.
17. **Test fixtures** were taken from the raw Transport Department file with a separate program (Python), so the tests do not check the code against itself.
18. **Lands Department 3D tiles** are untested for lack of a key. An early request without a key was answered, but the brief said to use OpenStreetMap without one, so that is what the app does.
19. **Inspiration site.** Its disclaimer was not accepted, so only its first screens were seen.
20. **Preview site.** The brief said never to deploy. The owner later asked in chat for progress to be pushed to the site. The build goes to the `preview` branch, and GitHub Pages was switched from `main` to that branch. `main` has not been touched. To undo: repository Settings, Pages, choose `main`.
21. **Open world.** At the owner's request the app opens straight in the city in the chase view. The routes, tricky spots and quiz are in the menu. The warning banner and speed limit badge were removed. Banned exits stay, because they show where a car can go. The rules behind the warnings are still in `src/m4-guide/guide.ts` with their tests.
22. **Street look.** Building fronts, shopfronts, pavements, kerbs, plant rooms and tree positions are generic and drawn in code. They are not surveyed. Shop signs are left blank so that nothing false is shown.
23. **Street View** is a plain link to Google Maps at the car's place and heading. Google's images are not copied into the app.
24. **Real buildings.** Photo-textured models from Open3Dhk (Lands Department) first covered one map sheet, 11-SW-15A, in east Wan Chai; see 30 and 34 for the rest. The owner accepted the site's terms on 2026-12-24. The download key stays in `.env`. Elsewhere the plain shapes remain.
25. **Real streets.** Kerbs, tram tracks and lamp posts come from the Lands Department iB1000 map; markings, signs, lights and railings from the Transport Department Traffic Aids Drawings. Squares without this data, or where the build fails, keep the older generic roads.
26. **What is inferred on real streets.** Which way signs and signals face, signal timing, pavement width (4 m) and post heights are guesses. Marking colours were checked against the Open3Dhk aerial photo of sheet 11-SW-15A. Signs with no public-domain artwork are left out.
27. **Traffic.** Vehicle numbers, types, colours and speeds are generic, not measured. Vehicles choose turns at random among those allowed. A vehicle that stays blocked is removed and another appears elsewhere. Light timing is a simple two-phase cycle, not the real one.
28. **Trams** run along the OpenStreetMap tram tracks. Their dark green colour is generic and they do not stop at tram stops yet.
29. **Parked cars** stand only in bays drawn in the Traffic Aids Drawings (235 car-sized boxes found), about three in four filled at random. A bay is left empty where a parked car would leave no free lane.
30. **Photo buildings, four more sheets** (11-SW-14B, 11-SW-15B, 15-NW-4A, 11-SW-8D: Wan Chai, south Causeway Bay, Sham Wan, Central). One Central building, B343251611802063A0, is missing: the server refused it twice with status 403, and it was not tried further.
31. **Photo detail.** Walls near a road keep up to 24 pixels a metre for the first 7.5 m. Pieces whose source photo is soft are stored smaller, because the extra pixels hold nothing.
32. **Pedestrians.** Their number, clothes and routes are made up. They walk just over 1 m back from the real kerbs and do not cross roads.
33. **Pavements** are drawn 6 m wide from the real kerb in dense squares and 2.2 m elsewhere, and built-up land within 12 m of a road is levelled to meet them. The true pavement edge is not in the data used.
34. **Three more photo sheets** after comparing with Street View: 11-SW-10D (Hennessy Road and Sogo in Causeway Bay), 11-SW-23D (Aberdeen town centre) and 11-SW-13C (The Peak). The first choices had missed the busiest streets.
35. **Footbridges, stairs and subway entrances** come from the INFRASTRUCTURE folder of the same sheets. A model with more than a tenth of its deck on an elevated road is left out, because the road builder already draws it. Those checked fell at 0 to 1% or at 28% and more, so the limit is not close to any of them.
36. **Hillsides.** Ground that no source describes and that is steeper than about 22 degrees is drawn as green slope with trees. This is a guess: some real slopes are sprayed concrete.
37. **Vehicle and road finish.** Sky reflections, bus window pillars and worn patches on the road are generic. No route numbers, operator names or adverts are shown.
