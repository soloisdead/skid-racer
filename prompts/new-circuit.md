# Prompt: a new fun circuit

A one-shot prompt for a new thread. Paste it as is, or change the lap time, the feature limit or name a feature you want in it.

```
Continue Skid Racer in soloisdead/skid-racer (main only). Read README.md (including "How to work on this") and DECISIONS.md first. Test with three-quarter/tools/ (run prepare.js first).

Task: design and build ONE new circuit in three-quarter/index.html, added next to Figure 8, Paperclip and Crossroads (don't change those three). Do it in one go: design, build, test, publish.

What makes a circuit fun in this game (from my playtests):
- Drifting and sliding are the core fun. Every corner should invite a slide; give long sweeping bends and at least one hairpin.
- The track should fill the screen and fold back on itself so I see other cars often. Big spread-out circuits feel slow and boring.
- Flared corners (wide on the outside, tight inside) and gently banked turns are liked.
- A place where cars can meet (a crossing) is good.
- Jumps are good when the take-off is smooth and the landing points along my line of travel, so I can keep driving.
- Scenery close to the road (trees, tyre stacks, spectators, signs) makes it look better.

What is NOT fun (don't do it):
- Anything that takes away steering or sliding, like the dirt whoops in build 36.
- Track features that only look different but don't change how you drive.
- Long straights with nothing on them.

Constraints:
- Lap about 20 to 23 s for the leading computer car (like the other circuits).
- Use at most 3 different track features; each one must change how a corner or straight is driven.
- Computer cars must finish every lap with no page errors.
- Reuse existing systems (banks, flare, kicker, plateau) before writing new ones.

Steps:
1. Before writing code, describe the layout in 5 to 8 lines: shape, where each feature sits and why it's fun to drive.
2. Build it as the next build number (bump the header).
3. Check with laps.js (all circuits; the other three lap times must not change), air.js if it has jumps, and shots.js screenshots of every feature. Look at the screenshots and fix anything that looks wrong.
4. Update README and DECISIONS (add the circuit to "Being compared"), commit and push to main.
5. Republish three-quarter/index.html to the private artifact 37697aed-ec4e-4f48-b406-84ef5939052b (Skid Racer 3/4).
6. Finish with a short list of what to look for when I playtest it.
```
