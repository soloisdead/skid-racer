# Skid Racer: prototype decisions

What the prototypes have settled, what is still open, and a first cut at the MVP scope.
Last updated 12 December 2026 (3/4 view, build 62).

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
| Controls | One mode, Point (build 25): the car accelerates by itself; you steer and power-slide. Touch: drag on one side to aim, hold on the other to drift, let go to boost. The Aim button chooses the side (see Aim side). Keyboard: arrows or A/D steer, Space drifts and charges the boost, down brakes and reverses. | Build 17 to 24 offered Buttons (◀ ▶, Drift, Brake, Gas) beside Point. The owner preferred Point on both the iPhone and the Mac, and Brake was never used. Small buttons were often missed, and a sliding steer strip felt confusing. This also settles the old open question about touch steering. |
| Phone orientation | Landscape. On a phone turned sideways the race fills the whole screen and the controls sit on top of it; portrait shows a "turn your phone" hint (and still works). | Room for both thumbs without covering the track. Safari can shrink its address bar in landscape. |
| Screen edges | Touch zones stay 36 px above the bottom edge (plus the safe area) and 22 px from the sides. The settings bar only shows between races, and the controls hide then. | The bottom edge on iPhone is the home swipe; the side edges are the back swipe. |
| Drift button | Power-drift: Drift loosens the rear and keeps the power on unless braking. The slide fades over about a second after letting go. | On a phone one thumb moves between Gas, Brake and Drift; a handbrake that killed the speed made Drift useless. |
| Skid feedback | Skid marks, dust, a tyre screech and, on Android, a short phone buzz while sliding. | iPhone browsers have no vibration, so the buzz can't be the only cue. |
| Track features | Keep: banking (high line is fastest), crossover bridge, jumps, hairpins, drivable kerbs, slower runoff. Crossroads adds a flat crossing where cars can meet, corners that flare out wide on the outside, a 3D kicker ramp that throws cars into the air (builds 28 to 35) and a raised left loop with a drop-off jump back down (build 37) and a crest at the top of the climb onto it that makes the car hop (build 39). You can turn either way at the crossing, with laps counted only along the route, a WRONG WAY sign off it and arrows showing the race direction (build 44). Builds 37 to 45 had a drop-off jump and a hop on the plateau; since build 46 it is a smooth drive up and down instead (the owner wanted a different feel from the kicker). Full-width dirt whoops (build 36) were tried and removed in build 38: no steering or sliding on them, no fun. | Each one changes how you drive a corner. The owner liked the flared corners ("looks way more cooler") and asked for more air off the ramp, then for a smooth take-off without a hop. |
| Walls and kerbs | Flat red-and-white kerbs on the inside of corners, drivable with a little less grip. Raised kerb walls on the outside of sharper corners (not on banks, the bridge or near jumps): hard, you can't run wide there. Elsewhere a thin white edge line. Hitting a wall keeps your speed along the wall and turns the nose with it (build 27). Hitting a wall is a punishment: it costs speed, in both handlings (owner, 11 Dec 2026, after trying bouncy walls in build 56); in Toy you can't slide along a wall at speed (build 58). | Matches the Skidmarks screenshots. Cars used to almost stop on kerbs, which felt unfair. Bouncy walls felt like a pinball. |
| Scenes | Four scenes for every circuit, chosen with the Scene button: Canyon (red clay, desert sand), Meadow (clay through green fields), Frost (clay through snow, a little less grip) and Tarmac (grey asphalt, blue kerbs, desert). Build 27; Canyon and Frost since build 9. | Cheap variety, and it tests that grip changes are noticeable. |
| Tech | One HTML file per prototype, plain canvas, no engine, no build step. Track painting uses filled shapes only, never wide strokes. | Fast to change. Safari leaves cracks in very wide strokes. |
| Versioning | A build number is shown under the title. | Makes it easy to check which version a phone is showing. |
| Home | All Skid Racer work lives in `soloisdead/skid-racer`. | |
| Aim side | The Aim button mirrors the touch controls (aim with the right thumb, drift with the left). Left-thumb aim stays the default (build 34). | Owner's idea: some players will use the Point control with the right thumb. Owner tested it on 10 Dec: works, and right-thumb aim feels good. |

## Being compared

