# Prompt: Skidmarks-style handling

A one-shot prompt for a new thread about making the car drive like Skidmarks. Paste it as is.

```
Continue Skid Racer in soloisdead/skid-racer (main only). Focus: handling – make the car feel like Skidmarks. Read README.md (including "How to work on this") and DECISIONS.md first. Test with three-quarter/tools/ (run prepare.js first). Reference screenshots of Skidmarks are in reference/skidmarks/.

The goal: the car should drive like the original Skidmarks – like a toy or Matchbox car, not a refined driving sim. In my words: "it wasn't so much focused on driving the perfect racing line: it was just very fast on the straights and in corners, and when you hit something, you bump." Right now Skid Racer feels like a refined driving experience: grip that differs by surface, drifts you have to set up, a boost charged by sliding, lines that reward precision.

What "toy handling" should mean:
- Snappy and fast: reaches top speed almost at once, very quick on straights.
- Turns quickly and slides easily; no need to plan a racing line.
- Bouncy: walls, kerb walls and other cars knock you off like a toy, losing little speed. Bumping is part of the fun, not a punishment.
- Forgiving: cutting corners, bouncing off walls and nudging rivals all work.

Constraints:
- Mobile first. I play mostly on iPhone with Point controls (drag to aim, gas automatic) and enjoy them – keep them, and tune toy handling for Point first, then check keyboard on the Mac.
- Don't lose what works: add a Handling switch (Toy / Refined) next to the Track and Scene buttons, so I can compare both on phone and Mac. Refined stays exactly as it is now.
- Computer cars must cope with Toy handling: every lap finished, no page errors, sensible lap times on all three circuits.
- Small builds: one change per build, bump the build number, check with the tools, republish three-quarter/index.html to the private artifact 37697aed-ec4e-4f48-b406-84ef5939052b (Skid Racer 3/4), update README and DECISIONS, commit and push.

First step: before changing code, summarise how the current handling works (speed, grip, drift, boost, wall and car collisions) and propose the Toy settings in a short list, then build the switch.
```
