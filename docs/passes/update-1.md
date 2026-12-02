# PINPAWS redesign pass 1

This is a redesign of the table layout and the art. Keep the current ball physics and flipper feel unless a step below says otherwise. Do not start coding until you have finished the STUDY step.

## STUDY FIRST (do this before changing anything)

Re-read brief.md fully. Then open and look at the reference images in these four folders. Look at the actual images, do not guess from file names.

1. **Animals** folder: the character style. A glossy chubby animal sheet (round blob bodies, soft gradients, shine highlight, pink blush cheeks, shadow ellipse), several cartoon lions (sleeping, happy, detailed mane) and a sheep. This is how every animal should look. Draw originals in code that are close to these, do not copy them.
2. **Forest** folder: the environment and props. Grassland and tree references, mushrooms, flowers, a picket fence. `farm-pinball-main` is the MAIN ART STYLE AND DEPTH reference: raised rounded grass islands and ledges with visible earth side walls, layered trees, shadows, a sleeping lion in a wooden fence cage. It is also copied into the Level Design folder, same image.
3. **Level Design** folder: secondary layout inspiration (`layout-reference-1`, `-2`, and so on, from other pinball games). Use them only for ideas about shapes, spacing and flow. Do not copy them.
4. **Waluigi** folder: the LEVEL DESIGN reference. All the images here show ONE single table, Waluigi's Pinball Arcade from Super Mario Party Jamboree, from many angles. Study them together and build a complete picture of the table before touching anything: layout, scale, spacing, flow.
   - Named images matter most: `table-full`, `table-top`, `table-bottom`, `middle-panel`, `multiball`, `powerup-disco`, `powerup-chips`, `tube-closeup`, `letters-unlit`, `letters-partial`, `letters-all-lit`, `letters-blinking`.
   - A name ending in a dash and a number (for example `multiball-1`, `multiball-2`, `table-top-1`) means several shots of the same thing. Look at every one of them.
   - Numbered files like `waluigi-01` are extra angles of the same table. Look at the named ones first, then skim the numbered ones for extra detail.

After studying, write me 8 to 10 short lines describing what you understood: the table layout, the camera, how big things are relative to the table, how the letters light up, how multiball looks, and the art style. Do not write code yet. Wait for my "go".

## THEN BUILD, in this order

### 1. Camera and scale
- Use a faked tilt like Waluigi's: physics stays flat 2D, only the drawing gets a gentle perspective squeeze. Bottom of the table wider and closer, top narrower and farther. The top must stay at least about 70 percent as wide as the bottom.
- The whole table always fits on one screen. No scrolling and no camera movement, ever.
- The current build feels zoomed out. Make the ball, flippers, mushrooms, letter flowers, posts and cage noticeably bigger relative to the table. Use fewer, chunkier props (Waluigi's has about twenty big things).

### 2. Table layout (adapt from the Waluigi table, do not copy it)
- Two short lower flippers. Curved guide rails sweep down and run straight into them. No outer drain lanes, no empty areas outside the flippers, no gap or sky showing under them. The only way to lose a ball is the centre gap. Put a paw or star mark on the floor in that gap.
- Two tall posts just inside the flippers (mossy stumps), replacing the plain slingshot triangles. The ball bounces off their angled faces.
- The seven PINPAWS letters as flowers in a V ring around those posts, staggered, not in a line, and bigger than now. Unlit is a closed bud. When lit it blooms and glows clearly brighter, like the lit and unlit gold circles in `letters-partial`. Mix flower colours so letters are easy to tell apart.
- A flat paw-print panel in the middle of the floor that the ball rolls over freely, like `middle-panel`. It never blocks the ball. When all seven letters are lit it glows and spins, then reveals the power-up.
- Three round mushroom bumpers in a triangle in the upper middle, spaced unevenly, like the three drum bumpers in the Waluigi table.
- A second pair of smaller flippers higher up, at staggered heights on each side, with a wooden target board beside each, like the Waluigi upper flippers.
- A hollow log bridge or tube arching over the top, with a rabbit burrow gate on one top corner and a hollow log gate on the other as linked portals. The ball enters one and exits the other with a leaf puff or sparkle. Remove the blue water-drop pads and the floating grass blocks.
- Make the sand path much fainter and keep it out of the ball's main travel line.
- Add glowing chevron arrows painted on the floor, pointing the way, like the arrows in the Waluigi table.

### 3. Cage and lion
- Make the round fence cage about twice as big, with the lion clearly visible sleeping inside it: big layered mane, closed eyes, small floating Z. Scale the health bar to match. Use the lion images in Animals and `farm-pinball-main` for size and look.
- Keep three expressions: sleeping at the start, worried when the cage is hit, happy when it breaks.

### 4. Border and depth (then check in with a preview link)
- Replace the flat brown frame with a sunken play area. Sloped inner walls, layered rounded grass ledges with visible earth sides, a soft inner shadow, like the islands in `farm-pinball-main` and the valley layering image in Forest. Trees, flowers and ledges sit cleanly behind or on top of the edge and never clip through it.

### 5. Art style (applies to everything)
- One shared style: glossy, chunky, rounded shapes, a thick dark outline, soft top highlights, a flat soft shadow under every object, one palette family. Define the shared colours, outline, shadow and gradient helpers once and reuse them for every element.
- Do not mix in flat, neon or faceted styles. The faceted low-poly valley image is a layering reference only; draw its ledges and trees in the same soft glossy style as everything else.
- At the end of each art pass, compare animals, props and background side by side and fix anything that looks like it belongs to a different game.

### 6. Feel and feedback
- Keep a heavy metallic ball at medium speed with a speed cap, skill-based flipper control (where the ball meets the flipper decides the direction), and a healthy balance of bouncing and planning time. No hidden steering.
- Put gravity, flipper strength, max speed, bounciness and friction as named constants at the top of one file.
- Add floating score popups (+3, +5, +10) that rise from the exact point of each bumper or target hit.
- Multiball is three balls in total. The extra balls spill one after another from a hollow tree at the top corner and roll down a small root ramp, not from the middle of the table.

## Rules for this pass
- Keep it lean: few screenshots, no QR code, just a preview link.
- If something in a reference image is unclear, ask me one short question instead of guessing.
