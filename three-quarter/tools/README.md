# Test tools for the 3/4 view

Scripts that drive the game in a headless browser, so a change can be checked without playing it by hand.
They need Node and Playwright with Chromium (`npm i playwright` and `npx playwright install chromium` if they are not installed already).

1. `node prepare.js`: makes `out/test.html`, a copy of `../index.html` that exposes the game's internals as `window.SR`. Run it after every change.
2. `node laps.js [circuits] [scenes]`: races each circuit with computer drivers and prints lap times and page errors. A change that isn't meant to alter handling should leave lap times the same (build 52: Figure 8 about 22.7 s, Paperclip about 22.6 s, Crossroads about 21.1 s for the leading car).
3. `node air.js [circuit]`: logs every time the player's car leaves the ground (jumps, crests) with air time and height.
4. `node shots.js [circuit] [samples]`: screenshots the car placed at given track samples, to look at a piece of track.

Output goes in `out/`, which git ignores. Circuit keys: `fig8`, `clip`, `x8` (Crossroads). Scene keys: `canyon`, `meadow`, `frost`, `tarmac`.
5. `layout/crossroads.py` (Python with Pillow): the Crossroads layout as a turtle drawing, solved to close and checked for roads too close together; it writes a top view. Change it there first, then copy the pieces into the `x8` circuit in `../index.html`.
