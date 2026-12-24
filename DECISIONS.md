# Decisions

1. **Repo.** The working folder was empty and git resolved to the home directory. Cloned `kevincgith/hkdrivingsim` into it, so work stays on `build-v1` of that repo.
2. **No LANDSD_KEY.** There is no `.env`, so buildings use OpenStreetMap shapes and heights as instructed. The keyed path is written but cannot be tested here.
3. **Road data codes** come from the Transport Department data specification: direction 1 is two-way, 3 is one-way in the digitised direction; level 0 ground, above 0 flyover, below 0 underground.
4. **Turn restrictions** join to roads by geodatabase feature ID. Checked: all 1,875 records near the island touch the joined road at distance 0.
5. **OpenStreetMap source.** Overpass returned HTTP 200 with truncated files, so the Geofabrik Hong Kong extract is used, with its MD5 checked.
6. **Terrain** is the Lands Department 5 m Digital Terrain Model.
7. **Inspiration.** hodgson-driving-test.vercel.app: borrowed ideas (road-sign look, few choices before one clear Start button, route drawn as a map). No code, text or art copied.
