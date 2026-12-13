# Aditya Drive · Surampalem

Explore Aditya University in a yellow sports car or on foot. The drive begins beside Bill Gates Bhavan with the central bus ground across the road. Serve `dist` over HTTP. The game includes its runtime assets. Discoveries and the best campus run time are stored in the player's browser.

## Play

Use WASD or the arrow keys to steer or walk. Press F to enter or leave the car, Space for the handbrake or a jump, and Shift to sprint. Drag to look around. C switches camera views, T changes daylight, V toggles sound and R returns to the car or road. Touch controls appear on touchscreens.

Press M or tap the minimap. Plan shows the playable campus. Satellite shows the supplied labelled reference with the same position arrow and route. Search or select a place, then set a waypoint or fast travel. The route ends on a nearby approach so that the car has room to arrive. Press Escape and select Campus run to start at the gate and follow six checkpoints.

## Reading the map

The primary reference is the supplied 719 × 681 satellite image in `dist/campus.webp`. Coordinates in `dist/layout.js` increase to the right and down from its upper left corner. The road lines, buildings, destinations, vegetation, bus grounds and playing fields are traced or approximated in this coordinate system. The central diagonal has three junctions. The BPD athletics track is on the right side of the image. The smaller ground is beside K. L. Rao Bhavan.

The game assumes north is up and treats one picture pixel as approximately one game metre. Distances, elevations, entrances, colours, courtyards, building heights and paths are artistic estimates. The main gate lies on an estimated extension below the photograph. The twin pencils occupy an estimated forecourt between Fleming and Pasteur Bhavans. Both are marked with dashed labels. This map is for gameplay. Secondary visual references include the [institutional site plan](https://acoe.edu.in/uploads/AQARs2020-21/criterias/4/4.1.2%20a_new.pdf), [AEC building diagram](https://aec.edu.in/NAAC/criterias/4/CAMPUS%20LAN%20DIAGRAM.pdf) and [campus photographs](https://www.adityauniversity.in/facilities).

## Development

The scene is built by `dist/world.js` with detailed geometry from `dist/sports.js` and `dist/transit.js`. The map shares the scene footprints. Each destination has a feature anchor and an arrival point. After changing either, run `node check.mjs --all` to validate geometry, spawns, the six campus run legs, the routes from home and every ordered pair of different destinations.

The renderer uses WebGL 2 when available and a WebAssembly software renderer otherwise. The latter is built from `renderer.c` and shipped in `dist/scene.wasm`. Rebuild it with a wasm32 Clang compiler using `-O3 -ffast-math -fno-builtin -nostdlib` and link with wasm-ld using `--no-entry --export-all --initial-memory=67108864`. Three.js, Barlow Condensed, Archivo Black and Manrope are included with license files.
