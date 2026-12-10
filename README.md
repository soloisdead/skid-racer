# Skid Racer

A top-down drift racer for the browser. Race three computer opponents over three laps of a desert circuit with tarmac and loose dirt sections, a jump, skid marks and dust.

## Prototypes

| File | View |
|---|---|
| `index.html` | Straight top-down camera, smooth vector art |
| `three-quarter/index.html` | Corner-on isometric-style camera, 16-bit pixel art, real-time 3D cars, desert and snow settings |

Open either file in a browser. There's no build step and nothing to install.

What the prototypes have settled, what is still open and the proposed MVP scope are in [DECISIONS.md](DECISIONS.md).

## Controls

| Action | Keys |
|---|---|
| Gas | Up arrow / W |
| Brake, reverse | Down arrow / S |
| Steer | Left/Right arrows / A, D |
| Handbrake (drift) | Space |
| Start | Enter or click |
| Restart | R |
| Mute | M |

These are the top-down prototype's keys; on touch screens, on-screen buttons appear under the race view. The 3/4 view has its own, simpler controls (below).

## How it works

- **Handling:** the car's velocity is split into forward and sideways parts. Each surface damps the sideways part at its own rate (grip), so tarmac snaps straight and dirt slides. The handbrake drops grip to start a drift.
- **Track:** a closed Catmull-Rom spline, resampled every 14 px. Surface, walls, lap progress and race position all come from the nearest centreline sample.
- **AI:** follows the centreline with a per-car lane offset. It limits its speed from upcoming curvature and braking distance, and slows or speeds up slightly depending on the gap to the player.

## The three-quarter view (prototype 2)

