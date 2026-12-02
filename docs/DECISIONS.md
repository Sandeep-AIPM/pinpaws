# PINPAWS decisions log

Decisions made by Sandeep (the designer), with the reason where one was given. "Pass N" is the staged Claude Code prompt that applied it (see `passes/`).

## Why this game

- Goal: casual mobile games for a LinkedIn portfolio, buildable with Claude Code on a token-limited plan, art drawn in code, about a week each.
- Chosen over a stained glass puzzle (second) and an endless car runner (third). Chosen mainly because he loves the idea and wants to play it. Echo Tide and Gravity Gardener are parked.
- Wanted a twist on plain high-score pinball: **rescue a creature** instead of chasing a score. Runs should last about 2 to 5 minutes.
- References: Waluigi's Pinball Arcade (layout and ball feel), Bricky Boy, Daikichi Pinball, an illustrated farm pinball with a sleeping lion.

## Goal and rules

- Name: PINPAWS (8 letters or fewer, because the lit letters spell it).
- Goal is **rescue, not defeat**: hit the cage until it breaks and the lion goes free.
- Every cage hit does small damage (8 of 100 hp). A cage hit counts at most once per 0.5 s, and the same ball cannot score again for 1.5 s. This stops a ball shuttling between the cage and a mushroom from scoring repeatedly.
- Completing the flower word gives one random power-up and does not damage the cage. Only multiball exists so far, and it works: a MULTIBALL! banner shows and two extra balls pop up from the same spot as a normal ball. Bomb ball and others are ideas.
- Three balls per game. A drain only costs a ball when it is the last one in play. Draining resets the flowers.
- Letters became **flowers** (closed bud when unlit, bloom when lit, mixed colours, no letters on them).
- Multiball works, but the extra balls pop up from the normal spot for now. Later they should spill from a landmark at a top corner (a hollow tree), not the middle. The hollow tree is not built yet.

## Controls

- No launcher (saves space): the ball pops up from the gap between the lower flippers.
- Tap left half = left flippers, right half = right flippers. Upper flippers share the same side button as the lower one. Only a pause icon besides that.
- No coins for now (nothing to spend them on).

## Camera and feel

- **Faked tilt camera**: physics stays flat 2D, drawing squeezes the table in perspective. Never scroll; the whole table is always on one screen.
- Ball: medium-speed, metallic, weighty. Skill-based control, a balance of bouncing and planning. Objects bigger and closer than the first build.
- Same flipper power on upper and lower flippers (pass 10 restored this after pass 9 cut it). Tune the lion-hit rate with angle and position, not power.
- Floating score popups on hits (decided, see brief).

## Look

- Colourful but not neon, because creatures need personality. One glossy, chunky, thick-outlined style everywhere; nothing may look like it belongs to another game.
- Animals big, clear, readable, with shaded faces, highlights, shadows. Big shiny eyes with blush cheeks (lion, frog, animals).
- Theme drifted from farm to **forest** (lion, stream, pond, frog, mushrooms). New props must be forest, not farm.
- Art is redrawn in code from references (a glossy chubby cartoon animal sheet, a picket fence, low-poly valley layering). May swap in exact assets later.
- Lion has three expressions: sleeping, worried (cage hit), happy (cage breaks). He twitches every 3rd hit, every 2nd below 66% health, every hit below 33%.

## Rule: solid or flat, never in between

- Anything that looks solid must bounce the ball. Anything decorative must look flat, have no collision, and not overlap solid pieces. Every pass ends by listing every object as solid or flat.
- Gaps between solid pieces should be at least 2.5 ball diameters so the ball can never stick. Tight gaps are listed and measured every pass (see TESTS.md).
- No hidden steering: nothing may secretly aim or redirect the ball. If a gate exit points somewhere bad, move the gate.

## Cage and lion

- Open picket-fence ring with a low front so his face and mane show; tall back slats; **no dome, no padlock**.
- Pass 10: a real gate on the front (frame, vertical bars, small latch). Lion about 20% smaller and set slightly back. Damage shows as cracked and tilting slats.
- Cage collision is **one solid circle** (radius 58) covering fence and lion, so nothing can get behind it. Collision size does not change when the art does.
- "Help" bubble: small square speech box above the lion, a tiny tail pointing down. Shows about 4 s at game start, and again for about 2 s after about 25 s without a hit. No cloud shape.