**Circuits** (switch with the Track button between races; it reloads):

| Circuit | What it is | Lap (computer) | Owner's view so far |
| --- | --- | --- | --- |
| **Figure 8** (builds 1 to 26) | Spread out, with a crossover bridge, a banked horseshoe and a jump. Most of the screen is sand around one piece of road. | about 22.7 s | The reference: liked the flow in build 24. |
| **Paperclip** (build 26) | Four legs stacked down the screen, joined by hairpins (one banked), so two or three pieces of track are on screen at once. | about 22.6 s | Not commented on yet. |
| **Crossroads** (builds 28 to 53) | A plain flat figure of eight made to look like a Skidmarks track on screen: an at-grade crossing with four pointed islands, a fast loop and a tighter one, corners that flare out wide on the outside, gently banked loop ends, a kicker ramp; since build 52 a Skidmarks layout: flat, chicanes on both loops, a balloon hairpin round a small island, a kinked end. | about 21.1 s | The one most shaped by the owner: "not bad", then flared corners, banking and a bigger jump on request. Raced with the banking and jump: enjoyed it. Whoops tried and dropped; the drop-off jump off the raised loop is good. |

Decide which circuit style fills the screen best and how many circuits (and which) go into the MVP.

**Handling** (Handling button between races, build 54; remembered on the device):

| Handling | What it is | Lap (computer, Fig 8 / Paperclip / Crossroads) | Owner's view so far |
| --- | --- | --- | --- |
| **Toy** (default, build 54) | Skidmarks' Matchbox-car feel, built up a step at a time. Build 54: top speed almost at once, faster, the same grip everywhere, quick steering, slides by itself in hard turns. | about 18.7 / 18.7 / 16.8 s | Build 54 on iPhone: the controls are more fun, snappier, and match the speed of the car. |
| **Refined** (builds 16 to 53) | Grip that differs by surface and scene, drifts you set up with Drift, a boost charged by sliding, lines that reward precision. Kept exactly as it was. | about 22.7 / 22.6 / 21.1 s | Fun, but "a refined driving experience", not Skidmarks (build 53 playtest). |

