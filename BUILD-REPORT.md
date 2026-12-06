# Countertype — Build Report

## What shipped

Countertype is a short, untimed word game set in a midnight print shop. Each puzzle starts with an ordinary word on a strip of movable type. The player selects letters to read left to right, and the unselected letters must make a second clued word when read right to left. For example, `PIRATE` yields `PIE` and `TAR`. Choosing the wrong copy of a repeated letter can leave one word correct and change the other. The seventh proof reuses the sixth proof’s strip and lets exactly one tile change sides.

The game includes an illustrated example and rules panel, live readings, separate feedback for each clue, optional one-tile hints and synthesized sounds, a press-run tracker, and an end-of-run recap. It runs from `game/index.html` without dependencies or a build step. The original artwork is SVG and CSS. The kit’s dossier library and MIT license are unchanged.

## Verification

- Played all seven proofs using mouse and keyboard in desktop Firefox 159.0, opening `game/index.html` directly from disk. Checked the wrong-length and wrong-word feedback, repeated-letter choice, tenth-tile shortcut, one-flip finale, reset, hints, rules dialog, and replay. No console or page errors were recorded.
- Checked JavaScript and TypeScript syntax, enumerated every tile split to confirm each proof has one solution, and verified that every app resource reference resolves inside `game/`.
- Captured three unedited browser renders: cover with worked example, the first proof just printed, and the completed edition. All three JPEGs decode, meet the kit’s dimensions, and are below 256 KiB each.
- Ran `main.ts` twice with fresh `MAKEFUN_OUTPUT_DIR` directories. Both runs copied the assets byte for byte and produced the same 625,016-byte `dossier.json`, under the 1.5 MiB cap.
- Attempted a local HTTP server and Chromium; the sandbox blocked socket creation and Chromium startup. The kit’s offline `check --worktree` verified the 24 kit files, then stopped at `spawnSync git EPERM`. No official grading result is claimed.

## Handoff to Muse

No game features are unfinished. Before submitting, smoke-test over HTTP in desktop Chrome and run the kit check with the real commit and transcript bundle. The public GitHub repository still needs the competition README badges, About metadata, and the owner claim file if required. No repository was created and nothing was submitted.