- **Camera:** fixed, looking at the map corner-on (turned 45°) from 22° above the ground (the angle closest to Skidmarks after test-driving 35°, 30°, 26.6° and 22°), so the track runs diagonally across the screen. A world point `(x, y, z)` is first turned 45° to `(u, v)`, then lands on screen at `(u, v·sin22° − z·cos22°)`, so the ground is squashed vertically and upright things show their sides. The ground image is painted once through the same turn.
- **Ground (build 27, the Skidmarks-style look):** painted once into an image in that projection. Ground and road are a crumpled sheet of big flat triangles (72 units across, corners raised up to 30 at random), each lit a little differently, drawn in four shades of the surface colour with a 4×4 ordered dither between them. That gives every surface the fine checker stipple and faceted look of the reference screenshots. A few darker specks are scattered over it. Skid marks are drawn into the same image.
- **Road edges (build 27):** a thin white line runs along both edges. Red-and-white kerbs are painted only on the inside of corners. On the outside of the sharper corners (not the banked ones, the bridge or the jump) a raised kerb wall of red-and-white blocks, 9 units high, stands just past the edge; it is a hard wall, so the car can't run wide there. Pale arrows are painted on the road before each corner, turned slightly into it.
- **Scenes (build 27):** the Scene button cycles Canyon (clay on sand, round trees), Meadow (clay through green fields, round trees and pines), Frost (clay through snowy pines, a little less grip) and Tarmac (grey asphalt with blue-and-white kerbs across the desert, cacti). Cars are drawn 15% bigger than their collision size.
- **Cars:** small 3D models made of boxes and tapered boxes. They're projected, back-face culled and flat-shaded every frame, so they turn smoothly to any angle.
- **Track width:** the road's half-width is 110 (it was 92 up to build 22). The Normal circuit can't get much wider without its hairpin and loop running into each other. Bigger circuits were tried in build 23 but slowed the race down. Tyre stacks, bales, spectators and trees sit close to the road so the ground around it isn't empty.
- **Pixels:** the scene is drawn into a low-resolution canvas (about 300–520 px wide, divided by 1.1 in Auto zoom) and scaled up without smoothing. The HUD is drawn at full resolution on top.
- **Zoom:** Auto (default) follows the player's speed: about 1.5× when slow, easing out to 1.1× at top speed, so the cars look big in corners and you can see ahead on the straights. It crops the low-resolution scene, so it costs nothing extra. Fixed 1× and 1.3× are there to compare, under the Zoom button between races. The camera looks a little further ahead as zoom goes up.
- **Depth:** trees, spectators, bales, signs and cars are sorted by ground position, back to front.
- **Circuit:** a figure-8. Start straight, fast sweeper, chicane, a banked horseshoe, fast esses, a diagonal down to the south-west, a jump on the bottom straight, a tight hairpin, then the run back to the start over a crossover bridge that spans the diagonal.
- **Paperclip (second circuit, build 26):** chosen with the Track button between races (reloads). Four long legs run left to right on screen and are stacked down it, joined by a banked hairpin, a tight flat hairpin and a wide hairpin for long slides; leg 1 has a fast kink, leg 2 a chicane, leg 3 the jump, leg 4 esses, and a short run up the left side closes the lap. Because the camera squashes the ground vertically, two or three legs are on screen at once. It is laid out in screen terms (right and down) and turned into map coordinates. Each circuit is a small definition: route points, start, jump, banking and an optional bridge. Best laps are kept separately for each circuit.
- **Crossroads (third circuit, build 28):** a plain figure of eight that crosses itself at road level, the way the old Amiga tracks did, so cars can meet in the middle. It is drawn with a turtle in screen terms: two straight legs cross at 76°; a big fast loop on the right (legs 1000, corners of radius 250) and a tighter loop on the left (legs 840, radius 190), each with a short end straight between its two corners. No bank, bridge or jump. Length about 7200, laps about 20.6 s for the computer drivers. The X crossing leaves four sharp pointed islands, like the reference screenshots. Since build 29 the road flares out on the outside of the corners, by up to 110 units, so the outer edge of each loop end is one big sweeping bend while the inside stays tight; the flare is spread across the short end straight so the two corners of a loop join into one bend, and eased out along the legs before the crossing. The kerb walls, tyre stacks and the hard edge follow the flared edge. Since build 30 each loop end of Crossroads is gently banked: the road rises from the inside edge to 26 units at the flared outside edge (the Figure 8 horseshoe rises to 62), with a raised kerb and an embankment instead of the kerb walls. Banks are now defined by a spine segment (the two corner centres of a loop end), a reach, an ease-out and a height, so one circuit can have several; the banked road gets the same faceted dither as the flat road. Since build 31 the long straight back into the crossing (the lower right leg, about 520 from the middle) has a kicker: a real wooden ramp across the full width that is a flat, straight slope rising 40 units over 7 samples (98 units; build 35, it curved up in builds 33 and 34). Cars climb it (the road height follows it) and leave the lip along its slope, with no extra upward kick, so the take-off is smooth; gravity while flying off it is light (480 instead of 1150). At race speed that is about 0.8 s in the air, peaking about 58 units up and landing about 280 units on, short of the crossing. The car's pitch follows its flight path, matching the ramp at take-off. A hard landing doesn't bounce; it loosens the rear, throws dirt and, for the player, thuds and buzzes. It is built from 3D pieces (planked deck sliced across the road, dark sides and lip face) depth-sorted with the cars. Figure 8 and Paperclip keep their painted jumps. Builds 36 and 37 had full-width dirt whoops on the first leg of the left loop; build 38 removed them after the playtest (no steering or sliding on them, no fun). Since build 37 the left loop is higher ground: a plateau 30 units up. The road climbs onto it on the out leg (660 to 800 from the crossing), runs level round the banked loop end, and on the way back rises over a short lip (12 more over 42 units) at 520 out, then drops away steeply to the ground at 330 out. A car leaves the ground when the ground drops away under it faster than gravity could pull it down, and only on the plateau's crest, so a fast car flies off it (gravity 560): about 0.6 s in the air, about 38 units up at most, landing about 220 on, short of the crossing. The infield inside the loop is raised too, with a cliff edge across the island. Earth slopes run down both sides of the raised road, drawn with the ground's dither and softer light, and trees, signs and tyres on the plateau stand on it.
- **Drift:** in the 3/4 view, Drift (Space) loosens the rear and keeps the power on unless you brake, so one thumb can move from Gas to Drift without the car dying. The rear's looseness fades over about a second after you let go, and a car that is already sliding grips less until it straightens, so you can hold a slide on the gas. Computer cars corner on grip and don't use Drift.
- **Controls (one mode since build 25):** the car accelerates by itself; you steer and power-slide. On touch screens, drag anywhere in the left area and the car steers towards the direction your thumb points on screen (screen directions are turned back into map directions, so it works in the diagonal view). Pointing sharply away from the car's heading eases off the gas; pointing behind the car brakes and then reverses. On a keyboard, the arrows or A/D steer and down brakes and reverses. The Drift button (Space on a keyboard) charges a boost meter while the car is really sliding (full in about 1.1 s); letting go fires a burst of extra speed and pull, up to about 1.1 s long. Builds 17 to 24 also had a Buttons mode (◀ ▶, Drift, Brake, Gas), dropped because Point played better on both phone and Mac.
- **Landscape (build 18):** on a phone turned sideways the race fills the screen. The left half of the screen is an invisible aim area and the right half is the Drift area, marked by a faint round DRIFT button. All touch areas stay 36 px clear of the bottom edge (the iPhone home swipe) and 22 px from the sides. The settings bar appears only between races. In portrait, a hint asks you to turn the phone.
- **Aim side (build 34):** on touch screens the Aim button swaps the two areas: Aim: Left (default) aims with the left thumb and drifts with the right; Aim: Right mirrors it, for players who aim with the right thumb. It works in the portrait pad and the landscape overlay, is remembered between visits ('skidracer34.hand'), and is hidden on desktop. On small phones on their side the bar buttons drop their "Scene:", "Track:", "Zoom:" and "Sound:" prefixes so they all fit.
- **Bumps:** car-to-car hits push both cars apart with a lively rebound, turn each car by where it was hit along its length, and loosen it so it slides off. Hard hits throw sparks and, for the player, play a thud and buzz the phone (Android).
- **Skid buzz:** while your car skids, the phone gives short buzzes, longer the harder it slides. This works on Android; iPhone browsers have no vibration.
- **Crossover bridge:** each centreline sample has a road elevation. On the return straight it ramps up over 16 samples to 70 units, stays level across the span, and ramps down again. The road under the bridge is painted into the ground image, with a dithered shadow. The bridge itself (deck, kerbs, rails, fascia and ramp retaining walls) is built once as small 3D quads, and each frame they are depth-sorted together with the cars and scenery, so cars underneath disappear under the deck and cars on top are drawn over it. Cars slow going uphill, leave no skid marks up there, and only collide with cars at the same level.
- **Banking:** each centreline sample has a bank amount (0 to 1) and an outside direction. The surface height rises from the inner edge to a raised rim (up to 62 units), with a sloped embankment outside it. The horseshoe turns about 240° on a radius of 210, with its entry and exit legs pinching in at the neck. The bank is painted as shaded 3D strips into the ground image. Cars ride at the surface height and tilt with the slope. On the banking they get extra grip, and below about 260 speed they slide downhill, so the high line is the fast one.

