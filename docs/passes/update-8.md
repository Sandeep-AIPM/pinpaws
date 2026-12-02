# PINPAWS pass 8: build the new layout (gates, posts, upper flippers, stream, pond, frog)

## Instructions for Claude Code (read this first)

Read this whole file and follow it. It REPLACES update-7.md where they conflict (update-7's Checkpoint 1 and Checkpoint 3 are superseded; its Checkpoint 2 items are kept and listed again below). It overrides brief.md and update-1 to update-6 too.

Also look at the layout image: `Level Design/layout/layout-plan`. It is a rough top-down guide only. **The written rules in this file always win over the picture.** The picture has two known mistakes (see "Known mistakes in the picture"). Positions in it are approximate.

Also look at the references in `Forest/streams` (stream-topdown, gorge-ledges, waterfall-side, stream-open) and `Forest/streams/pond`, and `farm-pinball-main` for depth.

This pass has FOUR CHECKPOINTS. Do one, send a preview link and 6 short lines, then STOP and wait for my "go". Keep it lean: few screenshots, no QR code, just the preview link.

Do NOT start yet: the curved grass ledge at the top, the sunken forest border, the hollow tree for multiball, re-scattering flowers, sound, the tongue-cannon frog.

## Rules for the whole pass

- **Solid or flat, never in between.** Anything that looks solid must bounce the ball. Anything decorative must clearly look flat and must not overlap any solid piece. At the end, list every object as solid or flat.
- **Gaps.** Every gap between solid pieces, and between a solid piece and a wall, is at least 2.5 ball diameters, so the ball can never get stuck.
- Keep: ball weight and fall speed, flipper power, mushroom sizes and positions, the lion lane, the coloured buds and blooms (no letters), the portal exit push (min exit speed ~60% of flipper hit speed, upward component, 70% speed kept, lock after exit), both gate directions, the direction kept.
- One shared glossy outlined style. Everything new must look like the same game.
- Named constants at the top of one file.

## Known mistakes in the picture (do NOT copy them)

1. The lower posts are drawn leaning the wrong way. Follow the post rules below, not the picture.
2. The upper flippers are drawn too far toward the middle. Follow the upper flipper rule below.

## What the last phone playtest found

- The lower posts in the build lean the opposite way to what I wanted.
- The upper flippers sit too far inside the table. I want them close to the wall, not floating mid-table.
- Gates, wall bars ("sticks"), bushes and the portal-exit steering still need fixing.

## CHECKPOINT 1: posts, upper flippers, gates, clean-up

1. **Lower posts (wooden wedges above the lower flippers).** Keep the current size, but make them a little shorter and a little higher up the table. Flip their lean so they form an inward V: the tops lean toward the centre of the table and the bases sit toward the walls. The long face points toward the centre. Keep the Waluigi look (fat triangle, bevelled top, mossy wood, rounded top). Keep at least 4 ball widths between the two tops. Test: fire 20 shots from the tip of each lower flipper at a normal angle. Report how many pass the posts and go up, and how many drop into the outlane. A ball that hits the inner face must go up and toward the centre, not back down onto the same flipper. If the lean I described does not do that, tell me what you changed and why.
2. **Upper flippers.** Move each one outward so its pivot is about 2.5 ball widths from the side wall, not floating mid-table. Keep them staggered (right one a bit higher). Keep them clear of mushrooms, the gates and the stream. No flipper shot may aim straight into a gate. Remove the old wall channels and the wall bars drawn as sticks behind them: the 2.5-ball gap between the flipper and the wall is enough, and a ball that falls down it must roll back into play and never stick. Test 40 balls down each gap and report none stick.
3. **Gates.** Reposition both gates at different heights, away from the cage, the mushrooms and the walls (gap of at least 2.5 ball diameters from every solid piece): burrow gate lower on the left side, log gate higher on the right side, neither next to the lion. The burrow must not touch the left mushroom. Do not change how they look. Remove ALL hidden steering of exits (code that predicts an exit and turns the ball). Fix any problem by moving the gate instead. Test 40 balls through each gate. Report re-entries within 3 seconds, straight flights to the other gate, and how many exits hit the cage (no more than about 1 in 5).
4. **Bushes.** Remove all bushes, including the flowering bush, and the grass tufts that sit next to them. Keep a few small flat grass tufts only where the ground looks empty.
5. **Props.** Remove the rock at the lower right near the lower-right flipper, and the fallen log. Keep one rock and the stump, but move them so they do not touch the walls or the upper flippers (gap at least 2.5 ball diameters). Both are solid and bounce the ball. A couple of extra small solid rocks are fine if the gaps allow.
6. **Remove the pale stripe** down the left wall.
7. Re-run the shot tests (perfect, mid, weak, cage hits out of 20) and the lane test (20 perfect, 20 off-centre). If the reach breaks, tell me.

Send a preview link and 6 short lines. Stop and wait for my go.

## CHECKPOINT 2: lion, fence, paw decal, arrows (carried over from update-7)

1. **Lion.** Match `farm-pinball-main` and the Animals folder: very big face and mane, small body tucked below, chin on his paws. Layered mane, closed eyes, small ears with pink inners, a floating Z, slow breathing. A bit smaller than now. Three expressions: sleeping, worried when the cage is hit, happy when it breaks.
2. **Twitching.** Every few cage hits (say every third) he twitches: an ear wiggles, one eye opens for a moment, or he shifts, then settles. More often as health drops. Small and quick, never hides the ball.
3. **Fence.** Bigger ring so the whole lion, paws and feet included, sits inside with clear space. The front of the fence is low, below his chin, so his face and mane are fully visible. The back slats stay tall. Remove the padlock. Damage shows by slats cracking and tilting as health drops. The heart health bar stays and must not overlap anything.
4. **No trap.** Fence and lion are one solid collision shape with a solid back wall, so the ball can never get behind. Test scripted shots at the sides and back and report none get behind. One cage hit counts at most once per half second.
5. **Paw decal.** Remove the framed middle panel. Replace it with a flat paw print painted on the grass, no frame. The ball rolls over it freely. It does nothing at rest. When the power-up triggers it pops (quick scale bounce, soft glow). No spinning.
6. **Speed arrows.** Make some painted floor arrows real: a ball rolling over one gets a gentle boost of 10 to 15 percent in the arrow's direction, never above the speed cap. One just beyond each gate exit, and keep the pair in the lion lane. Draw active arrows slightly brighter than decorative ones.
7. Re-run the lane test with the new cage (20 perfect, 20 off-centre) and report how many of 20 perfect shots hit the lion.

Send a preview link and 6 short lines. Stop and wait for my go.

## CHECKPOINT 3: the stream, waterfall and pond

Use `layout-plan` for the general shape, but the rules here win.

1. **Waterfall (outside the table).** At the top-left, OUTSIDE the table frame, draw a small rock face with a waterfall tumbling down it. It is scenery, not part of the play area. The water enters the table through the top of the left wall. No collision; the ball never goes there.
2. **Stream.** One short stream on the LEFT side only, a gentle C curve from the top-left entry down toward the lower left. About two ball widths wide. It must not cross the upper-left flipper, the gate, or the lion lane. Tell me the route.
3. **Look.** Pale turquoise water, small white speckles, dark curved dashes pointing downstream, soft lighter streaks, a soft earth edge where grass meets water, a ripple ring where the stream enters. The speckles and dashes slowly slide downstream, and a few leaves can float along. Same glossy outlined style. Rocks inside the water are flat decoration with ripple rings, never solid.
4. **Ball in the water.** The ball slows a little (water drag) and is nudged gently downstream so it can never stall or stick.
5. **Test.** Drop 40 balls at different points and speeds. All reach the pond and leave within a few seconds, none stall. Confirm no flipper shot line is blocked.

Send a preview link and 6 short lines. Stop and wait for my go.

## CHECKPOINT 4: half-outside pond and the frog

1. **Pond.** The stream ends in a pond that sits half outside the table edge and half inside, near the lower left, clear of the lower-left flipper and the burrow gate. Rim rocks around it (flat decoration), cattails (the tall brown-topped reeds) and 2 or 3 lily pads. The ball rolls through the inner half and rolls back out onto the grass. It is never a portal, it never traps.
2. **Frog.** A small frog hides under one lily pad (only its eyes show). When the ball passes through the pond, the frog pops up and headbutts it: a small push in an upward cone, away from the outlane, with a cooldown of about 2 seconds. It then ducks back under. The push must be gentle and predictable, not a launch, and must never send the ball straight into a gate or the cage.
3. **Test.** Drop 40 balls through the pond at different speeds and angles. Report all leave within 3 seconds, none stick, none loop in the pond, and how many frog pushes happen.

Send a preview link and 6 short lines. Then stop.

## Final check (after Checkpoint 4)

- List every object on the table and say whether it is solid or flat. Fix anything that looks solid but is not, or looks flat but blocks the ball.
- Compare animals, props, stream, pond and background side by side and fix anything that looks like it belongs to a different game.
