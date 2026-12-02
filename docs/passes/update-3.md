# PINPAWS fix pass 3: the ball must be able to reach the top

## Instructions for Claude Code (read this first)

Read this whole file and follow it. It is a small pass. Do NOT start Part C of update-2.md yet. Keep it lean: few screenshots, no QR code, just the preview link. After the fixes, send a preview link and 5 short lines on what changed, then stop and wait for my go.

## What the phone playtest found

- Flipper sticking is fixed. The ball is much easier to follow now. Keep that: do not bring back the old speed or floatiness.
- But the ball is now too weak to climb the table. A PERFECT flipper hit barely touches the middle mushroom and drops back. In a 5 minute playtest I never reached the portals, the upper flippers or the lion, so I cannot judge them.
- The last report said the lower flippers reach about y=310. That is exactly the middle mushroom. The lion is much higher.

## Targets (verify with a script, and report the numbers)

Heights below are approximate, from my phone screenshot, in table units where the table is about 360 x 760 and y=0 is the top: cage and lion about y=140, portal gates about y=190 to 220, upper mushrooms about y=235, middle mushroom about y=315, upper flippers about y=310 to 350, lower flippers about y=650. Use your own coordinates and check them against the real scene.

- A PERFECT lower flipper hit (ball struck near the flipper tip, full swing) must carry the ball up to cage height.
- A MID quality hit must reach portal height and the upper mushrooms.
- A WEAK hit (near the flipper base) must still clear the middle mushroom.
- Run at least 20 shots of each quality and report the maximum height reached by each.

## How to get there

1. Keep gravity as it is, because that is what gives the weight.
2. Raise the flipper hit speed by about 25 percent, and raise the speed cap only as much as needed so the cap does not clip the shot. The ball should still be easy to follow with the eyes.
3. If it is still short, reduce the air drag and rolling friction a little before touching gravity.
4. The ball must not become fast and floaty again. Keep rolling friction and the soft kicks from mushrooms and posts.

## Upper flippers

- Move both upper flippers lower. Lower the right one by about 50 units and the left one by about 30, so they stay at staggered heights but are reachable. Keep them clear of target boards and flowers (move any flower that gets in the way, I am re-scattering the flowers later anyway).
- A good hit from an upper flipper should send the ball to the cage in one shot.
- Do not move the mushrooms.

## Small clean-ups

- The left rabbit burrow gate touches the left mushroom. Nudge the burrow up or outward until it clears the mushroom. The right log gate is fine. Keep the gates at the middle to upper-middle height, away from the cage, with their current behaviour (both ways, keep direction, 70 percent speed, half second cooldown).
- Check the middle mushroom's collision matches its drawn cap. A ball arriving from below should be able to glance off the sides and not always drop straight back down.

## Test and report

- Report the max heights from the shot tests above.
- Report one scripted run where a ball enters one portal and leaves the other, and one where a flipper shot hits the cage. Report how many cage hits out of 20 perfect shots.
- Send the preview link.
