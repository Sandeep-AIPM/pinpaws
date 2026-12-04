# PINPAWS

> **Work in progress.** PINPAWS is still being built and tuned. Expect rough edges, placeholder art (for example the trees at the trail ends) and missing features (more levels). The notes in `docs/` describe the current build and will change.

**A casual, portrait-first pinball rescue game. A lion sleeps in a cage at the top of a forest table: hit the cage to set him free. Play in the browser, on a phone or a desktop.**

## Play now

### [▶ Play PINPAWS: sandeep-aipm.github.io/pinpaws](https://sandeep-aipm.github.io/pinpaws/)

It runs in any modern phone or desktop browser. Nothing to install. Best on a phone, held upright: tap the left half of the screen for the left flippers, the right half for the right flippers.

<table align="center">
  <tr>
    <td align="center" valign="top"><img src="screenshots/start.png" alt="PINPAWS start: the sleeping lion in his picket-fence cage, the forest trail, mushrooms, flowers and the two lower flippers" width="220"></td>
    <td align="center" valign="top"><img src="screenshots/play.png" alt="A game in progress: sheep walking the forest trail and the steel ball above the flowers" width="220"></td>
    <td align="center" valign="top"><img src="screenshots/freed.png" alt="The cage is broken: the lion cheers and the panel says LION FREED" width="220"><br><sub><em>Staged shot: taken from a test copy where one hit breaks the cage.</em></sub></td>
  </tr>
</table>

**Play link: https://sandeep-aipm.github.io/pinpaws/**

## Features

- **Faked tilt camera.** The physics is flat 2D. The table is drawn squeezed in perspective, so it looks tilted, nothing scrolls and the whole table is always on screen.
- **Lower and upper flippers.** Two flippers at the bottom, two more halfway up. Tap a screen half and both flippers on that side swing.
- **Mushroom bumpers.** Three red mushrooms with white spots kick the ball away.
- **Twin burrows.** Two burrow gates: the ball goes in one and pops out of the other, in a fixed direction.
- **A forest trail where animals walk.** One kind at a time walks the trail and bounces the ball its own way: rabbits are quick and light and give only a small bump, sheep are slow and woolly and give a big soft bounce, and the deer kicks the ball away hard.
- **A river, a pool and a frog.** The frog headbutts the ball back into play. The waterfall sits outside the table.
- **Two wooden posts** above the lower flippers, and **seven flowers** (P-I-N-P-A-W-S) to bloom. Bloom all seven flowers for multiball: a MULTIBALL! banner shows and two extra balls pop up from the same spot as a normal ball. Later, the extra balls will spill from a hollow tree at the top of the table.
- **The lion's cage.** Every hit damages it, shown on the heart bar. A small 'Help' bubble over the lion gives new players a hint. It shows at the start and comes back if the lion has not been hit for a while. When the cage breaks, the lion is free.
- **Lucky and skilled shots.** About 15% of cage hits should come from lucky bounces, so skill wins games but no two games feel the same.
- **Sound effects.** Flippers, scenery and each animal have distinct cues. The flowers chime as the letters light up, and victory and defeat each have their own jingle.
- **One style.** Chunky outlines and glossy fills, all drawn in code.

## How to play

1. You have three balls. The ball pops up between the two lower flippers. There is no launcher.
2. Tap the left half of the screen for the left flippers, the right half for the right flippers (on a keyboard: the left and right arrow keys, or Z and /; P or Esc pauses). The pause icon is in the top corner.
3. Hit the cage to break it before the balls run out. The lion cheers when he is free.
4. When the last ball drains you lose one of your three balls and the flowers reset.

Use the sound effects button in Pause or press M to mute and unmute. The game remembers your choice.

## Run locally

Open `game/index.html` in a browser, or serve the folder:

```bash
npx serve game
```

It loads one Google font (Baloo 2). Everything else is drawn in code.

## Tech

- Plain HTML, CSS and JavaScript in `game/index.html` with a Web Audio sound bank in `game/sound.js`. No build step and no dependencies.
- A canvas game with a fixed physics step. The tilt is faked by drawing the flat table in 4 pixel strips with perspective.
- **All art is drawn in code.** There are no image files in the game.
- Deployed to GitHub Pages by a GitHub Actions workflow on every push to `main`. It publishes the `game` folder.

### How it was built

PINPAWS was made as a design-and-iterate experiment with [Claude Code](https://claude.com/claude-code): a written brief for each pass, implemented in checkpoints, tested with scripts and a phone-sized screen, and refined. The game design, the prompts and every decision were mine; Claude Code wrote and tested the code. All the prompts are in `docs/passes/`.

## Credits

- The layout and look were inspired by Pinterest and other pinball, forest and animal reference images. **Those reference images are not included in this repository.**
- All art in the game is drawn in code.

## More

| Path | What it is |
|---|---|
| `game/index.html` | The current build (pass 10, final check, version 42). |
| `docs/DECISIONS.md` | Every design decision and why, grouped by topic. Start here. |
| `docs/HISTORY.md` | How the game was built, pass by pass. |
| `docs/TESTS.md` | The scripted test results and the rules the tests check. |
| `docs/passes/` | The prompts given to Claude Code: `brief.md` and `update-1.md` to `update-10.md`. |
| `docs/layout/` | Layout pictures. `master-layout.png` is the final layout; the others are earlier options kept for history. |
| `screenshots/` | The pictures above, taken from the running game. |

**Still to do:** forest-entrance art at the trail ends, stumps outside the table, a sunken forest border, a hollow tree for the multiball balls to spill from, flower re-scatter, and a water wheel.

## License

[MIT](LICENSE)
