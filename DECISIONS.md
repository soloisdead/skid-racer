# Skid Racer: prototype decisions

What the prototypes have settled, what is still open, and a first cut at the MVP scope.
Last updated 9 December 2026 (3/4 view, build 15).

**Prototype** means answering risky questions cheaply; the code may be thrown away.
**MVP** means the smallest real game we would let other people play.

## Decided

These were chosen by playing the prototypes, or confirmed after trying the alternatives.

| Area | Decision | Why |
| --- | --- | --- |
| Race length | 3 laps. | Confirmed in the first playtest. |
| Main prototype | Carry on with the 3/4 view (`three-quarter/`). The top-down prototype (`index.html`) stays as a reference and gets no more work. | The 3/4 view is closer to the look we want. |
| Road width and scenery | Road half-width 110 on the Normal circuit (was 92). Tyre stacks along the edges, spectators and trees close to the road. | Confirmed in the build 24 playtest on a Mac and on iPhone. |
| Zoom | Auto: about 1.5× when slow, easing to 1.1× at top speed. Fixed 1× and 1.3× stay in the Zoom button for now. Exact values under Current numbers. | Confirmed in the build 24 playtest on a Mac: it "adds a little extra". Phone playtest also positive. |
| Race rhythm | Keep the Normal circuit's pace: a corner every second or two, laps about 23 s. Don't fill the screen by making the circuit bigger. | Build 23's larger circuits looked better but felt slow and boring. |
| Camera | Fixed isometric-style view: the map turned 45° so the track runs diagonally, seen from 22° above the ground (was 35°; build 22). The camera follows the player and looks slightly ahead. | Tried a straight-on view tilted 50°: it felt too top-down. The corner-on view is closer to classic isometric racers. The owner test-drove 35°, 30°, 26.6° and 22° in build 21: 22° looks closest to Skidmarks. |
| Art direction | Low-resolution pixel art scaled up with hard edges, dithered ground, real-time 3D box models for cars, flat sprites for people and trees. All original art: no copied brands, signs or tracks. | Gives the retro look and stays cheap to make. |
| Controls | One mode, Point (build 25): the car accelerates by itself; you steer and power-slide. Touch: drag on the left to aim, hold on the right to drift, let go to boost. Keyboard: arrows or A/D steer, Space drifts and charges the boost, down brakes and reverses. | Build 17 to 24 offered Buttons (◀ ▶, Drift, Brake, Gas) beside Point. The owner preferred Point on both the iPhone and the Mac, and Brake was never used. Small buttons were often missed, and a sliding steer strip felt confusing. |
| Phone orientation | Landscape. On a phone turned sideways the race fills the whole screen and the controls sit on top of it; portrait shows a "turn your phone" hint (and still works). | Room for both thumbs without covering the track. Safari can shrink its address bar in landscape. |
| Screen edges | Touch zones stay 36 px above the bottom edge (plus the safe area) and 22 px from the sides. The settings bar only shows between races, and the controls hide then. | The bottom edge on iPhone is the home swipe; the side edges are the back swipe. |
| Drift button | Power-drift: Drift loosens the rear and keeps the power on unless braking. The slide fades over about a second after letting go. | On a phone one thumb moves between Gas, Brake and Drift; a handbrake that killed the speed made Drift useless. |
| Skid feedback | Skid marks, dust, a tyre screech and, on Android, a short phone buzz while sliding. | iPhone browsers have no vibration, so the buzz can't be the only cue. |
| Track features | Keep: banked horseshoe (high line is fastest), crossover bridge, a jump, hairpins, drivable kerbs, slower runoff. | Each one changes how you drive a corner. |
| Walls and kerbs | Kerbs are drivable with a little less grip. Hitting a wall keeps your speed along the wall and turns the nose with it. | Cars used to almost stop on kerbs, which felt unfair. |
| Settings | Two looks for the same layout: Canyon (red clay, desert) and Frost (snowy, a little less grip). | Cheap variety, and it tests that grip changes are noticeable. |
| Tech | One HTML file per prototype, plain canvas, no engine, no build step. Track painting uses filled shapes only, never wide strokes. | Fast to change. Safari leaves cracks in very wide strokes. |
| Versioning | A build number is shown under the title. | Makes it easy to check which version a phone is showing. |
| Home | All Skid Racer work lives in `soloisdead/skid-racer`. | |
| Aim side | The Aim button mirrors the touch controls (aim with the right thumb, drift with the left). Left-thumb aim stays the default (build 34). | Owner's idea: some players will use the Point control with the right thumb. Owner tested it on 10 Dec: works, and right-thumb aim feels good. |

