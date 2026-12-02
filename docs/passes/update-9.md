# PINPAWS pass 9: animal path, cage, gates, posts, upper flippers, lucky hits, river and frog

## Instructions for Claude Code (read this first)

Read this whole file and follow it. It overrides brief.md and update-1 to update-8 where they conflict. In particular it REPLACES update-8's post direction, upper flipper distance, stream and pond rules.

References (look at all of them):
- `Level Design/layout/path-plan-b`: where the animal path goes (build version B). Guide only.
- `Level Design/layout/layout-plan`: OUTDATED in places (old pond ending, stump, posts leaning the wrong way, upper flippers too far in). Use only for the general feel. Written rules win.
- `Forest/path/path-meadow`: STYLE reference for the path (sandy path, uneven darker edge, soft shadow, a few pebbles and footprints). Style only, do not copy it. Our version is flat, glossy and outlined like the rest of the game.
- `Animals/`: `sheep-side`, `deer-1`, `deer-2`, `bunny-hop`, `bunny-sit`. Style references only. Redraw them in code in OUR style (see "Animals" below). Also keep using the lion and frog references already in `Animals`.
- `Forest/streams` and `Forest/streams/pond` for the water and the waterfall.
- `Waluigi` folder (`table-bottom-1`, `table-bottom-2`, `table-full`) for the posts.

This pass has FOUR CHECKPOINTS. Do one, send a preview link and 6 short lines, then STOP and wait for my "go". Keep it lean: few screenshots, no QR code, just the preview link.

Do NOT start: the curved top ledge, the sunken forest border, the hollow tree for multiball, re-scattering flowers, the water wheel, sound.

## Rules for the whole pass

- **Solid or flat, never in between.** Solid things bounce the ball. Decoration is flat, has no collision, and does not overlap solid pieces. At the end list every object as solid or flat.
- **Gaps.** Every gap between solid pieces, and between a solid piece and a wall, is at least 2.5 ball diameters. This includes the gap between a walking animal and any other solid piece.
- Keep: ball weight and fall speed, flipper power, the coloured buds and blooms, the portal exit push and rules, the paw decal, the lion lane.
- One shared glossy outlined style. Named constants at the top of one file.
- If anything in this file breaks the reach (a perfect shot no longer reaches the cage), tell me.

## What the last phone playtests found

- The cage looks like a glass bubble with teeth. The lion is small inside.
- The gate exits aim at the cage. The gates need new positions.
- The wooden posts lean the wrong way (see Checkpoint 2).
- The upper flippers were never touched in my games. The ball only hit their underside and bounced back.
- The ball reaches the lion only by a perfect straight shot or a clean mushroom bounce. Every game feels the same. The randomness is gone.
- A ball got stuck bouncing between the upper-right mushroom and the cage and counted two hits.
- The wooden stump in the middle kills perfect shots.
- The stream does nothing: gravity always brings the ball back. The pond with the frog is the only part that matters.
- The frog is hard to see (eyes under a lily pad) and always kicks the ball down toward the flippers.
- The pond is clipped by the screen edge and looks odd. The waterfall rock looks flat and sideways, and there is a black line across the water where it bends.

## CHECKPOINT 1: the animal path (build version B from path-plan-b)

