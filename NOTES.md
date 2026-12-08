# Milo Animation Formula — build notes

Local judgement notes only. These are MY OWN assessments against the five
judge criteria, in priority order — NOT a server score. There is no server
DEV score until submit; the leaderboard runs blind rounds.

## Candidates (all 1–1000 chars, LOCK repeated verbatim 6x: definition + 5 scenes)

### v1 — 996 chars — dense technical workflow
Lead with a LOCK definition, one SOUND line, a full WORKFLOW line, then
5 scenes (street, alley, found, lit, finale).
- (1) Story: title + full 5-scene arc. Strong.
- (2) Character lock: defined once, repeated verbatim 5x. Strong.
- (3) Sound: one static SOUND line (rain -18dB, hum -24dB, piano Am,
  no dialogue, narrator S1+S5). Good, but no per-scene sound state.
- (4) Workflow: Kling 2.1, seed 4177, reference sheet first frame,
  16:9, 24fps, amber palette, negative prompt incl. "text", QC vs sheet.
  Strongest of the three on this criterion.
- (5) Visual quality: 16:9/24fps/amber + camera move in every scene.
  Strong.

### v2 — 990 chars — scene-lock-first, strict repeat rule + sound-cue table
Lead with a RULE ("start every scene with this LOCK, never paraphrased"),
SOUND line, WORKFLOW line, then 5 scenes each ending with its sound state
(Rain only / Rain, piano / Hum enters / Hum swells).
- (1) Story: same arc. Tie with v1.
- (2) Character lock: the never-paraphrase RULE is more explicit than
  v1's "repeat in every scene". Marginally stronger.
- (3) Sound: clearly stronger — sound is carried AND evolves scene to
  scene, hum introduced at S3 exactly when the lantern is found.
- (4) Workflow: slightly weaker than v1 — "ref sheet first"
  abbreviated, negative prompt drops "text".
- (5) Visual quality: slightly weaker — S1 lost its camera move
  ("tracking" cut for space).
- Verdict vs v1: wins. First differing criterion in priority order is
  (2) (v2 marginally better), then (3) (v2 clearly better); v1's edge
  on (4) is small.

### v3 — 992 chars — FINAL (adopted)
v2 + two fixes on its weakest criteria: full negative prompt restored
("extra limbs, changed markings, text") and S1 camera move ("tracking")
restored. Funded by terser sound cues (Rain. / Rain+piano. / Hum in. /
Hum up.) — the sound-state structure is intact, readability slightly
tighter. Net improvement over v2 on (4) and (5), tiny cost on (3).
No further iteration: remaining gaps are micro-abbreviations
("ref sheet", "neg.") with no measurable gain from fixing.

## Final entry (verbatim, 992 chars / 992 bytes)

MILO: Milo the Orange Cat and the Rain Lantern. RULE: start every scene with this LOCK, never paraphrased: Milo: small orange tabby, cream belly, green eyes, pink nose.
SOUND: rain -18dB always; hum -24dB from S3; piano Am; no dialogue; narrator warm, S1+S5.
WORKFLOW: Kling 2.1, seed 4177, 16:9, 24fps, amber palette, ref sheet first, neg. "extra limbs, changed markings, text", QC vs sheet.
S1 STREET: Milo: small orange tabby, cream belly, green eyes, pink nose. Trots wet cobbles, neon puddles, tracking. Rain.
S2 ALLEY: Milo: small orange tabby, cream belly, green eyes, pink nose. Slips into dark alley, push-in. Rain+piano.
S3 FOUND: Milo: small orange tabby, cream belly, green eyes, pink nose. Finds lantern in crate, close-up. Hum in.
S4 LIT: Milo: small orange tabby, cream belly, green eyes, pink nose. Nudges it; gold flares on stone, orbit. Hum up.
S5 FINALE: Milo: small orange tabby, cream belly, green eyes, pink nose. Sits by lantern, crane-up, narrator: "Some lights wait".

## Design constraints hit during the build
- The 1000-char gate dominates: a full verbatim lock repeated 5x costs
  ~380 chars, so the lock had to be compact (63 chars) and every other
  line terse. First draft with a 160-char lock ran 2000 chars.
- Tie-break favours smaller text, so 992 chars is fine but not padded.
- Leaderboard is blind rounds; no top entries visible to compare against.
