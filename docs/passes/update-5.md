# PINPAWS pass 5: wider table, posts, lion lane, lion and fence

## Instructions for Claude Code (read this first)

Read this whole file and follow it. It overrides brief.md and update-1 to update-4 where they conflict. This pass has TWO CHECKPOINTS. Do Checkpoint 1, send a preview link and 5 short lines, then STOP and wait for my "go". Then do Checkpoint 2 and send a preview link and 5 short lines.

Do NOT start these yet: the curved grass ledge at the top, the sunken forest border, the paw-print decal, removing the letter tiles, the multiball tree, or the burrow and log looks. Keep it lean: few screenshots, no QR code, just the preview link.

## What the phone playtest found

- The posts in front of the flippers still look wrong and are too thin next to Waluigi's.
- The rock and the stump overlap the wall edge.
- The log gate sits level with the cage, so a ball leaving it points at the lion.
- A perfect shot goes straight to the lion too easily. Keep the lane, but it should need aim.
- The ball once got behind the fence and bounced there two or three times, counting two or three hits.
- The lower-right tree looks hittable but is not. Background things must not look like obstacles.
- The table is about two thirds of the screen width, with a lot of empty sky on the sides, and things feel squished.
- The lion is mostly hidden by the fence and padlock.

## CHECKPOINT 1: table width and quick fixes

1. **Wider table.** Widen the table to about 85 to 90 percent of the phone screen width, with a thin margin of sky or forest left around it. Scale the ball, flippers and all props up with it, and use the new space to give things more room (mushrooms, flowers, gates). Keep the faked tilt: top at least about 70 percent as wide as the bottom. Everything stays on one screen, no scrolling. Re-run the shot tests afterwards (perfect, mid and weak flipper hits, with the cage hits out of 20) and report the new heights. Do not change gravity or flipper power unless the new width breaks the reach. If it does, tell me.
2. **Posts.** Rebuild the two posts in front of the flippers as bolder, taller triangles copied from Waluigi's table. Study `table-bottom-1`, `table-bottom-2`, `table-full` and the `letters-` images in the Waluigi folder for the exact shape, tilt and how they sit just inside the flippers. Pointed top, wide base, a clear inward tilt of about 15 to 20 degrees, with the long angled face toward the centre so it feeds the ball back to the flippers. A little more body than now, but still smaller than the old ones. Mossy wooden wedge in the same glossy outlined style. Make sure the ball cannot get stuck between a post and the wall or flipper (narrowest gap at least 2.5 ball diameters).
3. **Rock and stump.** Move them inward, off the wall edge, so they sit fully on the grass with a clear gap to the wall. Keep all gaps at least 2.5 ball diameters.
4. **Log gate.** Move it lower on the right wall so it is clearly below the cage level, and its exit does not point at the cage. Keep: both ways, the ball keeps its direction, 70 percent speed, half second cooldown. Do not change how the gates look.
5. **Lion lane.** Keep a lane from the lower flippers up to the cage, but narrow it to about 2.5 ball widths, using the middle mushroom and a small bush or rock on the other side of the lane. A centred shot gets through, an off-centre shot clips a mushroom. Test 20 perfect shots and 20 slightly off-centre shots. Aim for roughly 6 in 10 perfect shots reaching the lion and about 2 in 10 of the off-centre ones. Report the numbers.
6. **Tree to background.** Remove the lower-right tree as an obstacle. Replace it with low bushes and grass tufts, drawn flat on the ground so nothing in play looks hittable that is not. Tall trees come back later on the outer ledges. No collision on any decoration.
7. **Hit cooldown.** One cage hit counts at most once per half second, so a trapped ball cannot count several hits in a row.

Then send a preview link and 5 short lines. Stop and wait for my go.

## CHECKPOINT 2: lion and fence

1. **Lion.** Redraw him as in `farm-pinball-main` (and the lion images in the Animals folder): sleeping, with a face and mane much bigger than his body, a small body tucked below and the chin resting on his paws. Layered mane, closed eyes, small pink-inner ears, floating Z, a slow breathing motion. A bit smaller overall than now. Keep three expressions: sleeping, worried when the cage is hit, happy when it breaks.
2. **Fence ring.** Make it bigger than now, with clear space around the lion, and low or open at the front so his sleeping face is fully visible. Use `farm-pinball-main` and the picket fence in the Forest folder for the proportions. Remove the padlock. Damage shows by the slats cracking and tilting as health drops. The heart health bar stays.
3. **No trap.** Make the fence and lion one solid collision shape with a solid back wall behind the cage, so the ball can never slip behind it. Test with scripted shots aimed at the sides and back of the cage and report that none get behind it.
4. **Re-test.** Re-run the lane test (20 perfect, 20 off-centre) with the new cage and report the numbers.
5. Send a preview link and 5 short lines.

## Keep as it is

Ball weight and fall speed, the portal behaviour, the coloured buds, the smaller blooms, the mushroom sizes and angles, and the letter tiles (they go in Part C).
