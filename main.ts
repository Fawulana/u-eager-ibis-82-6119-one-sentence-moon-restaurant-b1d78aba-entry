// One-Sentence Moon Restaurant Review
// Writes a single-sentence restaurant review of the Moon to /output/entry.txt.
// Deterministic, offline, stdlib-only: the review is a fixed string, so every
// run produces byte-identical output.
//
// The sentence turns on one comic idea — a restaurant that bills you for the
// air in a room that has none — and packs the critic's full kit into one
// breath: a verdict ("Two stars"), a complaint (twelve courses of grey dust,
// a waiter three days late), a recommendation (come for the Earthrise), the
// atmosphere (literally none), and the bill (charged by the breath), with the
// punchline landing on the last clause.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Two stars: the Moon's only restaurant serves twelve courses of grey dust " +
  "in a room with literally no atmosphere, the waiter arrived three days " +
  "late, and the bill charges by the breath \u2014 come for the Earthrise, " +
  "and eat before you land.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
