// The Office One-Liner Open — entry program.
// Writes one original office joke to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "He came by with a 'quick question' at 4:55, and by 5:40 I knew his whole project, his vendor's childhood, and that quick is a feeling, not a time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
