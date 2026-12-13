# ashfall-banner-v2

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/E29A/ashfall-banner-v2/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/E29A/ashfall-banner-v2/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

**Ashfall Banner: 5 Maps, 6 Hero Classes, 7 Enemy Types, 12 Abilities,
6 Terrain Rules, Boss Finale** — a complete turn-based tactics game in the
browser. Six named wardens escort the Last Lantern across a volcanic island
chain while ash-wraiths try to snuff it out.

Bounty: https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600

## How it plays

1. **Campaign road**: 5 authored maps — Cinder Shore, The Broken Causeway,
   Ashwood Shrine, Obsidian Stair, Throne of the Hollow King. Stars and a
   boon choice (+HP / +ATK / +MOVE) between maps.
2. **Grid tactics**: 12x9 board, BFS movement (blue) with terrain costs,
   attack ranges (red), dotted path preview, combat forecast with counter,
   turn-order strip by speed, enemy intent labels.
3. **6 hero classes, 12 abilities**: Banner Knight, Ember Archer, Lantern
   Keeper, Ash Runner, Stone Caller, Tide Medic — shieldwalls, volleys,
   relights, flank cuts, quakes, salves, walls, dashes.
4. **7 enemy types**: Cinder Imp, Ash Hound, Smoke Archer, Obsidian Brute,
   Lava Spitter, Ash Wraith (hunts the lantern), and the Hollow King boss
   with a telegraphed 3x3 slam and imp summons.
5. **6 terrain rules**: ash drifts, basalt high ground, lava seams, bridges,
   shrine stones, cracked erupting ground — plus emberwood cover and gates.
6. Objectives vary: rout, escort the lantern to the gate, defend the shrine
   6 turns, boss finale. Victory, defeat, retry, upgrades all wired.

## Controls

Mouse click to select / move / attack. Keys 1-2 arm abilities, E ends turn,
Tab cycles wardens, arrows + Enter play keyboard-only.

## Run

Open `game/index.html` in a desktop browser, or `node serve.ts` then visit
the printed local address. Fully offline, no network requests, no assets.

Hand-in: `MAKEFUN_OUTPUT_DIR=out node main.ts` writes game/, screenshots/
and dossier.json.
