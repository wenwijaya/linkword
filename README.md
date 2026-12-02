# LINKWORD — the word-chain race

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/wenwijaya/linkword/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/wenwijaya/linkword/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

One chain. Ninety seconds. Link word after word — each new word must start with the **last letter** of the word before it: APPLE → ELEPHANT → TIGER → RABBIT …

## The twist

You never pick a word freely — the last letter picks your next word for you. A word you wanted to play is useless unless it starts with the right letter, so every link is a little puzzle: scan your vocabulary for a word starting with *that* letter, before the clock runs out.

## Rules

- **Link the chain.** Your word must start with the chain's last letter, be a real word from the game's wordbook (try common words), and not already be in the chain.
- **Beat the clock.** You start with 90 seconds. Every valid word adds 4 seconds (up to 120). A wrong word costs 3 seconds.
- **Score bold.** Longer words pay more, rare letters (J, Q, X, Z) pay extra, and a streak of good links multiplies your points up to ×2.

## Controls

Type a word and press **Enter** or click **Link it!** — keyboard and mouse, nothing to install, no network.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — the game is plain static files under `game/`, so any static server works. `main.ts` hands the game in to make.fun (copies `game/` and `screenshots/` to the output directory and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `game/index.html` — the page: how-to-play, play, and end screens.
- `game/styles.css` — the look: big readable letters, one hot accent.
- `game/src/words.js` — the wordbook (common words the game accepts) and letter points.
- `game/src/chain.js` — the rules: chain checks, scoring, the timer.
- `game/src/render.js` — draws the chain, clock, score and feedback.
- `game/src/main.js` — the controller: screens, input, the clock, screenshot poses.
- `screenshots/` — 3 screenshots of the game running: how-to-play, a round in progress, the end of a round.

---

<sub>Entered on [make.fun](https://make.fun/?ref=de3tegw5&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
