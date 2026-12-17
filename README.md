# Komet Bazaar — Spot the Difference

A three-scene spot-the-difference hunt built for make.fun's
best-spot-the-difference-game bounty.

Two near-identical pictures sit side by side. Click a difference in either
picture to ring it in green on both. Wrong clicks cost 5 seconds, hints ring
one hiding difference, and each scene raises the stakes:

1. **Comet Night Market** — 7 differences, 2:30 on the clock
2. **Clockwork Greenhouse** — 8 differences, 3:00 on the clock
3. **Deep-Sea Observatory** — 10 differences, 3:30 on the clock

Streaks multiply your score, leftover time converts to bonus points, and
every scene is painted procedurally on canvas — no image files, no network,
no build step. Sounds are synthesized with WebAudio.

## Play locally

```sh
node serve.ts
# open http://localhost:8080
```

Keys: `H` hint, `R` restart, `Esc` pause.

## Layout

- `game/` — the static game (`index.html`, `style.css`, `src/*.js`, one job per file)
- `screenshots/` — four renders of the game in a browser, cover first
- `main.ts` — hands `game/` and `screenshots/` in and writes the dossier
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged

MIT licensed; see `LICENSE`.
