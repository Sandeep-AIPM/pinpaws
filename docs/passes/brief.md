# PINPAWS: Build Brief for Claude Code

## What it is

PINPAWS is a casual, mobile-first pinball game, browser first. Each level has one caged animal. The player hits the cage lock with the ball to break it and rescue the animal. Runs last about 2 to 5 minutes. It is a portfolio piece for LinkedIn, so it must look polished in a 30 to 60 second video and feel great to play.

## Hard constraints

- Built with Claude Code on the Pro plan, so keep builds lean: few files, few tests, few screenshots, no QR code, just a preview link.
- No illustrated image assets. All art is drawn in code: shapes, gradients, shadows, highlights, simple animation and particles.
- Portrait, phone-first. Nothing important near the screen edges. Big touch zones.
- Build in small stages. Do not move to the next stage until the current one feels good.

## Controls

- Tap the left half of the screen to flip the left flipper. Tap the right half for the right flipper.
- No launcher. Each ball pops up with a small arc from the gap between the two flippers.
- The only button is a small pause icon in a corner. No other buttons on the play screen.

## Goal and rules

- Three balls per run.
- The cage or creature has a health bar. Every hit on the cage or creature does small damage. When the bar is empty the cage breaks and the animal goes free with a short happy celebration.
- Seven letter lights spell PINPAWS. Hitting targets lights them one by one. Draining a ball resets the lit letters.
- Completing the word gives one random power-up. It does not damage the cage directly.
- First build power-ups: multiball only. Later ideas: bomb ball that blasts after a short time or when it hits the cage, double points. More to be brainstormed.
- No coins and no shop for now.

## First table layout (portrait)

- Two low flippers at the bottom with a gap between them that is a little more forgiving than a real machine, since there is no launcher or side lane. Sizing guide: flipper length about 2.5 ball diameters, resting gap between flipper tips a bit under one ball diameter, then widen slightly for forgiveness on a phone.
- A slingshot triangle above each flipper.
- A curved arch across the top that lets the ball flow around.
- The caged sleeping lion sits top centre inside the arch with a health bar under it.
- Three mushroom-style round bumpers, staggered and not in a neat triangle: one higher on the left, one lower on the right, one off-centre.
- The seven PINPAWS letter lights in a row across the middle.
- Two side loops styled as wooden ramps or paths that return the ball near the flippers.
- One small wandering sheep that drifts across the middle, bounces the ball away and gives a small bonus when hit.
- One or two small tree stumps placed around the table as extra obstacles.

## Art direction (top priority)

Art quality matters as much as gameplay. The benchmark is the illustrated cartoon farm pinball reference Sandeep shared: a sleeping lion with a big shaded face and mane inside a wooden fence cage, a cow, a pig, a sheep, birds, raised grass ledges with visible side walls, layered pine trees, a windmill and a bridge. Aim for that look, drawn entirely in code.

- Colourful, warm and friendly. Not neon, not flat basic circles.
- Animals are big, clear and readable, with depth: soft gradients on faces, a darker shade layer under the mane, highlights on nose and cheeks, a drop shadow under each animal.
- Background has depth: raised grass ledges with side walls, stacked and layered shapes, darker edges, soft shadows, trees at different depths.
- Squash and stretch wobble on animals and bumpers when hit. Small particles on hits, a bigger burst when the cage breaks.
- Letter lights are themed to the level world, for example flower buds or wooden signs on the farm, not neon bulbs.
- Mushroom bumpers, tree stumps, wooden ramps and a wooden fence cage all follow the same warm cartoon style.
- Sandeep will share more close-up references for the lion face, fence and grass ledges. Ask for them before polishing art.

**Character style reference (added):** Sandeep chose a glossy, chubby cartoon animal sheet as the look for all animals. Each animal is a round blob body with a soft gradient, a bright shine highlight near the top, a slightly darker rim at the bottom, pink blush cheeks, simple expressive eyes, and a flat soft shadow ellipse underneath. Build every animal this way in code so they read as 3D with depth. Keep one consistent style across all creatures. The farm pinball image remains the reference for the environment: grass ledges, fence cage, trees and layered background.

**Reference file note:** use the clean version of the glossy animal sheet (gray background, no watermark or text across the top) as the character reference. Sandeep especially likes how the lion and the other animals look: depth from gradients, rich pretty colours, shine highlights. The lion is the hero character. Match the style with original animals drawn in code; do not copy the reference characters exactly.

**Decision:** for now, redraw the animals in code as close as possible to the reference sheet instead of using the sheet's images directly. Sandeep may later cut out the exact free-to-use assets and swap them in as images. He will upload more references for grasslands, trees and stumps; use them for the environment art pass. Final plan is to post a video of the finished game with a playable build.

**Environment references (added):** Sandeep shared three environment images. They are style references only, not assets to copy.

