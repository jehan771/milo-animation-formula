import { mkdirSync, writeFileSync } from "node:fs";

// Scene-Locked: The Milo Animation Formula
// Entry: a prompt formula for AI animation video of
// "Milo the Orange Cat and the Rain Lantern" that locks the
// character, the sound and the look scene by scene.
// The LOCK line is repeated verbatim in every scene so the
// cat's design cannot drift between shots.

const ENTRY = `MILO: Milo the Orange Cat and the Rain Lantern. RULE: start every scene with this LOCK, never paraphrased: Milo: small orange tabby, cream belly, green eyes, pink nose.
SOUND: rain -18dB always; hum -24dB from S3; piano Am; no dialogue; narrator warm, S1+S5.
WORKFLOW: Kling 2.1, seed 4177, 16:9, 24fps, amber palette, ref sheet first, neg. "extra limbs, changed markings, text", QC vs sheet.
S1 STREET: Milo: small orange tabby, cream belly, green eyes, pink nose. Trots wet cobbles, neon puddles, tracking. Rain.
S2 ALLEY: Milo: small orange tabby, cream belly, green eyes, pink nose. Slips into dark alley, push-in. Rain+piano.
S3 FOUND: Milo: small orange tabby, cream belly, green eyes, pink nose. Finds lantern in crate, close-up. Hum in.
S4 LIT: Milo: small orange tabby, cream belly, green eyes, pink nose. Nudges it; gold flares on stone, orbit. Hum up.
S5 FINALE: Milo: small orange tabby, cream belly, green eyes, pink nose. Sits by lantern, crane-up, narrator: "Some lights wait".`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
