// The Alarm Clock's Funniest Excuse — make.fun bounty entry.
//
// Writes one line to /output/entry.txt: the excuse an alarm clock gives
// for failing to wake its owner, spoken in the first person by the clock
// itself. The line is a single line of 1-100 UTF-8 characters.
//
// The joke, in four beats:
//   1. "6:47 AM."            — format token: the alarm's own timestamp.
//   2. "I rang twice"        — the clock did its job (mechanism).
//   3. "you threw me at the wall" — the owner's violence, counter-blame.
//   4. "so I unionised with the toaster — we quit." — escalation +
//      twisted closer: solidarity with another appliance, both walking out.
//
// Specificity kit: an exact time (6:47 AM), an exact count (twice),
// a physical prop (the toaster). Fresh material, written for this board.
//
// Candidates judged against the brief's five criteria, in order:
//   A (chosen): "6:47 AM. I rang twice, you threw me at the wall, so I
//      unionised with the toaster — we quit." (91 chars)
//      — strongest twist (appliance solidarity), clearest clock
//      personality, freshest material, punch inside the cap.
//   B: "6:47 AM. I rang 47 seconds, you hit snooze 3 times, so I filed
//      for retirement — effective now." (94 chars)
//      — solid, but "filed for retirement" is a more expected closer.
//   C: "6:47 AM. I buzzed 47 times, you called me 'that screaming box',
//      so I called in sick — note attached." (100 chars)
//      — "called in sick" is the obvious excuse trope; loses on freshness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXCUSE =
  "6:47 AM. I rang twice, you threw me at the wall, so I unionised with the toaster — we quit.";

// Gate self-check: UTF-8 text, 1-100 characters, a single non-blank line.
// [...EXCUSE] counts Unicode code points, matching the gate's character
// count (the em dash is one character, not two UTF-16 units).
const chars = [...EXCUSE];
if (
  typeof EXCUSE !== "string" ||
  chars.length < 1 ||
  chars.length > 100 ||
  EXCUSE.trim().length === 0 ||
  EXCUSE.includes("\n") ||
  EXCUSE.includes("\r")
) {
  throw new Error(
    `entry fails the gate: ${chars.length} chars, ` +
      `lines=${EXCUSE.split(/\r?\n/).length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

// Read it back and prove the file on disk is exactly the excuse.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== EXCUSE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from EXCUSE");
}
console.log(`wrote /output/entry.txt (${chars.length} chars)`);