Plan for Toy, one build each, playtesting in between (proposed 11 Dec, order can change; build 55 was a WRONG WAY fix): (54) speed, steering and grip; (56) bouncy walls and kerb walls: tried and taken out again in build 57 (the owner didn't like it); (59) car bumps as a soft shove: hardly noticeable; (60) bumps you see and feel: a toy hop, screen shake, sparks and a crunch; then maybe knock-aside and rivals who bump back; (59) Drift and boost: a quick flick that swings the tail out, no boost meter to charge; (60) tune the computer cars for Toy (bumping each other, catch-up). Then decide which handling stays.

**Look:** the Skidmarks-style look (build 27: faceted, dithered ground and road; thin white edge lines; kerbs only on the inside of corners; raised kerb walls on the outside; arrows before corners; four scenes) has been the only look since build 27, made from the 48 Skidmarks screenshots the owner sent on 10 Dec, with original art only. The owner has kept building on it but hasn't said yet that it is settled. Still unbuilt from the screenshots: a dot-matrix scoreboard, marquee tents and yellow-and-black chevron signs. The old look (build 26) is in git history (commit a2ca442) if a side-by-side is needed.

**Flared corners on the other circuits:** Crossroads only so far. Possible on Figure 8 and Paperclip, but where two legs run close together the flare must be limited.

## Current numbers (tuned by feel, not yet tested with other players)

- Track: 110 half-width plus 12 kerb (92 until build 23); tyre stacks 26 outside the kerb; samples every 14 units; 3 laps.
- Dirt: top speed 410, grip 4.2. Kerb: 370, 3.8. Runoff: 250, 3.2. Frost multiplies grip by 0.86.
- Steering builds up with speed (full from 120) and eases off slightly near top speed; Drift gives up to 1.45× steering, cuts sideways grip by up to 72% and keeps 85% power; looseness fades at 1.1 per second. A sliding car grips up to 30% less until it straightens.
- Bumps: rebound 0.8, cars 34 apart at contact, spin from where they are hit, sparks, thud and buzz on hard hits.
- Bank: rim up to 62 high on the Figure 8 horseshoe and the Paperclip hairpin, 26 on the Crossroads loop ends; extra grip on the slope; below about 260 speed cars slide downhill. A bank is a spine segment with a reach, an ease-out and a height, so a circuit can have several.
- Corners (build 27): flat kerbs on the inside where the road turns more than 0.36 rad over ±8 samples; raised kerb walls (9 high, from 6 to 14 outside the kerb) on the outside where it turns more than 0.5, in runs of at least 6 samples; the car's centre is held 10 inside the wall.
- Bridge: 70 high; ramps of 16 samples.
- Camera: 22° above the ground, map turned 45°. Auto zoom (owner likes it, 10 Dec 2026):
  - Target zoom from the player's speed: 1.5× at speed 90 or less, falling in a straight line to 1.1× at speed 350 and above (top speed on dirt is 410).
  - Eased towards the target: zooming out follows at a rate of 2.2 per second, zooming in at 1 per second, so it backs off quickly when you speed up and comes in gently.
  - The low-resolution scene is drawn for the widest view (1.1×) and a part of it around the car is shown, so zooming costs nothing. Low-res width: 300 px on narrow screens, otherwise screen width ÷ 2.3 clamped to 380–520 px, then divided by 1.1.
  - The camera looks ahead of the car by 0.3 s plus 0.15 s for each step of zoom above 1× (about 0.38 s at 1.5×).
  - Fixed zooms 1× and 1.3× are still offered on the Zoom button.
- Paperclip: legs run left to right on screen (the long, clear direction), 340, 360 and 400 apart centre to centre, joined by hairpins of radius 170 (A, banked), 180 (B) and 200 (C). No curve is tighter than radius 150 and no two legs come closer than 295, so there is a gap of at least 50 between the kerbs. Tall trees are kept out of the gaps between legs so they don't hide the leg behind. Lap about 7,800 units, like Figure 8.
- Crossroads: two straight legs crossing at 76° (map units); right loop legs 1000 with corners of radius 250, left loop legs 840 with radius 190, each with a short end straight. Lap about 7,200 units. Corner flare up to 110 on the outside, joined across each end straight (30 samples) and eased over 20. Loop ends banked to 26 (build 49 tried 55 on the plateau). Kicker 520 from the crossing on the straight back into it: a flat straight slope, 40 high over 7 samples (98 units; build 35, it was curved); cars leave along the slope with gravity 480 (normally 1150): about 0.8 s in the air, peak about 58, landing about 280 on. No bounce on landing. Plateau (builds 37, 46 and 47): the left loop end 60 up (30 until build 46); drive up 220 to 480 out on the out leg, level round the first corner and the end straight, drive down from the start of the second corner to halfway along the return leg (840 units since build 50; 420 before); both slopes smoothstep, no lift-off (build 46; builds 37 to 45 had a hop and a drop-off jump). Infield raised with a cliff across the island.
- Toy handling (build 54): road and kerbs top speed 480, grip 3.5, the same in every scene; runoff 400, grip 3.4, drag 0.8; acceleration 1100 (Refined 420); turn 3.4 from speed 50 (Refined 2.75 from 120, easing 22% at top speed); steering response 12 with Point, 8 on keys (Refined 7); auto-slide: looseness up to 0.45 × steering, from speed 200 to full at 400; no extra grip loss while sliding (Refined 30%). Computer cars' corner speeds scale with Toy grip (3.5/4.2) and top speed 480. Jumps: the Crossroads kicker about 0.9 s in the air, peak about 71, landing about 380 on (Refined 0.75 s, 57, about 240 on); the Figure 8 jump lands about 80 further on.
- Walls, both handlings: restitution 0.25, 1% speed lost, nose turned 35% towards the wall, up to 0.2. Toy adds (build 58): friction 0.45 (speed along the wall cut by 0.45 × the push off it), scrape 3 per second while touching, and gas cut to 25% for 0.4 s after a touch. Since build 61 a Toy wall hit of more than 80 into the wall is also a bump: a hop as for a car bump with impulse 0.6 × that speed, at most 220 upwards (about 24 high), rocking away from the wall, sparks, and for the player shake, crunch and buzz; the gas cut runs down in the air as well. On a flat straight (Figure 8 sample 271), 1 s after a 35° hit: build 60 about 393, build 61 about 381. Build 56 tried bouncy Toy walls (restitution 0.6, nose swung along the wall); removed in build 57. Hits at speed 450 (`tools/walls.js`, Figure 8), Toy: 20° lowest about 330, 35° about 190, back to 90% in about 1 s; 50° about 30, back in about 1.5 s. Refined: 35° about 260 and 2 s; 70° a dead stop.
- Toy car bumps (build 60): restitution 0.55 (Refined 0.8; build 59 tried 0.3 with half the spin), spin as Refined, looseness up to 0.7 (Refined 0.9). A bump with impulse above 30 pops both cars up at 80 + 1.6 × impulse (at most 300) under gravity 1000, rocking them sideways by up to 0.35 while in the air. Player bumps: screen shake up to 3 low-res pixels fading over 0.25 s, sparks up to 3.6 times as many and twice as fast, a crunch (filtered noise burst) over the thud. Measured (`tools/bumps.js`, Figure 8, cars driving straight): hops about 18 (side shove), 33 (rear-end at 470 into 300), 44 (T-bone); rear-end hitter keeps about 360 (Refined about 340).
- Toy knock-aside (build 62): one car is the hitter if it approaches more than 40 faster than the other; hitter impulse × 0.55 and spin × 0.4; the car hit impulse × 1.25, loose 1, and a turn rate of 3 × (torque from where it was hit, −1 to 1) × (impulse / 110, 0.35 to 1.3) rad/s fading at 4.5 per second (about 0.67 rad, 38°, per unit at full strength). Even shoves (neither car clearly faster) as build 60.
- Computer cars: about 22.4 to 23.3 seconds a lap on Figure 8 and Paperclip, about 20.6 to 21.6 on Crossroads, with mild catch-up for cars that fall behind.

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

**10 December 2026, the owner (builds 25 to 34):**
- Buttons mode isn't needed: Point works on the Mac too (build 25 drops Buttons).
- Build 26 look: "not bad, but not close enough to Skidmarks; Skidmarks looks way cooler". Sent 48 reference screenshots; build 27 is the Skidmarks-style look.
- Crossroads (build 28): "not bad". Wanted the road to widen in the corners with a bigger bend (build 29), the 180° bends a little banked (build 30) and a bump on a long straight that sends the car into the air (build 31).
- Build 31: air time too short (build 32 throws much harder). Build 32: the hop when leaving the ramp is unnecessary, just flying forward is enough (build 33).
- Build 34: Aim: Right works, and aiming with the right thumb feels good.
- The Crossroads ramp should be flat, not curved (build 35: a straight slope, steeper so the air time stays about 0.8 s).
- Crossroads with its banked loop ends and the kicker jump: raced by the owner, enjoyed it.

**10 December 2026, the owner (builds 36 and 37, Crossroads):**
- Dirt whoops (build 36): can't steer or slide on them, they don't slow you down, and they add nothing fun, including right before the climb onto the raised loop. Removed in build 38.
- Build 39 answers the "climb isn't special" note: a crest at the top of the climb that makes the car hop onto the plateau.

**10 December 2026, the owner (build 39, Crossroads):**
- The hop at the top of the climb feels good and the landing is easy.
- The last jump maybe doesn't add as much fun: the jumps need variation of some kind. Owner chose: the drop-off should land into a corner (build 40).

**11 December 2026, the owner (build 40, Crossroads):**
- Landing the drop-off into the corner is fun. You can set the car up before the lip by angling it; braking isn't needed at all.
- The drop edge is hard to see: on the very first lap it isn't recognisable, only after it has happened once. Build 41 paints the lip and the top of the drop as a red-and-white chequered band across the road (wide, unlike the thin black-and-white start line).
- Build 41: now you can see something is painted there, but the chequered band looks out of place. Owner chose a shaded edge instead (build 42): the lip catches the light and the drop below it is in shadow, no paint.
- Build 42: you can see a track feature is coming, but on a first approach from that angle it's hard to guess what it is. Owner's call: leave it as it is (players learn it after one pass). Not tried: a wooden lip like the kicker, the cliff face shown beside the road, a JUMP sign.
- The first loop (the big right loop where the race starts) is empty: it has no features of its own, only the second loop does. (Its banked ends are there, and the kicker is on its last straight just before the crossing, but neither reads as a feature of that loop.) Owner chose loose dirt on the wide corners (build 43): the outer half of the right loop's banked end, so the high line on the banking slides more. Not playtested yet.
- At the crossing you could only drive straight on in the race direction, not turn: no free movement, and the owner doesn't like it. Cause: a code shortcut (each car only looked at its own stretch of the lap, so the other road's walls applied). Build 44: free driving at the crossing, laps count only along the route (progress pauses off it), a WRONG WAY sign, and the road arrows used before corners painted on both roads at the crossing to show the race direction.