1. **Remove the stump and the grey rock.** The stump kills perfect shots. The rock sits in the path's entry gap. Do not add anything in the middle lane.
2. **Path.** A flat sandy path about 2 ball widths wide. It enters from the right wall in the gap between where the rock was and the upper-right mushroom, arcs over the top BEHIND the cage, and leaves through the left wall above the stream entry. Follow `path-plan-b`, but adjust so that every solid piece (cage, mushrooms, gates, walls) stays at least 2.5 ball diameters from the path edge. If the entry gap is too tight, move the entry up the right wall. Do not move the mushrooms for this. It must never cross the lion lane or the lower table.
3. **Path look.** Match the style of `path-meadow` in our glossy outlined style: warm sand colour, a slightly darker uneven edge, a soft shadow where grass meets sand, a few pebbles and small footprints, no heavy texture. Flat decoration, the ball rolls over it freely. The ends disappear under the wall rims.
4. **Animals.** One TYPE at a time, walking the path (either direction, alternate it):
   - Sheep: a slow line of 2 or 3.
   - Bunnies: a fast hopping line of 3 to 5, hopping with a small bounce.
   - Deer: one alone, medium speed.
   Pick the next type at random, never the same type twice in a row. Pause 8 to 12 seconds between groups. Gaps between animals in a line are at least 2.5 ball diameters.
   - Draw them in our style: chunky rounded bodies, short stubby legs, thick dark outline, big shiny eyes with highlights and blush cheeks like the lion and frog, a flat shadow ellipse. Three-quarter view from slightly above. Sheep: round cream puffy fleece, dark face, floppy ears. Deer: orange with cream spots, small antlers, big pink-inner ears. Bunny: round body, long ears clearly visible, fluffy tail.
   - Collision is ONE solid rounded body per animal (ears, antlers, legs and tail are decoration). The ball bounces off with a modest, predictable kick and never gets launched. Never exceed the speed cap.
   - **Safety.** An animal must never spawn or step onto the ball. If the ball sits inside or against an animal for more than about 1 second, or is pinned between an animal and a wall, that animal ignores the ball for 2 seconds so the ball escapes. Animals never cover the lion lane.
   - Animals are not hurt by the ball and do not hurt the lion. A ball bouncing off an animal toward the cage counts as a normal cage hit.
5. **Gates.** The log gate currently sits on the path. Move it (see Checkpoint 2 for rules) so it is at least 2.5 ball diameters from the path edge. If you must do this now to finish the checkpoint, do it.
6. **Test.** 40 balls dropped at random onto the path area while each animal group walks it: none stick, none loop, none pinned. Report how many animal bounces send the ball toward the cage. Report all gaps you measured.

Send a preview link and 6 short lines. Stop and wait for my go.

## CHECKPOINT 2: cage, gates, posts, heart bar, left side

1. **Cage.** Remove the glass dome and the front spikes. Make an open picket ring: tall back slats, a LOW front below the lion's chin so his face and mane are fully visible, clear space around him, no padlock. The lion is bigger: a very big face and mane, small body, chin on paws, as in `farm-pinball-main` and the lion images. Damage shows as slats cracking and tilting. The cage and lion are one solid collision shape with a solid back wall (nothing can get behind). One cage hit counts at most once per 0.5 seconds. Make the cage ring a bit wider than the lion lane so side shots can clip it.
2. **Gates.** Move both gates. Rules:
   - No gate exit may point at the cage or the heart bar.
   - Different heights. Burrow lower on the left, log gate on the right lower than it is now (below the path and above the upper-right flipper).
   - At least 2.5 ball diameters from every solid piece, the walls, the water's edge and the animal path.
   - Exits must not point at each other, and must not drop straight onto an upper flipper's underside.
   - Keep the look, both directions, the exit push, direction kept, 70 percent speed, lock after exit. No hidden steering.
   - Re-run the 40-ball test per gate: report re-entries within 3 seconds, straight flights to the other gate, exits that hit the cage (up to about 1 in 5 is fine).
3. **Posts (the wooden wedges above the lower flippers).** This REPLACES the update-8 direction, which came out backwards. They form a V with the point at the BOTTOM: the TALL side is toward the WALL, and the long slanted face FALLS toward the CENTRE, so a ball landing on it rolls and bounces back toward the flippers and the middle. Same size as now or a little smaller. Match the Waluigi posts: fat triangle, bevelled top, thick rounded base. Before you call it done, render a close-up of one post next to the Waluigi post and the same post in our game, and tell me in one line how well the direction and shape match. Test 20 shots from each lower flipper tip and report how many pass the posts and go up.
4. **Heart bar.** Keep at least 1 ball width of clear space to the mushroom, the cage and any gate arrows.
5. **Left side.** The stream hugs the wall and the burrow and upper-left flipper touch the water. Measure from the water's edge: the burrow and the upper-left flipper must each be at least 2.5 ball diameters from it. The right and left sides should match in how far in the upper flippers sit (see Checkpoint 3).
6. **Upper-right mushroom and cage.** Move the upper-right mushroom so its gap to the cage ring is at least 2.5 ball diameters, so a ball can never bounce between them and score twice. Test with 40 balls aimed into that gap.

