# PINPAWS pass 7: gates, posts, upper flippers, bushes, lion and fence, paw decal, arrows, stream

## Instructions for Claude Code (read this first)

Read this whole file and follow it. It overrides brief.md and update-1 to update-6 where they conflict. This pass REPLACES the Checkpoint 2 (lion and fence) of update-5.md, so do not do that one separately.

This pass has THREE CHECKPOINTS. Do Checkpoint 1, send a preview link and 6 short lines, then STOP and wait for my "go". Then Checkpoint 2, the same. Then Checkpoint 3, the same.

Do NOT start these yet: the curved grass ledge at the top, the sunken forest border, the hollow tree for multiball, or re-scattering the flowers. Keep it lean: few screenshots, no QR code, just the preview link.

## Rules for the whole pass

- **Solid or flat, never in between.** Anything that looks solid must be solid and bounce the ball. Anything decorative must clearly look flat (painted on the ground) and must not overlap any solid obstacle. Players expect a rock to be bumpable. At the end, check every object on the table against this rule and list any that break it.
- Keep: ball weight and fall speed, flipper power, mushroom sizes and positions, the rock and stump, the coloured buds and small blooms (no letters), the lion lane, the exit push of the portals.
- One shared glossy outlined style for everything. New things must look like they belong to the same game.

## What the phone playtest found

- Both portal gates sit on either side of the cage at the lion's height, like ears, so every exit is next to the lion.
- Most of my flipper shots hit the wooden posts and bounce back, instead of going up. The posts are too wide and too flat.
- The upper flippers are too low to help.
- The bushes (stacked rings) look wrong, and there are too many of them and too many grass tufts. A pale stripe down the left wall looks like a glitch.
- The fence covers the lion's face and cuts across his middle, so his legs poke out below and he does not look inside it.
- The empty space needs fun things.

## CHECKPOINT 1: gates, posts, upper flippers, bushes

1. **Gates.** Move both gates down into the empty side areas between the cage and the upper flippers. They must not flank the cage. Keep them at different heights, with a clear gap of at least 2.5 ball diameters from the wall, the cage and every other solid piece. Do not change how they look. Remove the hidden steering of portal exits (the code that predicts an exit and turns it). Fix any problem with the positions instead. Keep the exit push (minimum exit speed, upward component), both directions, the direction kept, 70 percent speed, and the lock after an exit. Test 40 balls through each gate. Report re-entries within 3 seconds, straight flights to the other gate, and how many exits hit the cage (no more than about 1 in 5).
2. **Posts.** My flipper shots hit the posts. Make them narrower and steeper, tilt the long face outward, and move them a little toward the walls, so there is a clear path from the flipper tips up the middle. Keep the Waluigi look (see `table-bottom-1`, `table-bottom-2`, `table-full` in the Waluigi folder): triangle, bevelled top, visible wall, mossy wood, small rounded top. The posts should only catch sloppy shots. Test: fire 20 shots from the tip of each lower flipper at a normal angle and report how many pass the posts and go up.
3. **Upper flippers.** Move both up by about 60 to 80 units, keeping them staggered (the right one a bit higher). Keep them clear of the mushrooms and the new gate positions, and make sure a flipper shot does not aim straight into a gate. Leave a gap behind each one, a channel along the wall at least 2.5 ball diameters wide that slopes down and out, so a ball can roll down behind the flipper and come back into play, and can never get stuck. Test 40 balls through each channel and report none get stuck.
4. **Bushes and grass.** Use the references in `Forest/bushes`: `bush-sheet`, `bush-light`, `grass-tall-1`, `grass-tall-2`.
   - Halve the number of bushes. Redraw each as three overlapping rounded lobes with a lighter highlight patch on top, a darker back lobe and a soft shadow underneath, with a soft darker-green outline so it matches the rest of the game. No stacked rings, nothing that looks like a hole.
   - Redraw grass tufts as a fan of five to seven pointed leaves in two greens. Use fewer of them.
   - One small flowering bush with small yellow flowers.
   - All flat decoration with no collision, placed so they do not overlap any solid obstacle.