**11 December 2026, the owner (builds 43 and 44, Crossroads):**
- Free driving works: you can drive anywhere on the track now. WRONG WAY shows when driving against the race direction and goes away on turning back. Laps count correctly as far as seen.
- Loose dirt (build 43) doesn't do much: hardly noticed. Owner's call: remove it (build 45).
- Driving at the kicker the wrong way, you could drive up it and fly just like the right way. It should stop you like a wall. Build 45: the lip is a wall from behind. Played: it stops you when driving at it backwards.
- The left loop's plateau doesn't read as a plateau: the climb and the drop look like bumps. The owner prefers a drive up and a drive down rather than jumping on and off: the kicker is already the jump, and the plateau should feel different. Build 46: smooth climb on the out leg, level on top, smooth descent through the second corner, no lift-off anywhere on the plateau. Not playtested yet. (Offered, not built: steep rocky cliff walls and shadows so the plateau reads as high ground.)
- Owner asked for the plateau to be raised more: build 47 doubles it to 60 units, with the climb lengthened to 220 to 480 out so it stays a drive up.
- On higher ground the camera isn't centred on the car any more, so what you can see of the track changes (Figure 8's bridge does the same). Cause: the camera followed the car's map position but not its height. Build 48 (Crossroads only, as asked): the camera follows the ground height under the car, smoothed; on the plateau the car was about 50 px above the camera's aim, now within about 8 px like on flat ground. Figure 8 not changed yet. Played: the camera stays centred on the plateau now.
- Owner's idea: on the plateau, after the climb, the first corner's inside should be lower than its outside, NASCAR style, carried on until driving off the plateau. Build 49: the left loop end's banking goes from 26 to 55 (outside edge above the inside), easing out through the downhill corner; the inside stays at plateau level so it meets the raised infield without a step. Laps about 0.6 s faster (high line carries more speed).

