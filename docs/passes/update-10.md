# PINPAWS pass 10: new layout (forest C-curve trail), animal personalities, twin burrows, cage gate, Help bubble

## Instructions for Claude Code (read this first)

Read this whole file and follow it. It overrides brief.md and update-1 to update-9 where they conflict.

References (look at all of them):
- `Level Design/layout/master-layout`: the numbered picture of the layout to build. It is a guide: **the written rules in this file win over the picture.** Numbers in this file (for example "mushroom 6") match the numbers in the picture. Positions are in picture pixels; the ball is 34 px there, so 1 ball = 22 game units (about 0.65 units per px).
- `Forest/burrow-topdown`: the look for BOTH gates (twin burrows): a flat top-down ring with a green grassy rim, a brown soil ring and a black opening. Painted flat. Physics only sees the hole's mouth. Style reference only: redraw it in our glossy outlined style.
- `Forest/path/path-meadow`: style reference for the trail (sand, uneven darker edge, soft shadow, pebbles, small footprints). Style only.
- `Animals/` (`sheep-side`, `deer-1`, `deer-2`, `bunny-hop`, `bunny-sit`), the lion images, and `farm-pinball-main`.
- `Waluigi` folder (`table-bottom-1`, `table-bottom-2`, `table-full`) for the posts.
- Older layout pictures in `Level Design/layout` (`layout-plan`, `path-plan-b`, `layout-options`) are OUTDATED. Ignore them.

This pass has THREE CHECKPOINTS plus a final check. Do one checkpoint, send a preview link and 6 short lines, then STOP and wait for my "go". Keep it lean: few screenshots, no QR code, just the preview link.

Do NOT start: the forest-entrance art, the sunken forest border, the stumps outside the table, the hollow tree for multiball, re-scattering flowers, the water wheel, sound.

## Rules for the whole pass

- **Solid or flat, never in between.** Solid things bounce the ball. Decoration is flat and has no collision and does not overlap solid pieces.
- **Gaps.** The goal is at least 2.5 ball diameters between solid pieces and walls. The master-layout shows which gaps cannot reach that on this table (the C-curve around the cage, the top-right mushroom, the burrows near walls). Keep every gap at least as large as the picture shows, never below about 1.3 balls (the path edge to the wall at the top-left bend is the one exception, about 0.9 ball). Measure every gap and report any below 2.5 balls in a short list.
- Keep: ball weight and fall speed, the lower flippers, the river, pool and frog (as built), the coloured flowers, the paw decal, the lane arrows, one cage hit per 0.5 s, and the rule that a ball cannot score on the cage twice within 1.5 s.
- One shared glossy outlined style. Named constants at the top of one file.
- If anything breaks the reach (a perfect lane shot no longer reaches the cage), tell me.

## CHECKPOINT 1: the layout from master-layout

