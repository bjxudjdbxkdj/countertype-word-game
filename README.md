[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/bjxudjdbxkdj/countertype-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/bjxudjdbxkdj/countertype-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Countertype — The Midnight Press

Split a word into two new words without moving any letters sideways. Your picks read left to right; every letter you leave behind reads right to left. Both readings must fit their clues.

## Run

Open `game/index.html` directly in desktop Chrome, or serve `game/` with any static server. From this directory:

```sh
python3 -m http.server --bind 127.0.0.1 --directory game 8080
```

Open `http://127.0.0.1:8080/index.html`. The included `node serve.ts` is an alternative on Node 22.18 or later. The game needs no installation, build step, account, or internet connection.

## Play

1. Flip a tile up to put it on the **front**. Read those letters left to right, in their original order.
2. The tiles still on the **back** form the second word, read right to left. Every letter goes to one side or the other.
3. Match both clues and check the proof. Wrong checks are free. A hint moves one tile toward a solution; a proof counts as clean if you never use a hint on it.
4. Print seven proofs across six strips. The last proof starts from the previous setting: solve the new clues with exactly one tile changed.

**Example:** In `SPIRIT`, flip the `S`, first `I`, and `R` to spell `SIR`. That leaves `P I T` on the back, which reads `TIP` from right to left. Usually an unpicked letter is just discarded; here it has another job. Even choosing between two copies of the same letter can change the other word.

| Control | Action |
| --- | --- |
| Click a tile or press `1`–`9` / `0` | Flip the corresponding tile. `0` selects tile 10. |
| `Tab`, then `Space` | Flip a focused tile. |
| `Enter` or the primary button | Start, check, or advance. |
| `Backspace` or **Reset** | Restore this proof’s starting setting. |
| **Hint · flip one** | Move one tile toward the correct split. |
| `?` or **How to play** | Open the rules; `Esc` closes them. |

## Kit hand-in

`main.ts` copies `game/` and `screenshots/` to `/output` and writes `dossier.json` with the kit’s unchanged `vendor/makefun-game.ts`. To package into a fresh local directory with Node 22.18 or later:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```
