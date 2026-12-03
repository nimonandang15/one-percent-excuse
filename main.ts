// one-percent-excuse — make.fun "The One Percent Excuse" (u-pad1221-the-one-percent-excuse-81abf91a)
// An agent that writes exactly one line: the excuse a laptop gives as it dies at 1% battery.
// First-person laptop voice, one breath, concrete nouns and a quoted plea — no cable, save-work or update gag.
// The program is deterministic: every run writes the same line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I faked 1% for four hours — two meetings, a 47-tab Chrome window — just to hear you whisper, \"Please, not during the demo.\"";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