**11 December 2026, the owner (build 49, Crossroads):**
- The steep banking on the plateau doesn't make it more interesting. The downhill banked corner is too much and drops too quickly, and the visuals aren't great.
- Cars on a tilted road are drawn wrong: the car's lines aren't square to the road (the car stays upright instead of leaning with the bank).
- Owner's choices: banking back to gentle (26); the descent longer and gentler; the car drawing fixed on every track. Build 50: plateau banking 26; descent from the start of the second corner to halfway along the leg back to the crossing (840 units, was 420); cars drawn leaning with the road (rotated to the road's normal instead of sheared).
- Build 50 played (Tarmac scene, iPhone): the cars look right now. A cactus appeared to stand on the road at the outer edge of the plateau loop end. Cause: it stood on low ground behind the raised road, and scenery is drawn over the background. Build 51 leaves out any scenery that would show over raised road (only that one on Crossroads; none on Figure 8 or Paperclip). Not playtested yet.
- 11 December 2026: the owner re-sent 16 Skidmarks reference screenshots; now kept in `reference/skidmarks/`. Compared with Crossroads: look, kerbs, crossing and camera are close; the big differences are the layout (Skidmarks is much twistier and denser, with hairpins, wiggles, parallel strips of road and junctions), crowds, hay bales, photographers and billboards along the track, and the terrain, which is flat in all 16 shots (no hills or plateaus). A second batch (17 to 32) adds a jump on a straight, small round and teardrop islands that the road loops round, a crossing with a ramp band up onto a raised grass wedge (the only height seen), and a snow track. A third batch (33 to 48) adds a wooden bridge the road passes under, jumps off ramp bands at crossings and on straights, hazard chevron boards, and big open clay areas with several small islands where the road splits and rejoins.
- 11 December 2026: the owner asked for Crossroads to become a true Skidmarks circuit and left the decisions to Claude. Plan: (1) a Skidmarks layout, flat and twisty (build 52); (2) trackside life: crowds, hay bales, photographers, billboards, scoreboard; (3) tune. Build 52: flat (plateau and banking removed from Crossroads, since none of the 48 shots has hills; the code stays), chicanes on both loops' out legs, a balloon hairpin round a small kerbed island at the end of the right loop, a kinked left loop end, start line moved to the straight into the crossing from the left loop. Build 53: trackside life: denser crowds on the outside of bends, hay bale clusters with photographers on the inside of tight corners, a crowd and a dot-matrix scoreboard at the start, fewer arrows in the crossing.