- Glossy cartoon map (river, winding sand path, cliff edges, wooden fences, small stumps, rocks, mushrooms): use for the palette, soft gradients, rounded shapes, fence and stump look.
- Soft low-poly forest path (chunky layered pines, rocks, blue sky, clouds): use for tree shapes, shading and depth of field.
- Faceted low-poly valley (stepped grass ledges with visible earth side walls, round and pine trees at different scales, pond at the bottom, small animals): this is the main reference for LAYERING. Copy its idea of ledges stepping up in tiers, with trees and props at different sizes to create depth.

Blend these into one consistent style that matches the glossy chubby animals. Keep the background softer and less detailed than the animals so the creatures and the ball stay the focus.

## Lion hero character (references added)

Sandeep shared lion and sheep references. Use them as style guides only, drawn in code. Main look: a big round face framed by a full layered mane of tufts, small round ears with pink inners, lighter cream muzzle, pink blush cheeks, large glossy eyes with highlights, soft gradients, and a flat shadow ellipse underneath. The most detailed reference (shaded mane, pink paw pads) is the best match for the glossy animal sheet.

The lion has three expressions:

- Sleeping (start of level): eyes closed, calm smile, curled or sitting pose, small floating Z letters, slow breathing motion.
- Worried (cage under attack): eyes open wide, small hit reactions, squash and stretch wobble each time the cage is hit, more worried as health drops.
- Happy (cage broken): big open-mouth smile, hop or cheer animation, a burst of particles.

The sheep reference (fluffy cloud-like wool, round pink-eared face, blush cheeks, small stubby legs) is the model for the wandering sheep on the table.

## Fence cage reference and style consistency

**Fence cage:** Sandeep shared a cartoon picket fence as the reference: seven chunky pointed wooden slats in warm brown with visible wood grain, two horizontal rails behind them, and small green bushes at the ends. Bend this into a ring around the lion, with slats fanning around the circle and the front slats shorter so the lion stays visible. Each hit makes the slats rattle, cracks show as health drops, and when health reaches zero the slats fall apart.

**One shared style (important):** every element must look like it comes from the same artist. Use one palette family, one outline and shading approach, one level of gradient softness, and one shadow style across the animals, fence, mushrooms, stumps, trees, ledges, letter lights and UI. Rounded, chunky shapes with soft top highlights and a flat soft shadow underneath everything. Define the shared colours, shadow, corner radius and gradient helpers once at the start and reuse them for every drawn element. Do not mix in flat, neon or faceted styles. The faceted low-poly valley is only a layering reference, so render its ledges and trees in the same soft glossy style as everything else. Before finishing each art pass, compare animals, props and background side by side and fix anything that looks like it belongs to a different game.

## Mushroom bumpers, letter flowers and critters (references added)

Sandeep shared mushroom, flower and ladybug references. Style references only, drawn in code, and all must follow the one shared style above.

**Mushroom bumpers:** red spotted cap, cream stem, white spots, small tuft of grass or leaves at the base, optionally a tiny baby mushroom beside it. Squash and bounce when the ball hits, with a small glow or spark on contact. Use the glossy outlined mushroom as the main look; the softer flat one is secondary.

**Letter lights (P-I-N-P-A-W-S):** each letter target is a flower. Unlit, it is a closed bud (white bud reference). When the ball lights it, it blooms into a flower, with a short opening animation and a soft glow. Mix colours across the seven letters, such as the blue five-petal flower with a gold centre, a sunflower and a lily, so each letter is easy to tell apart. Show the letter on or next to each flower so the word reads clearly. Use the glossy outlined style (thick dark-blue outline, soft top highlights, gold glossy centre) as the main look.

**Decorative critters (later, optional):** a small ladybug, and possibly a butterfly, that crawl or flutter around the table for charm. They are purely decorative and do not affect the ball.

**Outline consistency:** the references mix thick outlines and no outlines. Pick one approach for the whole game, the glossy outlined look that matches the animals, and apply it to every element.

## Build stages

1. Physics and feel on an empty table: ball, two flippers, tap-left and tap-right controls, the pop-up ball spawn between the flippers, walls and the top arch. Tune until it feels good before adding anything else.
2. Bumpers and obstacles: three staggered mushroom bumpers, two slingshots, tree stumps.
3. Goal loop: caged lion, health bar, small damage on hits, cage breaks and the animal is freed, three balls per run, win and lose screens.
4. PINPAWS letters: seven lit targets, drain resets them, completing the word triggers a random power-up, multiball first.
5. Art pass: apply the farm-style depth, shading and shadows, plus particles and juice.
6. Extras: side loops, the wandering sheep, sound effects, a second creature and layout after a couple of levels.

## Open items

- Full power-up list, with bomb ball and double points as candidates.
- Second and third creatures and their behaviours, such as a roaming pig or bird.
- Table layout changes every couple of levels.
- Final layout tweaks once Sandeep's extra layout references arrive.
- Sound and music direction.
