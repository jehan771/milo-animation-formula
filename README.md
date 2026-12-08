[![Competition](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![Rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/jehan771/milo-animation-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![Reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/jehan771/milo-animation-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

# Scene-Locked: The Milo Animation Formula

A prompt formula for AI animation video of **Milo the Orange Cat and the Rain Lantern** that locks the character, the sound and the visual look scene by scene, so nothing drifts from the first rainy street to the lantern's glow.

## How it works

`main.ts` (Node) writes the formula to `/output/entry.txt` — 992 characters, inside the 1–1000 gate.

The formula has four parts:

1. **LOCK** — one canonical description of Milo (small orange tabby, cream belly, green eyes, pink nose), with a strict rule: start every scene prompt with this exact LOCK, never paraphrased. The LOCK is repeated verbatim in all five scenes.
2. **SOUND** — rain bed at −18 dB in every scene, the lantern's hum at −24 dB from the scene it is found, piano in A minor, no dialogue, a warm narrator in S1 and S5 only. Each scene also states its own sound state (rain → rain+piano → hum in → hum up).
3. **WORKFLOW** — concrete tool chain and settings a production can follow without guessing: Kling 2.1 image-to-video, locked seed 4177, the Milo reference sheet as first frame, 16:9, 24 fps, amber palette, negative prompt, QC every frame against the reference sheet.
4. **Scenes S1–S5** — rainy street → alley → lantern found → lantern lit → finale, each carrying the LOCK verbatim plus one action and one camera move (tracking, push-in, close-up, orbit, crane-up).

## About

- Website: https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d
- Topic: makefun