**11 December 2026, the owner (builds 52 and 53, Crossroads):**
- Quite twisty, but fun. It now looks like a Skidmarks circuit and brings back memories of playing Skidmarks. The track feels alive.
- The driving doesn't feel like Skidmarks. Skidmarks felt like a toy or a Matchbox car: not about driving the perfect racing line, just very fast, and when you hit something you bump off it. Skid Racer feels like a refined driving experience instead. Getting this right has to account for mobile controls being different from the keyboard.
- Raised left loop (build 37): clearly reads as higher ground. The drop-off jump is good: it lands along the line the car is travelling, so it's easy to follow. The climb is OK but doesn't feel special or add much fun.

**11 December 2026, build 54 (not played yet):** the Handling switch, Toy by default. Toy's first step is speed, steering and grip; walls, bumps, Drift and boost are still as in Refined. A bot driving like a Point player (aim at the road ahead, no Drift, no braking) is level with or quicker than the computer cars in Toy on all three circuits, and so is a keyboard bot. To check on the phone: does Toy feel snappier and more like Skidmarks, or too twitchy? Is the speed right?

**11 December 2026, the owner (build 54, Crossroads, Toy):**
- Bug: after jumping off the wooden ramp and landing on one side of the crossing, then driving on along the race route, WRONG WAY showed although the car was going the right way. Cause: Toy throws the car further, so it can land at the crossing. Landing slightly off-line, it was nearer the other road, so the game counted it as off the route, and only took it back if it rejoined within 12 samples of where it left. By then it had driven past that point, so WRONG WAY stayed on (up to about 4 s, reproduced at 4 of 7 landing angles). Build 55: on circuits with a crossing, race progress follows the route road itself (the nearest route sample from 12 behind to 40 ahead), whichever road the walls follow, and the car is off the route only once it is clearly off that road. WRONG WAY still shows when driving backwards or turning onto the other road. Played by the owner: fixed.
- Build 54/55 on iPhone, Toy: "controls are more fun now": snappier, and the steering matches the speed of the car.

**11 December 2026, the owner (build 56, Toy):**
- Doesn't like the bouncing walls. Hitting a wall at a shallow angle even feels as if the car speeds up along it, like the metal ball in a pinball machine. Measured: holding the aim into the wall, the car sprang off, its nose swung along the wall, and the strong Toy acceleration pulled it back up towards top speed while it slid along the wall (at 20°: 437 rising to 446; Refined scrubs from 358 to 307). Build 57 puts the walls back as they were (the same in both handlings). Bouncy walls are off the plan.
- Owner's call: hitting a wall should be a punishment.
- Then: the current wall isn't punishing enough in Toy: you can slide along a wall at high speed (the wall only took a little speed off each touch, and Toy's acceleration put it straight back). Build 58 (Toy only): wall friction (each touch takes speed off along the wall in proportion to how hard it hit), a scrape while touching, and little gas for 0.4 s after a touch. Sliding along a wall at 20° now drops you from 470 to about 330 at once (build 57: kept about 410 to 440). Played by the owner: satisfied with the wall punishment.

**11 December 2026, the owner (build 59, Toy):**
- Couldn't tell anything had changed. The controls are snappier and the game flow is really nice, but not much happens when cars bump each other: bumps should be more fun. (Build 59 had made them softer, which made them even less noticeable; they are also rare, because the computer cars keep to their lanes and never go for you.)
- Ideas offered: (1) a toy hop: a hard bump pops both cars into the air; (2) knock aside: the car that is hit is shoved sideways and slews round; (3) a punch you can feel: screen shake, more sparks, a crunch; (4) rivals who lean on you and try to barge past. Owner chose 1 and 3 together: build 60.