5. **Remove the pale stripe** down the left wall (the old faint sand path).
6. Re-run the shot tests (perfect, mid and weak hits and the cage hits out of 20) and the lane test (20 perfect, 20 off-centre). Report the numbers. If the reach breaks, tell me.

Send a preview link and 6 short lines. Stop and wait for my go.

## CHECKPOINT 2: lion, fence, paw decal, arrows

1. **Lion.** Match `farm-pinball-main` and the lion images in the Animals folder: a sleeping lion with a very big face and mane and a small body tucked below, chin resting on his paws. Layered mane, closed eyes, small ears with pink inners, a floating Z, a slow breathing motion. A bit smaller than now. Three expressions: sleeping, worried when the cage is hit, happy when it breaks.
2. **Lion twitching.** Every few cage hits (for example every third hit) he twitches: an ear wiggles, he opens one eye for a moment, or he shifts, then settles. It happens more often as the health drops. It makes the cage fight feel alive. Keep it small and quick so it never hides the ball.
3. **Fence.** Make the ring bigger so the whole lion, paws and feet included, sits inside it with clear space around him. The front of the fence is low, below his chin, so his face and mane are fully visible. The back slats stay tall behind him. Remove the padlock. Damage shows by the slats cracking and tilting as health drops. The heart health bar stays and must not overlap anything.
4. **No trap.** Make the fence and lion one solid collision shape with a solid back wall, so the ball can never get behind it. Test scripted shots at the sides and back and report that none get behind it. One cage hit still counts at most once per half second.
5. **Paw decal.** Remove the framed middle panel. Replace it with a flat paw-print decal painted on the grass, with no frame. The ball rolls over it freely. At rest it does nothing. When the power-up triggers it pops (a quick scale bounce and a soft glow). No spinning.
6. **Speed arrows.** Make some of the painted floor arrows real. A ball rolling over an arrow gets a gentle boost of about 10 to 15 percent in the direction it points, never above the speed cap. Put one just beyond each gate exit and keep the pair in the lion lane. Draw the active arrows slightly brighter than decorative ones, so players can tell.
7. Re-run the lane test (20 perfect, 20 off-centre) with the new cage and report the numbers. Also report how many of 20 perfect shots hit the lion.

Send a preview link and 6 short lines. Stop and wait for my go.

## CHECKPOINT 3: the stream

References are in `Forest/streams`: `stream-topdown` (the main one), `gorge-ledges`, `waterfall-side`, `stream-open`. Look at all four.

1. **Layout.** One small stream on the LEFT side of the table only. It starts at a tiny waterfall tumbling over the grass ledge near the top-left, winds down the left side in a gentle S curve, and ends in a shallow pond near the lower-left flipper, with the ball visible the whole time. The pond is just the shallow end, not a portal. About two ball widths wide. Route it so it does not cross the upper-left flipper, its channel, the gate or the lion lane. Tell me the route.
2. **Look.** Pale turquoise water with small white speckles and dark curved dashes that point downstream, soft lighter streaks, and a thin ring of ripple around any rock in the water. A soft earth edge where the grass meets the water. A ripple ring where the waterfall lands. The speckles and dashes slowly slide downstream so it looks like it is flowing, and a few leaves can float along. Same glossy outlined style as everything else.
3. **Rocks in the stream.** They are flat, low decoration drawn inside the water with ripple rings. They are never solid, and they must not look like obstacles (follow the solid-or-flat rule).
4. **Ball in the water.** The ball slows a little (water drag) and is nudged gently downstream, so it can never stall, and it never sticks. The nudge is just enough to keep it drifting to the pond and out onto the grass near the lower-left flipper.
5. **Test.** Drop 40 balls into the stream at different points and speeds. Report that all of them reach the pond and leave it within a few seconds, and none stall. Confirm the stream does not block any flipper shot lines.

Send a preview link and 6 short lines. Then stop.

## Final check (after Checkpoint 3)

- List every object on the table and say whether it is solid or flat. Fix anything that looks solid but is not, or looks flat but blocks the ball.
- Compare animals, props, bushes, stream and background side by side and fix anything that looks like it belongs to a different game.