1. **Remove the old arc path** behind the cage.
2. **Forest trail (1).** One sandy trail, about 1.5 ball widths (33 units) wide, shaped like a C. It starts at the top rim above the lion (2), curls down and round the lion's LEFT side with soft, uneven, natural bends (no neat arcs, a slightly wobbly edge, a few pebbles and footprints), then sweeps under the cage across the lion lane and exits at the right wall (3). It follows the route in the picture. Flat decoration: the ball rolls over it freely. Its two ends are "entrances to the forest": for now, make each end disappear under the rim in a gap between two simple tree shapes (placeholder trees are fine, the real forest-entrance art comes later). Animals walk out of one gap and into the other.
3. **Mushrooms (6, 7, 8).** Exactly three, in the picture's positions: 6 lower right, 7 lower left, 8 top right. They stay soft gentle bumpers (a clip gives a small deflection and the ball keeps flowing). None sits directly above a flipper tip, and none sits on a shot line: mushroom 7 must NOT block a shot from the left lower flipper tip. Test 20 shots from each lower flipper tip and report how many reach the lion (target 5 to 8 of 20 each side, see Checkpoint 3).
4. **Twin burrows (9, 10).** Both gates use the SAME look from `burrow-topdown`, about 20 percent smaller than the current gates, flat with only the hole's mouth active. Tint the rims slightly so the two can be told apart (a warm brown rim on one, a mossy green rim on the other). Place them as in the picture: burrow 9 on the left (lower), burrow 10 on the right (upper, beside the cage). Exits: both directions work, the direction is kept, with the exit push rules and 70 percent speed as before, no hidden steering. Each gate has a fixed exit angle so that it never points at the cage, the heart bar, the other gate, or a wall within 2 balls. Remove any speed-arrow chevrons beside the gates, so no real arrow boosts a ball toward the other gate. Test 40 balls through each gate: report re-entries within 3 seconds, straight flights to the other gate, and exits that hit the cage first. Break any gate-to-gate loop: no ball may cycle through both gates more than once.
5. **Upper flippers (11, 12).** Place them as in the picture (lowered to clear the trail's tail). Angle them up toward the lion. Same length as now. Use the SAME flipper power as the lower flippers (restore the upper flipper power cut that was made earlier). Tune the lion-hit rate with angle and position, not with power.
6. **Posts (13, 14).** Keep the V shape (tall side at the wall, long slanted face falling toward the centre). Now round the bottom corner: the sharp right-angle foot of each post gets a generous curve, about a third of the post's width, and the toe on the centre side gets a small bevel. The collision shape matches the drawn shape, so a ball slides off the curve and nothing catches. Same size and lean as now.
7. **Heart bar (5).** Under the cage, with at least 1 ball clear to the cage and to the trail. It does not overlap anything.
8. **Animals.** One TYPE at a time walks the trail, alternating direction, next type random and never the same twice in a row, 8 to 12 s between groups, gaps between animals at least 2.5 balls. Sheep: a slow line of 2 or 3. Rabbits: a fast hopping line of 3 to 5. Deer: one alone. Each animal's body is no wider than the trail. Same style and safety rules as update-9 (one solid rounded body each, ears and legs decoration, an animal ignores a ball for 2 s if it is pinned or has been in contact for 1 s). Animals never block the trail's ends.
   **Personalities (how the ball bounces off them):**
   - **Rabbit:** fast and light. A hit gives only a small bump: the ball leaves at about 40 percent of its arrival speed, with a small minimum (about 80 units/s).
   - **Sheep:** slow and woolly. A hit gives a big soft bounce: the ball leaves at about 85 percent of its arrival speed, with a gentle, rounded rebound.
   - **Deer:** strong and quick. A hit kicks the ball away hard and fast: the ball leaves at a high speed (at least about 350 units/s, up to the speed cap), with a small random angle spread of about 10 degrees. Never above the speed cap.
   Put these numbers in named constants.
9. Re-run the shot tests and the lane test (20 perfect, 20 off-centre).

Send a preview link and 6 short lines. Stop and wait for my go.

## CHECKPOINT 2: cage gate, smaller lion, Help bubble

1. **Gate.** The cage gets a proper gate on its front: a frame, vertical bars and a small latch, so it reads as a gate at a glance. The picket fence stays an open ring around it, with a low front so the lion's face is visible. No dome, no padlock. Damage still shows as cracked and tilting slats.
2. **Lion.** About 20 percent smaller than now, set slightly back inside the ring, so the gate and the grass around him are visible. Keep the happy, worried and sleeping expressions and the twitch. The collision circle and the hit area stay the same, so gameplay does not change.
3. **Help bubble.** A small square speech box above the lion that says "Help", with a tiny tail pointing down at him. No cloud shape. It appears when the game starts and stays about 4 seconds, then fades. It also comes back for about 2 seconds if the lion has not been hit for about 25 seconds, so a new player always gets the hint. It must be readable on a phone, must not overlap the trail, the heart bar, or any solid piece, and must never hide the ball for long.
4. Re-run the lane test and the cage test (scripted shots at the sides and back: none get behind the cage). Report the numbers.

Send a preview link and 6 short lines. Stop and wait for my go.

## CHECKPOINT 3: tuning and the numbers

1. **Right upper flipper.** It was a cannon (20 of 20 to the lion). Tune its angle and position, not its power, so a good shot from each upper flipper hits the lion about 5 to 8 times out of 20, and both flippers are in the same range. Report left and right.
2. **Lower flipper tip shots.** Both lower flippers should hit the lion about 5 to 8 of 20 from a tip shot. The left side was 0 of 20 because mushroom 7 sat on the line (see master-layout for the new position). Report left and right.
3. **Lucky hits.** Count every cage hit in 300 scripted games with random shots as AIMED or LUCKY. A shot counts as AIMED if the ball goes from a flipper to the cage touching nothing else, **including a shot that clips the cage's edge** (it was aimed, just imprecise). LUCKY means the ball touched a mushroom, an animal, the frog, a gate exit or the rim first. Target: about 15 percent lucky (accept 10 to 20). Tune with mushroom kick angles, the animals' personalities and the frog. No hidden steering. Report the final split.
4. **Upper flippers touched.** In 300 scripted games the ball should touch an upper flipper in at least half of them. Report the rate. If it is lower, say so and propose a replacement.
5. **Everything else.** Re-run the gate tests, animal tests (all drain, none stuck), frog tests, shot heights (perfect, mid, weak) and the lane test. Report all numbers.

Send a preview link and 6 short lines. Stop and wait for my go.

## Final check (after Checkpoint 3)

- List every object as solid or flat and fix anything in between.
- List every gap below 2.5 balls with its value, and say which ones match the master-layout.
- Compare the lion, gate, animals, burrows, mushrooms, posts, frog and background side by side, and fix anything that looks like it belongs to a different game.
- Report the final numbers: shot heights, lane test, tip shots, upper flipper hit rates, lucky share, upper flipper touch rate, gate tests, animal tests.