## Layout (final: `layout/master-layout.png`)

- The old stump and rock in the middle lane were removed (they killed perfect shots). Nothing stands in the middle lane.
- **Forest trail**: one sandy flat trail, 1.5 balls wide, shaped like a C. It starts at the top rim above the lion, curls round the lion's left side with soft uneven bends, sweeps under the cage across the lion lane and exits at the right wall. Both ends are "entrances to the forest" (placeholder trees for now). Chosen over several other layouts drawn in `layout-options*.png`.
- **Three mushrooms** (6 lower right, 7 lower left, 8 top right). Soft gentle bumpers. None sits above a flipper tip or on a shot line; mushroom 7 must not block left tip shots.
- **Twin burrows** (9 left lower, 10 right upper beside the cage): same look from a top-down burrow reference, about 20% smaller than the old gates, flat with only the hole's mouth active, rims tinted brown and mossy green. Linked both ways, direction kept, 70% speed kept, a short lock after exit. Fixed exit angles that never point at the cage, heart bar, other burrow or a wall within 2 balls. No speed-arrow chevrons beside the gates, so nothing boosts a ball into the other gate. The earlier hollow-log gate was replaced by a second burrow.
- **Upper flippers** (11, 12): kept (they were never touched in earlier playtests, so they were moved and angled up toward the lion). Same length, same power as lower flippers. Underside shaped so a ball hitting it from below slides off.
- **Posts** (13, 14), the wooden wedges above the lower flippers: a V with the point at the bottom, tall side at the wall, the long face falling toward the centre. Pass 10 rounded the foot (radius about a third of the post width) and bevelled the toe. Collision matches the drawn outline.
- **Heart bar** (health) under the cage, at least about 1 ball clear of the cage and trail.
- Lane arrows: two real arrows in the lion lane give a gentle 13% boost; none beside gates.
- Paw print decal on the grass (flat, no frame); pops when the power-up triggers.

## River, pool and frog

- The river comes in through the left wall, crosses a short stretch, widens into a pool in the lower left, and leaves through the wall again. It is about 2 balls wide and **pure flat scenery**: no drag, no downstream push. The stream used to nudge the ball; it was removed because gravity always won and it did nothing useful.
- Only the pool matters: the ball rolls through it freely, and it wakes the frog.
- Frog: about 1.2 ball diameters, sits beside (never under) a lily pad. Headbutt in a random direction across a wide upward arc (about 140 degrees), never down toward the drain, never aimed, gentle, 2 s cooldown.
- The waterfall rock stands outside the table (top left) and has no collision.

## Animals

- One type at a time walks the trail, alternating direction. Next type is random and never the same twice in a row. 8 to 12 s between groups. At least 2.5 balls between animals.
- Sheep: slow, a line of 2 or 3. Rabbits: fast and hopping, a line of 3 to 5. Deer: one alone.
- Each animal is one solid rounded body (ears, antlers, legs, tail are decoration). Animals are not hurt by the ball and do not hurt the lion.
- Personalities (pass 10): **rabbit** light, ball leaves at about 40% of arrival speed (min about 80 units/s); **sheep** woolly, about 85% with a soft rounded rebound; **deer** strong, kicks the ball away fast (at least about 350 units/s, capped) with about 10 degrees of random spread.
- Safety: an animal ignores the ball for 2 s if the ball is pinned against it, has touched it for 1 s, or has bounced off it four times in 2 s. Animals never block the trail ends.

## Luck versus skill

- Target: about **15% of lion hits are lucky** (accept 10 to 20%), so skill stays the main way in but games differ.
- Definition: **AIMED** = flipper to cage touching nothing else, including an edge clip. **LUCKY** = the ball touched a mushroom, an animal, the frog or a gate exit first.
- Decision (pass 10 final check): **a bank off the wooden rim counts as AIMED (skill), not lucky.** It is a shot the player picks and it repeats. Counting it as lucky gave 87% lucky, which is nonsense.

## Still open / later

Forest-entrance art for the trail ends, stumps as outside decoration, sunken forest border and ledges, hollow tree for the multiball balls to spill from, flower re-scatter, a water wheel by the pool, a ladybug or butterfly, sound, a wooden ramp or path loop idea, level two onward (table layout changes after every couple of levels, new creature per level). Then: stained glass puzzle, car runner.
