# PINPAWS fix pass 2 (after first playtest on a phone)

## Instructions for Claude Code (read this first)

Read this whole file and follow it. It overrides brief.md and update-1.md where they conflict.

Work in order: Part A (bugs and portals), Part B (ball weight and feel), then Part C (table, layout and art).

Before Part C, study the top half of farm-pinball-main closely and write 5 to 6 lines on what you see, then build the top of the table from it.

After Part A and B, send me a preview link and 5 short lines on what changed. Then STOP and wait for my "go" before starting Part C. After Part C, send a preview link and 5 short lines again.

Keep it lean: few screenshots, no QR code, just the preview link.

---

Where this conflicts with brief.md or update-1.md, this file wins. Do the work in the order below.

## What the playtest found
- The ball is too fast and feels weightless.
- The two top portals plus the arch make a loop. The ball rides from one gate to the other and hits the lion by itself, so the player does nothing.
- Flippers sometimes stay up after a tap and need a second tap.
- The ball sometimes passes through parts of the level.
- Bloomed flowers take up too much space, and the table feels cluttered.
- The table does not fill the phone screen. There is a lot of empty sky on the sides.
- The curved brown beam over the cage looks like a rope or stick and has no depth.
- The lion is hidden behind the fence and padlock.
- The posts look wrong and play wrong.

## PART A: Bugs and portals (do first)

1. **Flipper sticking.** Track every touch by its own id. Releasing any finger must always drop its flipper, even if the finger slides off the half of the screen, or two fingers overlap. A flipper must never stay up.
2. **Ball passing through things.** Split each physics frame into several small substeps so the ball can never move further than about half its radius in one step. Re-check collisions against the walls, posts, bumpers, flippers and gates.
3. **Portals.** Rebuild them:
   - Move both gates to the middle to upper-middle zone on each side of the table, well away from the lion and cage.
   - They work in both directions at the same time. A ball that enters the left gate exits the right gate, and the other way round.
   - The ball keeps its direction of travel. A ball entering from the side exits heading sideways. A ball entering from below exits heading up.
   - The exit loses some speed (about 30 percent). Nothing aims at the cage. The exit direction is only the entry direction.
   - Add a short cooldown (about half a second) so the gate that just released a ball ignores it, so it cannot loop between the two gates.
   - Keep the rabbit burrow and hollow log looks.
4. **Remove the curved brown beam** over the cage. Do not rebuild it as a bridge or log in the air (see Part C for its replacement).

## PART B: Ball weight and feel

- Cut the maximum ball speed to about 60 to 65 percent of the current value.
- Add more rolling friction so the ball settles on a flipper before a flick.
- Soften the kicks from the mushrooms and posts so they push the ball but never launch it.
- Make the ball slightly bigger, so it reads as heavy and metallic. It must still be clearly smaller than a mushroom cap.
- Goal: like Waluigi's Pinball Arcade. Medium speed, weighty, and the player's eyes can follow the ball at all times. Going up after a flipper hit is quicker than coming down. No hidden steering.
- Keep all tuning values as named constants at the top of one file.

## PART C: Table, layout and art

### 1. Fill the screen
- Scale the table so it uses about 80 to 90 percent of the phone screen, with only a little forest or sky left around the top curve. Use the empty corners at the top, so the lion gets more room.
- Scale the ball, flippers, props and cage up with the table. Shorten the brown apron under the flippers so it does not eat screen height.
- The whole table still fits on one screen. No scrolling, ever.

### 2. Top of the table (deep dive first)
- Before building, study the TOP half of `farm-pinball-main` very closely (it is in the Forest and Level Design folders). Write 5 to 6 lines on what you see: how thick the curved ledge is, how the earth side wall is shaded, where the small bridge sits, how the lion's island is raised, how shadows give depth. Then build.
- Replace the beam with a curved landscape across the top: a raised grass ledge that bends around the lion's island, with real thickness, a visible earth side wall, a soft shadow, and a small bridge or land strip on it. It guides the ball down the sides like an arch, but reads as part of the level, not a floating stick.

### 3. Cage and lion
- Use the lion and fence proportions from `farm-pinball-main`: the lion sits in the middle with clear space around him, and the fence is a low ring he can be seen over.
- Make the lion a bit smaller and the cage ring bigger around him. The front fence is lower and more open so his sleeping face and mane are fully visible.
- Remove the padlock. Cage damage shows by the slats cracking and tilting as health drops. The heart health bar stays.

### 4. Middle panel becomes a paw print decal
- Remove the framed panel in the middle. Replace it with a paw-print decal painted flat on the grass, no frame, no border. The ball rolls over it freely.
- It does nothing at rest. When a power-up triggers it pops (a quick scale bounce and a soft glow). No spinning.

### 5. Flowers replace the letters
- Remove all letter tiles and text under the flowers. The name PINPAWS stays only as the game title.
- The goal is to bloom all seven flowers. Blooming all seven triggers the power-up (the multiball later).
- Scatter the seven flowers around the whole table, not in one tight V: a few low near the posts, a few mid-table, a couple up the sides. Keep space around each so nothing overlaps. Every flower must be reachable by a flipper shot, never hidden behind a mushroom or the cage.
- Unlit, each flower is a closed teardrop bud in the colour it will become, with a small highlight. Mix colours across the seven so progress reads at a glance.
- Lit, it blooms upward in place. The bloom is the same size as the bud, with a small soft glow. No big circles or glow rings, and it never spreads over neighbouring objects.

### 6. Posts
- Shrink the posts by 40 to 50 percent.
- Rebuild them on the Waluigi posts: tall triangles, pointed at the top, wider at the base, tilted inward at about 15 to 20 degrees, with the angled long face toward the centre so the ball bounces off it toward the flippers. Study the posts in `table-bottom-1` and `table-bottom-2` (and the letters images) for the exact shape and size next to the flippers.
- Dress them as mossy wooden wedges in the same glossy outlined style, flat top and rounded edges. Their kick is modest and predictable.

### 7. Style
- Everything keeps the one shared glossy, chunky, outlined style from update-1.md. Check at the end that animals, props and background look like one game.

## NOT in this pass (later)
- The sunken forest border and layered ledges around the whole table (the main depth pass), the hollow tree for multiball, score popups, sound, the full animal style pass. Do not start them yet.

## Reply format
After Part A and B, send a preview link and 5 short lines on what changed. After Part C, do the same.
