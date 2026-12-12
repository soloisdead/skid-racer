# Test tools for the 3/4 view

Scripts that drive the game in a headless browser, so a change can be checked without playing it by hand.
They need Node and Playwright with Chromium (`npm i playwright` and `npx playwright install chromium` if they are not installed already).

1. `node prepare.js`: makes `out/test.html`, a copy of `../index.html` that exposes the game's internals as `window.SR`. Run it after every change.
2. `node laps.js [circuits] [scenes] [handling]`: races each circuit with computer drivers and prints lap times and page errors. Handling is `toy` (default) or `refined`, or both: `toy,refined`. A change that isn't meant to alter handling should leave lap times the same (build 54, leading car: Toy: Figure 8 about 18.7 s, Paperclip about 18.7 s, Crossroads about 16.8 s; Refined, unchanged since build 53: 22.7 s, 22.6 s, 21.1 s).
3. `node air.js [circuit] [handling]`: logs every time the player's car leaves the ground (jumps, crests) with air time and height.
4. `node shots.js [circuit] [samples]`: screenshots the car placed at given track samples, to look at a piece of track.

`out/test.html` also exposes `SR.HDL` (the handling, readable and settable), `SR.TOY` (the Toy numbers, to try changes without editing the page), `SR.aim` (set the Point aim direction, in map radians) and `SR.keys` (the set of held keys), so a script can drive the player's car the way a person would.

Output goes in `out/`, which git ignores. Circuit keys: `fig8`, `clip`, `x8` (Crossroads). Scene keys: `canyon`, `meadow`, `frost`, `tarmac`.
6. `node point.js [handling] [point|keys] [circuits]`: drives the player's car like a person: `point` aims at the road ahead with the Point control (gas automatic, no Drift, no braking), `keys` steers with the arrow keys only. Prints lap times, sudden speed losses (walls, cars), average speed and time spent sliding. Use it for handling changes. Build 54, Toy, Point: about 18.2 s, 18.4 s, 17.3 s a lap (Figure 8, Paperclip, Crossroads), quicker than or level with the computer cars; Refined: 23.4 s, 23.4 s, 22.9 s.
7. `node wrongway.js [handling]`: Crossroads only. Takes the kicker aimed off-line at seven angles so the car lands beside the crossing, then drives on along the route, and prints how many frames WRONG WAY showed (should be 0; build 54 showed it for up to 4 s).
8. `node walls.js [handling] [circuit] [sample]`: drives into the side wall of the straightest flat stretch (away from bridges and jumps) at 10° to 70° at speed 450, then aims down the road, and prints the lowest speed, the speed 1 s later, the time back to 90% and the hop height. Build 61 on Figure 8 (sample 271): Toy 20° lowest about 300, 35° about 195 and 380 a second later, hop about 24; Refined 35° about 190 and 230 a second later.
9. `node bumps.js [handling] [circuit]`: two cars driving straight with the gas on bump on the straightest flat stretch (away from jumps and bridges): rear-end (470 into 300), side shove and T-bone. Prints each car's speed before, 0.15 s and 0.5 s after, how far it turned and how high it popped up. Build 60, Figure 8: Toy hops about 33 (rear-end), 18 (side shove), 44 (T-bone); Refined never leaves the ground.
5. `layout/crossroads.py` (Python with Pillow): the Crossroads layout as a turtle drawing, solved to close and checked for roads too close together; it writes a top view. Change it there first, then copy the pieces into the `x8` circuit in `../index.html`.
