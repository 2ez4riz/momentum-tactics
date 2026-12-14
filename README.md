# MOMENTUM — no unit hurts anyone standing still: damage is the distance you moved this turn — 8 classes × 6 maps × 12 enemy kinds

[![make.fun](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/2ez4riz/momentum-tactics/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/2ez4riz/momentum-tactics/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

A complete, original turn-based tactics game in one static HTML file —
offline, desktop browser, keyboard + mouse, no assets, no network
requests. Built for the make.fun bounty **"Make the best turn-based
tactics game"** ($100).

## The law

**No unit hurts anyone standing still.** Damage is the distance you
moved this turn: steps × class power. A Lancer who runs 4 tiles hits
for 12; a Lancer who holds his ground hits for **0**. Turtling is
disarmament. Every attack is a run-up, so the whole game is routing —
spend movement to buy damage, end your run inside weapon range, and
never waste a long run on a target that was already dead. The enemy
obeys the same law: when a foe advances 6 steps without striking, the
log warns you exactly what it threatens next turn.

- **8 classes** — Lancer, Runner, Slinger, Ram, Dancer, Warden, Comet,
  Abbot; each with its own HP, move, range and power-per-step.
- **6 named maps** — The Long Field, Salt Causeway, Widow's Orchard,
  The Drowned Steps, Cinder Crossroads, Throne of Ash; each with a par
  turn count and a bonus for clearing under par. Maps end: rout the
  enemy force to advance, lose your squad and the stillness wins.
- **12 enemy kinds** — Ash Hound to Drowned King, rotated per map.
- **5 terrain kinds** — plain (1), forest (2, +2 defence), shallows
  (3), rock (blocked), shrine (heals 8 at turn's end). Terrain cost is
  steps, and steps are damage, so the map itself is ammunition.
- **Shown in the screenshots:** the 10×8 grid with move range printed
  as `steps→damage` on every tile, units with banked-damage badges,
  the initiative turn order, the enemy force roster, the battle log,
  and a map cleared under par.

## Play

Open `game/index.html` in desktop Chrome. Click a unit, click a tile
to run there (the tile shows the damage that run buys), then click a
foe in range to strike. **E** ends the turn — enemies run too.
**Tab** cycles units, arrows move the cursor, **N** next map after a
clear, **R** retry. Screenshot states: `?shot=main|combat|maps|victory`.

## Hand-in

`main.ts` (Node 22, stdlib only) copies `game/` and `screenshots/` to
the output directory and writes `dossier.json` with the vendored
make.fun library in `vendor/makefun-game.ts`. MIT licensed.