## Being compared

| Area | Option A | Option B |
| --- | --- | --- |
| Circuit style | **Figure 8** (builds 1 to 26): spread out, with a crossover bridge, a banked horseshoe and a jump. Most of the screen is sand around one piece of road. | **Paperclip** (build 26): four legs stacked down the screen, joined by hairpins, so two or three pieces of track are on screen at once, like Skidmarks. Same road width and lap time, about 23 s. |
| Circuit style (cont.) | **Crossroads** (build 28): a plain flat figure of eight with an at-grade crossing, made to look like a Skidmarks track on screen. Build 29: corners flare out to a much wider, bigger bend on the outside (owner: "looks way more cooler"). Build 30: the 180° loop ends are a little banked (rim 26 units, the Figure 8 horseshoe is 62). Build 31: a wooden kicker ramp on the long straight back into the crossing throws the cars into the air. Build 32: owner found the air time too short; the ramp is taller and throws much harder (about 0.9 s in the air instead of 0.35 s), with pitch and a landing bounce. Build 33: owner found the take-off hop unnecessary; the car now leaves along the curved ramp's lip and floats forward (about 0.8 s, lighter gravity), and landings no longer bounce. Laps about 20.6 s. | |
| Look | **Build 26 and earlier:** soft noisy ground, red-and-white kerbs all the way round, a dark edge under the road. | **Skidmarks-style (build 27):** faceted, dithered ground and road; thin white edge lines; kerbs only on the inside of corners; raised kerb walls on the outside; arrows before corners; four scenes (Canyon, Meadow, Frost, Tarmac). Made from the 48 Skidmarks screenshots the owner sent on 10 Dec, with original art only. |

Switch with the Track button between races. Decide whether the folded style is the way to fill the screen, and whether both styles belong in the MVP. For the look, build 26 is in git history (commit a2ca442) if a side-by-side is needed.

## Current numbers (tuned by feel, not yet tested with other players)

- Track: 110 half-width plus 12 kerb (92 until build 23); tyre stacks 26 outside the kerb; samples every 14 units; 3 laps.
- Dirt: top speed 410, grip 4.2. Kerb: 370, 3.8. Runoff: 250, 3.2. Frost multiplies grip by 0.86.
- Steering builds up with speed (full from 120) and eases off slightly near top speed; Drift gives up to 1.45× steering, cuts sideways grip by up to 72% and keeps 85% power; looseness fades at 1.1 per second. A sliding car grips up to 30% less until it straightens.
- Bumps: rebound 0.8, cars 34 apart at contact, spin from where they are hit, sparks, thud and buzz on hard hits.
- Bank: rim up to 62 high; extra grip on the slope; below about 260 speed cars slide downhill.
- Bridge: 70 high; ramps of 16 samples.
- Camera: 22° above the ground, map turned 45°. Auto zoom (owner likes it, 10 Dec 2026):
  - Target zoom from the player's speed: 1.5× at speed 90 or less, falling in a straight line to 1.1× at speed 350 and above (top speed on dirt is 410).
  - Eased towards the target: zooming out follows at a rate of 2.2 per second, zooming in at 1 per second, so it backs off quickly when you speed up and comes in gently.
  - The low-resolution scene is drawn for the widest view (1.1×) and a part of it around the car is shown, so zooming costs nothing. Low-res width: 300 px on narrow screens, otherwise screen width ÷ 2.3 clamped to 380–520 px, then divided by 1.1.
  - The camera looks ahead of the car by 0.3 s plus 0.15 s for each step of zoom above 1× (about 0.38 s at 1.5×).
  - Fixed zooms 1× and 1.3× are still offered on the Zoom button.
