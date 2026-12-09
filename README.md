# Gravel Rash

A top-down drift racer for the browser. Race three computer opponents over three laps of a desert circuit with tarmac and loose dirt sections, a jump, skid marks and dust.

## Play

Open `index.html` in a browser. There's no build step and nothing to install.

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

On touch screens, on-screen buttons appear under the race view.

## How it works

- **Handling:** the car's velocity is split into forward and sideways parts. Each surface damps the sideways part at its own rate (grip), so tarmac snaps straight and dirt slides. The handbrake drops grip to start a drift.
- **Track:** a closed Catmull-Rom spline, resampled every 14 px. Surface, walls, lap progress and race position all come from the nearest centreline sample.
- **AI:** follows the centreline with a per-car lane offset. It limits its speed from upcoming curvature and braking distance, and slows or speeds up slightly depending on the gap to the player.
