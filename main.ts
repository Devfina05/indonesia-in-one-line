// Indonesia in One Line — make.fun bounty u-rainaaprilia-indonesia-in-one-line-13ce195d
// Writes a single line of travel copy to /output/entry.txt (created if missing).
// The line is 193 characters: inside the 1–280 character gate, a single line,
// no trailing newline — exactly what the harness checks.
// Node 22, no dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "You wake at 4 a.m. on Mount Bromo, sulfur in your throat, volcanic sand crunching under your boots, and watch the sun spill over a sea of clouds — Indonesia, and the next flight leaves tonight.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