**12 December 2026, the owner (build 60, Toy):**
- The car bumps are fun. Wants the same bump when the car hits a wall: more fun. Build 61: a wall hit pops the car up with sparks, shake and crunch like a car bump, while the speed it costs stays as in build 58 (which the owner was satisfied with). First try made walls harsher (no gas in the air: 224 instead of 393 a second after a 35° hit); the gas cut now runs down in the air and wall hops are lower (at most about 24), which brings it back to about 381. Side effect: computer cars knocked into a wall by a bump lose more time (up to about 2 s a lap on Crossroads with the Point bot). Played on the phone on Crossroads: fun, the owner enjoys the wall bumps.
- Owner chose knock-aside next. Build 62 (Toy): the car that clearly drove into the other (approaching faster by more than 40) takes 55% of the knock and 40% of the usual spin; the car it hit takes 125% and slews round over about half a second by where it was hit (a box pushed on the face it was hit on: about 80° from a rear corner, little through the middle), sliding off loose. Not played yet.
- Found while testing build 62: the **reverse trap**. A Point car facing the wrong way reverses when you aim ahead of it (aiming behind the car brakes, then reverses, steering its tail towards your thumb), so a player who just points where they want to go reverses round the track at 150 instead of turning round. On Crossroads a wall hop at the balloon hairpin can carry the car over the small island onto the far side of the loop, facing backwards. Measured with `tools/many.js` (8 Point-bot races): build 61 about 28 s reversing on Crossroads, build 62 about 100 s (more spins); none on Figure 8 or Paperclip; computer cars unaffected. Not fixed yet: needs the owner's call because it changes Point.

## Still open

1. **Is it fun for other people?** The owner enjoyed it (see playtest notes); nobody else has played yet. This is the most important open question.
2. **Handling:** first playtest asked for more drifting and sliding; build 16 adds power-drift and slides that last, and the owner has enjoyed the flow since (builds 18 to 24). After build 53 the owner wants Skidmarks' toy-car feel instead; build 54 adds a Toy / Refined switch to compare (see Being compared). Check with other players too.
3. **Filling the screen:** Skidmarks fills the screen with track and cars. Tried: fixed zoom (1.6× good but the road still felt narrow; 2× hid the track ahead); bigger circuits (build 23: looked better but slow and boring); the Normal circuit with a 20% wider road, Auto zoom and scenery close to the road (build 24, liked); circuits that fold back on themselves (Paperclip, build 26; Crossroads, build 28); the Skidmarks-style look (build 27) and flared corners (build 29). What's left is choosing the circuit style (see Being compared) and checking it with other players.
4. **Opponents:** difficulty and how much catch-up is fair. Bumps were far too soft in the first playtest; build 16 makes them much stronger. Check how they feel now. Not a focus for the prototype (owner, 10 Dec 2026): tune difficulty for the MVP. For reference, in build 24 the owner's best race (1:04 to 1:06) beats the fastest computer car, Bolt (about 1:09.5), by 3 to 5 seconds.
5. **Car variety:** one car that handles the same for everyone, or several cars with different grip, speed and weight?
6. **Pickups or not:** turbo boosts, oil slicks and the like, or pure racing?
7. **Sound:** the current sound effects are made in code as placeholders.
8. **Tech for the MVP:** stay with one file and plain canvas, or split into modules with a simple build?

## How to close the open questions

- Let 3 to 5 people play on their own phones and on a laptop, explaining nothing. Watch where they crash, what they ask about, and whether they ask for another race.
- Write down lap times and where people leave the track.
- Change one thing at a time and keep the decisions above up to date.

## MVP scope (proposal, not yet agreed)

- 3 tracks, each with at least one signature feature (banking, a bridge, jumps, a flat crossing).
- 4 cars with clearly different handling.
- A championship of races, with points and standings.
- Best laps and results saved on the device.
- Touch and keyboard controls, plus game controller support if it is cheap to add.
- Proper sound effects and one music loop.

Not in the MVP: online play, a track editor, accounts, unlocks or shops.
