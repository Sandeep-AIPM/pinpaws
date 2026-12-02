# How PINPAWS was built

Workflow: Sandeep and Claude (chat) design and write a brief and then staged prompt files (`update-N.md`). Sandeep pastes each into Claude Code, which builds it in checkpoints. After every checkpoint Claude Code sends a preview link and 6 short lines; Sandeep playtests on his phone, sends screenshots and notes, and says "go" for the next checkpoint. Art is drawn in code in one shared style. All the prompts are kept in `passes/` (`brief.md` and `update-1.md` to `update-10.md`).

## Passes 1 to 7 (`passes/brief.md`, `passes/update-1.md` to `update-7.md`)

- Concept and rules: rescue-the-lion goal, 3 balls, flower word for power-ups, no launcher, tap-halves controls.
- First blueprint from six layout references: portrait table, arch top, two flippers, three mushrooms, side loops, sheep and stumps. `passes/brief.md` is the build brief.
- Faked tilt camera, bigger closer objects, Waluigi-style V of letters around two posts, upper flipper pair, hollow log and burrow gates, ground decal.
- Letters replaced by flowers. Lion with three expressions. Picket-fence cage.

## Pass 8 (`passes/update-8.md`)

Four checkpoints: posts, upper flippers, gates and clean-up (remove bushes, props, pale stripe); lion, fence, paw decal and floor arrows; stream, waterfall and pond; half-outside pond and frog. Known mistakes in the layout picture were called out. Result: posts leaned the wrong way and the stream did nothing. Superseded by pass 9.

## Pass 9 (`passes/update-9.md`)

Four checkpoints: animal path and animals; cage, gates, posts, heart bar, left side; upper flippers and lucky hits; river, frog and waterfall. Playtest findings that drove it: the cage looked like a glass bubble with teeth, gate exits aimed at the cage, posts leaned the wrong way, upper flippers were never touched, every game felt the same, a ball scored twice between a mushroom and the cage, and the stump killed perfect shots. Claude Code deviated in several places (see TESTS.md), which pass 10 corrected.

## Layout redesign (between passes 9 and 10)

Sandeep asked for several layouts and not to be afraid of changing anything. Claude drew two sets of four options (`layout/layout-options.png`, `layout-options-2.png`) around a forest trail and a curved path. The C-curve trail layout won, and a numbered master layout with measured gaps was drawn (`layout/master-layout.png`). Earlier path pictures (`path-plan-b.png`, `layout-plan.png`) are outdated and kept only for history.

## Pass 10 (`passes/update-10.md`)

Three checkpoints plus a final check:

1. Layout from the master picture: C-curve trail, three mushrooms, twin burrows, upper flippers with restored power, rounded posts, heart bar, animal personalities.
2. Cage gate, smaller lion, Help bubble.
3. Tuning: upper flippers 5 to 8 of 20, tip shots, lucky share, upper flipper touch rate.

Final check was run on build version 42. The one open question it raised (does a rim bank count as skill?) was answered yes. See DECISIONS.md and TESTS.md.

## Next

Forest-entrance art, sunken forest border and ledges, hollow tree for the multiball balls to spill from, flower re-scatter, water wheel, sound; then more levels with a new creature and table layout every couple of levels.