## How to work on this

The game is built a small step at a time with Claude, and everything a new session needs lives in this repository, not in a chat.

- **Home:** all work goes in this repository (`soloisdead/skid-racer`) on `main`. Prototype 2 is one file, `three-quarter/index.html`.
- **One thread per topic, one at a time.** Start a new chat for each focused topic (a circuit, controls, a new feature) and close it when the topic is done or the chat gets long. Don't run two threads on the game at once: everything is in one file, so parallel edits collide.
- **Start a thread** by pointing it here, for example: "Continue Skid Racer in soloisdead/skid-racer (main only). Focus: <topic>. Read README.md and DECISIONS.md first. Test with three-quarter/tools/."
- **Ready-made prompts** for bigger tasks are in [`prompts/`](prompts/), for example [a new fun circuit](prompts/new-circuit.md).
- **Small builds.** One change per build: build, check, publish, play, react. Each build bumps the number in the page header.
- **Check every build** with the scripts in `three-quarter/tools/` (see its README): laps still finish with no page errors, lap times stay put unless handling was meant to change, jump air times look right, and screenshots of the changed track look right.
- **Keep the docs current.** README says how things work now; DECISIONS says what was chosen and why, the playtest notes and what's still open. Update both with every build, then commit and push.
- **Playtest notes** go in DECISIONS straight after playing, even one line: they show what's working so later changes don't undo it.
- **Publishing:** the playable page is the private artifact `37697aed-ec4e-4f48-b406-84ef5939052b` (Skid Racer 3/4); republish `three-quarter/index.html` to it after each build.
- **Housekeeping:** every so often, review DECISIONS: close answered questions and trim the still-open list.
