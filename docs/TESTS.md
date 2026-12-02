# Test results and rules

All numbers come from scripted tests run by Claude Code against the build, not from hand play. Pass 10 final check, build version 42.

## How the tests work

- **Shot heights:** 20 scripted shots per flipper at perfect, mid and weak quality; "lowest point reached" (best / average / worst).
- **Lane test:** 20 perfect and 20 off-centre shots up the centre lane at the lion.
- **Tip shots:** 20 shots from each lower flipper tip. Target: 5 to 8 of 20 reach the lion.
- **Upper flippers:** a good shot from each. Target: 5 to 8 of 20 reach the lion. Also "touched" rate over 300 scripted games (target at least 50%).
- **Lucky share:** every cage hit in random-shot runs is AIMED or LUCKY (rim banks count as AIMED). Target about 15%, accept 10 to 20%.
- **Burrows:** 40 balls through each. Report re-entries within 3 s, straight flights to the other burrow, exits that hit the cage first, stuck balls.
- **Animals:** about 115 balls dropped while each group walks. All must drain, none stuck.
- **Frog:** 40 balls through the pool. All enter, all leave, none stick; exit directions spread across the upward arc.
- **Solid or flat:** a ball at rest placed on a grid of 10,804 points; anything that moves or speeds it must be a known solid piece.

## Final numbers (pass 10, version 42)

Shot heights, lowest point reached (best / average / worst):

| Shot | Left flipper | Right flipper |
|---|---|---|
| Perfect | 98 / 175 / 328 | 53 / 178 / 308 |
| Mid | 210 / 259 / 367 | 230 / 275 / 411 |
| Weak | 47 / 386 / 590 | 23 / 322 / 589 |

- Lane test: 19 of 20 perfect, 15 of 20 off-centre (was 20 of 20 perfect before; likely noise, re-check).
- Lower tip shots on the lion: 6 of 20 left, 4 of 20 right (just under 5 to 8; a 100-shot re-run was requested).
- Upper flipper hits on the lion: 6 of 20 left, 8 of 20 right.
- Lucky share (rim bank counted as skill): 14% of single random shots, 19% in full games (about 17% without posts).
- Upper flippers touched: 242 of 300 games (81%), 375 of 926 balls (40%).
- Burrows: 0 re-entries, 0 straight flights to the other gate, 0 exits hitting the cage first, 0 stuck (40 balls each).
- Animals (115 balls): all drained, none stuck, at most 5 bounces on one ball.
- Frog (40 balls): 40 entered, 39 headbutted, all left, none stuck.

## Gaps below 2.5 balls (value in balls; picture value in brackets)

These match or beat the master layout: mushroom 7 to river/pool 1.28 (1.0); cage to trail 1.46 (1.3); mushroom 8 to wall 1.48 (1.4); post 13 to river/pool 1.75 (1.8); mushroom 7 to flipper 11 1.97 (1.8); mushroom 6 to wall 2.03 (1.7); burrow 10 to wall 2.13 (1.7); flipper 11 to river/pool 2.19 (1.6); mushroom 6 to post 14 2.36 (2.3); heart bar to cage 1.05 (1.1) and to trail 1.07 (1.0).

Tighter than the master layout: burrow 9 to river/pool 1.29 (2.5 or more); burrow 9 to flipper 11 1.39 (1.8); burrow 9 to trail 1.40 (1.8); flipper 12 to trail 1.45 (1.9); flipper 11 to trail 1.95 (2.3); cage to burrow 10 2.28 (2.5 or more).

Decision: leave as is and playtest on a phone. Floor is about 1.3 balls (0.9 at the top-left bend of the trail). Widening burrow 9 means moving mushroom 7 or the left upper flipper, which changes the shot numbers.

## Earlier findings that shaped the rules (passes 8 and 9)

- Upper flippers were never touched in early phone playtests.
- The ball only reached the lion by a perfect straight shot or a clean mushroom bounce, so every game felt the same.
- A ball got stuck bouncing between the top-right mushroom and the cage and counted two hits. Fixed by the 0.5 s and 1.5 s cage-hit rules and a bigger gap.
- Pass 9 deviations Claude Code made that were flagged and then corrected in pass 10: upper flipper power cut (1.7 to 1.34), heart bar above the cage, cage radius shrunk to 58, lucky share 28% vs target 15%, right upper flipper 20 of 20, left tip shots 0 of 20 (mushroom 7 was on the line).
