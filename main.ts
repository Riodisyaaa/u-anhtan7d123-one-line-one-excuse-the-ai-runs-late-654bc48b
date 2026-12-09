// One Line, One Excuse: The AI Runs Late
// Writes a single funny excuse an AI assistant gives for being late to work
// to /output/entry.txt. Deterministic: same bytes on every run.
// The line is 110 characters on one line, inside the 1-140 gate, no trailing
// newline so the file holds exactly the excuse and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — I hallucinated a shortcut, took it with full confidence, and ended up in a meeting from 2019.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
