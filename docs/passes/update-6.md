# PINPAWS pass 6: bigger table, portals, flowers, bushes, health bar, posts

## Instructions for Claude Code (read this first)

Read this whole file and follow it. It overrides brief.md and update-1 to update-5 where they conflict. Do all of it in one go, then send a preview link and 6 short lines on what changed, and STOP and wait for my "go".

Update-5's Checkpoint 2 (the lion and fence pass) is NOT part of this pass. It has moved into a separate update-7.md that I will send after this one. Do not start it, and do not start the lion, fence, speed arrows, curved top ledge, paw decal or sunken border. Keep it lean: few screenshots, no QR code, just the preview link.

## What the phone playtest found

- There is a lot of empty space: at the top, in the corners, and beside the flippers. The table should be bigger.
- The ball comes out of a portal with almost no speed, rises a couple of pixels and drops straight back into the same gate.
- The green burrow gate sits very close to the border, and the brown log gate overlaps the border.
- Every ball leaving the brown log gate hits the lion, because it sits too close to the cage.
- The bushes (one green circle with two dark circles around it) look like holes.
- The letter tiles under the flowers are confusing. The flowers do the job alone.
- The upper-right mushroom overlaps the end of the health bar.
- The posts in front of the flippers are better, but still not close enough to Waluigi's.

## 1. Bigger table, shifted down

- Make the table bigger in both width and height. The current table is about 88 percent of the screen width. Take it to about 94 to 96 percent, and add height, mainly at the TOP, so the corners and the space above the cage are used. Scale the ball, flippers and props with it.
- Shift the whole table down a few pixels so the flippers stay comfortably visible above the bottom of the screen, and the extra room goes to the top.
- Reduce the dead brown apron beside and below the flippers, and let the play area use that space.
- Keep the faked tilt (top at least about 70 percent as wide as the bottom). The whole table always fits on one screen. No scrolling.
- Re-run the shot tests (perfect, mid and weak flipper hits) and report the new heights and the cage hits out of 20. Do not change gravity or flipper power unless the new size breaks the reach. If it does, tell me.

## 2. Portals

- Do not change how the burrow and log look. No bunny ears.
- **Exit push.** A ball leaving a gate must always get a clear push: keep its direction of travel, but guarantee a minimum exit speed (about 60 percent of the normal flipper hit speed) and an upward component, so it travels at least about 120 units away from the gate before gravity can bring it back. Make the gate ignore that ball for about 0.8 seconds so it can clear the gate. Keep: both directions at once, both gates linked, the half second cooldown becomes 0.8. Put the values in named constants.
- **Move both gates inward.** They must not touch or overlap the table border. Keep a clear gap of at least 2.5 ball diameters from the wall and from any other solid piece.
- **Brown log gate.** Move it well away from the lion and the cage. Right now every ball that leaves it hits the cage. Try a few positions (for example lower and more toward the side) and choose the one where a gate exit sends the ball into play and not at the cage. The exit direction must not point at the cage. Keep the gates at different heights, and the exits must not point at each other.
- **Test.** For each gate run 40 scripted balls entering from different directions. Report: (a) none re-enter the same gate within 3 seconds, (b) none leave toward the other gate in a straight line, (c) no more than about 1 in 5 gate exits hits the cage.

## 3. Flowers only

- Remove all the letter tiles and letters under the flowers. Keep only the flowers (closed buds when unlit, small blooms when lit). The name PINPAWS stays as the game title only.
- Keep the goal and power-up: bloom all seven flowers to trigger the multiball. Make sure it still works after the letters are gone.
- The buds stay colourful and stay distinguishable. Keep their current positions for now (I will re-scatter them later).

## 4. Bushes

- Rebuild the low bushes as proper clumps: three to five overlapping rounded leaf shapes in two or three shades of green, a soft lighter highlight on top, and a small soft shadow underneath, in the same glossy outlined style. No dark circles, nothing that looks like a hole.
- They stay flat decoration with no collision.

## 5. Health bar

- Stop the health bar and the upper-right mushroom from overlapping. Move the bar, not the mushroom (the mushroom positions are tuned for the lion lane). Keep it under the cage with a clear gap to everything. Update-7 will move it again with the bigger cage, so just fix the overlap.

## 6. Posts (compare against the reference)

- Study the posts in `table-bottom-1`, `table-bottom-2`, `table-full` and the `letters-` images in the Waluigi folder again, closely. They are fat, nearly equilateral triangles with a thick rounded base, a long slanted face toward the centre, and a small bevelled top. Ours are still thin planks.
- Rebuild ours with a much wider base and the same proportions, with the long face tilted toward the centre, a small rounded top, mossy wooden style in the same glossy outlined look.
- Before you call it done, render a close-up of one post next to the Waluigi post and compare the shape, the proportion and the tilt. Tell me in one line how well they match.
- Keep the clearances: the narrowest gap to the wall, flipper or any other piece is at least 2.5 ball diameters, and the ball must not get stuck.

## Keep as it is

Ball weight and fall speed, flipper power, the mushrooms (size and positions), the rock and stump, the lion lane, the coloured buds and small blooms, the portal looks, and the lion and fence (for now).

## Test and report

- Shot heights for perfect, mid and weak hits, and the cage hits out of 20 for the lower and upper flippers.
- The portal test results from section 2.
- The lane test again (20 perfect shots, 20 slightly off-centre shots).
- Send the preview link and 6 short lines on what changed. Then stop and wait for my go.
