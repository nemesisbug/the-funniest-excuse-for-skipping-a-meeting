import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Excuse for Skipping a Meeting
// (u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
//
// One razor-sharp line, at most 200 characters, that gets you out of a
// pointless work meeting. The excuse is fixed and deterministic: the same
// line is written on every run, so the entry is stable under the grader's
// two runs.

const EXCUSE =
  "Sorry, I can't make it — I'm stuck in a meeting about why I'm in too many meetings, and it's running over.";

// The gate allows 1–200 characters; refuse to write anything out of range
// rather than submit an invalid entry.
if ([...EXCUSE].length < 1 || [...EXCUSE].length > 200) {
  throw new Error(`excuse is ${[...EXCUSE].length} characters, outside the 1–200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