- Paperclip: legs run left to right on screen (the long, clear direction), 340, 360 and 400 apart centre to centre, joined by hairpins of radius 170 (A, banked), 180 (B) and 200 (C). No curve is tighter than radius 150 and no two legs come closer than 295, so there is a gap of at least 50 between the kerbs. Tall trees are kept out of the gaps between legs so they don't hide the leg behind. Lap about 7,800 units, like Figure 8.
- Computer cars: about 22.4 to 23.3 seconds a lap on either circuit, with mild catch-up for cars that fall behind.

## Playtest notes

**9 December 2026, the owner, on iPhone (build 15):**
- Enjoyed it and wanted to play again: the core loop works for at least one player.
- Drifting and sliding are the fun part, but there is not much of them yet: wants more.
- Bumping into other cars is so soft it is hardly noticeable: needs to be stronger.
- Three laps is the right length for now.

**9 December 2026, the owner, on iPhone (build 18, landscape, Point controls):**
- Point controls are fun: "I want to keep playing again and again."
- Pressing Drift flashed a big grey box on screen: Safari's tap highlight on the half-screen Drift area. Turned off in build 19.
- The aim control sometimes stuck where the thumb first touched, near the left edge, and stayed there after lifting and touching again. Cause: a lost finger-lift left it thinking the old touch was still down, so it ignored new ones. Fixed in build 20.

**10 December 2026, the owner (builds 21 to 24, camera and track tests; build 24 played on a Mac in the browser with the keyboard):**
- 22° camera looks closest to Skidmarks.
- 2× zoom hides the track ahead. Bigger circuits (Wide, Wider) look better but feel slower and more boring.
- Build 24: enjoys the game flow. Best time went down from about 1:09 to 1:04 (on the Mac, so not directly comparable with phone times). Auto zoom "adds a little extra". The tyre stacks make the scenery better; trees and spectators close to the road are good too.
- Build 24 on iPhone as well: the game flow is enjoyable there too. Best time 1:06.

## Still open

1. **Is it fun for other people?** The owner enjoyed it (see playtest notes); nobody else has played yet. This is the most important open question.
2. **Handling:** first playtest asked for more drifting and sliding; build 16 adds power-drift and slides that last. Check whether it's now enough, or too much.
3. **Touch steering:** are big buttons good enough for a whole championship, or should we try tilt steering or an on-screen wheel?
4. **Filling the screen:** Skidmarks fills the screen with track and cars. Tried so far: fixed zoom (1.6× looked good but the road still felt narrow; 2× hid the track ahead), and bigger circuits with wider roads (build 23: Wide and Wider looked better but felt slow and boring, because corners came less often). The owner's verdict: the Normal circuit at 1× to 1.3× has the best flow. Build 24 keeps the Normal circuit and its rhythm, widens the road about 20% (as far as the layout allows), adds Auto zoom (1.5× slow, 1.1× at top speed) and puts tyre stacks and scenery close to the road. Next idea if still not enough: a new, more compact circuit that folds back on itself, so two or three pieces of track are on screen at once, like Skidmarks.
5. **Opponents:** difficulty and how much catch-up is fair. Bumps were far too soft in the first playtest; build 16 makes them much stronger. Check how they feel now. Not a focus for the prototype (owner, 10 Dec 2026): tune difficulty for the MVP. For reference, in build 24 the owner's best race (1:04 to 1:06) beats the fastest computer car, Bolt (about 1:09.5), by 3 to 5 seconds.
6. **Car variety:** one car that handles the same for everyone, or several cars with different grip, speed and weight?
7. **Pickups or not:** turbo boosts, oil slicks and the like, or pure racing?
8. **Sound:** the current sound effects are made in code as placeholders.
9. **Tech for the MVP:** stay with one file and plain canvas, or split into modules with a simple build?

## How to close the open questions

- Let 3 to 5 people play on their own phones and on a laptop, explaining nothing. Watch where they crash, what they ask about, and whether they ask for another race.
- Write down lap times and where people leave the track.
- Change one thing at a time and keep the decisions above up to date.

## MVP scope (proposal, not yet agreed)

- 3 tracks, each with at least one signature feature (banking, a bridge, jumps).
- 4 cars with clearly different handling.
- A championship of races, with points and standings.
- Best laps and results saved on the device.
- Touch and keyboard controls, plus game controller support if it is cheap to add.
- Proper sound effects and one music loop.

Not in the MVP: online play, a track editor, accounts, unlocks or shops.