Send a preview link and 6 short lines. Stop and wait for my go.

## CHECKPOINT 3: upper flippers and lucky hits

1. **Upper flippers.** They were never touched in my games, so they are a place the ball only hits from below. Make them earn their place:
   - Move each one in to about 3.5 ball diameters from its side wall (measure from the water's edge on the left). Left and right the same distance. Keep them staggered (right a bit higher).
   - Angle them up toward the lion.
   - Put a mushroom or a small solid slope above each one that funnels balls down onto it. Keep the 2.5-ball gaps.
   - Make them a little longer.
   - Shape their underside so a ball hitting it from below slides off to the side and does not bounce straight back down.
   - Gate exits and the frog should sometimes drop balls near them (do not aim, just place the gates well).
2. **Success test.** Run 300 scripted games with random shots from the lower flippers. The ball must touch an upper flipper in at least half of them. If it still does not, say so and propose a replacement. Do not fake it by steering the ball.
3. **Lucky hits.** Count every cage hit in the 300 games as either:
   - an AIMED hit: the ball goes from a flipper to the cage touching nothing else, or
   - a LUCKY hit: the ball touched a mushroom, the frog, an animal, a gate exit, a wall curve or the cage's wider shape first.
   Target: about 15 percent of cage hits are lucky (accept 10 to 20). If the share is lower, widen the cage a little, soften mushroom kick angles, and let the animals and frog add random bounces. If higher, narrow things back. Report the final split. Skill stays the main way to hurt the lion. No hidden steering, no aiming at the cage.
4. Re-run the shot tests and the lane test (20 perfect, 20 off-centre) and report.

Send a preview link and 6 short lines. Stop and wait for my go.

## CHECKPOINT 4: river, frog and waterfall

1. **River.** The water comes in through the left edge, flows across a short stretch of the table, and leaves through the left edge again lower down, like a river passing through. No clipped half-pond. The stretch along the wall is pure flat scenery: the ball rolls over it freely, with NO drag and NO downstream nudge. Make the river about 2 ball widths wide. It must not touch the burrow, the upper-left flipper or the animal path exit (2.5 ball gaps).
2. **Pool.** In the lower left, the river widens into a pool fully visible on the table: rim rocks, 2 or 3 lily pads, cattails at the edge. The pool is the only water that affects the ball: the ball rolls through it freely with no drag, and the frog can headbutt it. Nothing ever sticks.
3. **Frog.** A bigger frog, about 1.2 ball diameters, sitting just BESIDE a lily pad, never under it. His whole face shows: shiny eyes with highlights and blush cheeks, like the frog reference. When the ball enters the pool the frog pops up and headbutts it, then settles. Cooldown about 2 seconds.
4. **Frog kick.** Random direction across a wide upward arc (about 140 degrees centred on straight up, so left, up or right), never down toward the drain, gentle and predictable in strength, never above the speed cap. Do not aim it at the cage or a gate. Test 40 balls through the pool: report the spread of exit directions, that none stick or loop, and how many frog hits happen.
5. **Waterfall rock (outside the table).** Redraw it in the three-quarter view from the references (`waterfall-side`, `gorge-ledges`): the rock face looks toward the camera with a visible front wall, stepped ledges, a grassy top, moss and a few stones, thick dark outline like the rest of the game, matching the glossy style. The water falls down the face as ONE continuous strip and lands in a soft splash and ripple ring. Remove the black seam across the water where it bends: the water strip has no outline across it. No flat grey block, no pale arrow marks, no cloud overlapping it. It sits outside the table frame and has no collision.
6. Confirm none of the new water art blocks a flipper shot line.

Send a preview link and 6 short lines. Then stop.

## Final check (after Checkpoint 4)

- List every object on the table and say whether it is solid or flat. Fix anything that looks solid but is not, or looks flat but blocks the ball.
- Compare the lion, animals, frog, props, water and background side by side and fix anything that looks like it belongs to a different game.
- Report the final numbers: shot heights, lane test, lucky-hit share, upper flipper touch rate, gate tests.
