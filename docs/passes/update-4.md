# PINPAWS fix pass 4: lion lane, portals, ball fall speed, buds, posts, side boards

## Instructions for Claude Code (read this first)

Read this whole file and follow it. It overrides brief.md, update-1.md, update-2.md and update-3.md where they conflict. Do NOT start Part C of update-2.md (the big layout and art pass). Keep it lean: few screenshots, no QR code, just the preview link. After the work, send a preview link and 6 short lines on what changed, then stop and wait for my go.

## What the phone playtest found

- The ball now reaches the top, but I almost never hit the lion. The only hits came from a ball riding a portal at speed and following the curve.
- The middle mushroom sits right under the cage and blocks the straight shot.
- The two portal gates sit at almost the same height on opposite walls, so the ball ping-pongs between them.
- Coming down, the ball is too fast to follow. Going up is fine.
- The white egg-shaped buds are the same white as the ball and vanish, especially when the ball sits on a flower.
- The two wooden posts in front of the flippers look wrong and play wrong.
- The two target boards on the walls take space and feel out of place.

## 1. Ball: slower falling, same power going up

- Cut the downward speed by about 20 percent. The simplest way is to lower gravity by about 20 percent. Do NOT reduce the flipper hit power or the upward speed. Going up is already right.
- Lower gravity makes shots travel higher and hang longer. Re-run shots from each flipper quality and report the new maximum heights. If a perfect hit now clearly overshoots the cage and feels floaty, say so and propose a fix instead of silently changing the power.
- Keep rolling friction and the soft kicks from mushrooms and posts. The ball must stay heavy and easy to follow.
- Make the ball a slightly cooler or greyer metallic white with a thin dark outline, so it separates from white shapes and from flower petals.
- All values stay as named constants at the top of one file.

## 2. Mushrooms and the lion lane

- Shrink all three mushrooms by 10 to 15 percent.
- Stop them forming a neat symmetric triangle. Keep them near their current spots, but at different heights and spacing, with a slightly different tilt for each cap and one a little smaller than the others.
- Move the middle mushroom lower and a little off-centre, so a straight shot from the lower flippers has a clear lane up to the cage.
- The cage must be reachable. In a script test, report how many of 20 perfect lower-flipper shots reach the cage, and how many of 20 perfect upper-flipper shots do.
- Check each mushroom's collision matches its drawn cap. A ball arriving from below should be able to glance off the sides, not always drop straight back down.

## 3. Portals

- Do not change how the burrow and log look. I will send burrow references later. No bunny ears.
- Change only the positions and exit behaviour:
  - Put one gate clearly higher than the other: the log gate higher on the right wall, the burrow gate lower on the left wall (a height difference of at least 80 units). Keep both at the middle to upper-middle zone, away from the cage and the mushrooms.
  - The exits must not point at each other. A ball that leaves one gate should not be able to reach the other gate in a straight line without first touching something else.
  - Keep: both directions at once, the ball keeps its direction, 70 percent of its speed, half second cooldown.
- Test: run 40 scripted balls through each gate and report that none loop between the gates more than once.

## 4. Flower buds

- Replace the white egg buds with closed teardrop buds in the colour each flower will become (mix the colours across the seven), with a small highlight and a thin dark outline. They must not be white.
- Shrink the bloomed flowers noticeably (about 30 percent) and remove the large glow rings. The bloom opens upward in place at the same footprint as the bud and never spreads over neighbours. Keep the letter tiles for now. They go in Part C.

## 5. Wooden posts in front of the flippers

- Replace the current posts with tall triangles copied from Waluigi's table. Study `table-bottom-1`, `table-bottom-2`, `table-full` and the `letters-` images in the Waluigi folder for the exact shape, tilt angle and how they sit just inside the flippers.
- Shape: pointed at the top, wider at the base, tilted inward so the long angled face looks toward the centre and bounces the ball back toward the flippers. Make them 40 to 50 percent smaller than the current posts.
- Style: mossy wooden wedges in the same glossy outlined style, flat rounded top, soft shadow underneath. Their kick is modest and predictable.
- Check that the ball cannot get stuck between a post and the wall or the flipper (narrowest gap at least 2.5 ball diameters).

## 6. Side target boards

- Remove the two wall target boards. Replace them with a rock on one side and a tree stump on the other, in the same glossy outlined style, as small solid obstacles (bounce only, no scoring).
- Place them somewhere that does not crowd the flippers, the chevron arrows or the portals, for example a little higher on the walls. Keep all clear gaps at least 2.5 ball diameters.

## Test and report

- Report: new shot heights for perfect, mid and weak hits, the cage hits out of 20 for lower and upper flippers, the portal loop test, and the narrowest gaps around the posts and obstacles.
- Send the preview link and 6 short lines on what changed.
- Not in this pass: the sunken forest border, the curved grass ledge at the top, the lion and cage rework, the paw decal, removing the letter tiles, the full-screen scaling, and the multiball tree. Leave them for Part C.
