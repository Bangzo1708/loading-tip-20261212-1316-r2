import { writeFileSync } from "node:fs";

// Three candidate loading-screen tips, each built around a different
// small adult chore so the choice is between genuinely different jokes:
//
//   A. Inbox / rent:
//      "Tip: Archive 47 unread emails to feel in control; the 48th is
//       your landlord asking where the rent is."
//      Strong receipt numbers (47 -> 48) and a clean turn, but the
//      landlord punchline is a familiar anxiety beat.
//
//   B. Sink / dishes:
//      "Tip: Wash one mug to unlock the sink; the other 13 dishes were
//       just waiting for a leader."
//      The most visual of the three: one mug, a blocked sink, and a
//      pile of dishes recast as a leaderless group. The fake-helpful
//      game verb "unlock" fits the loading-screen voice exactly, and
//      the 1 -> 13 pairing gives it a receipt-like specificity.
//
//   C. Keys / fridge:
//      "Tip: Drop your keys in the same bowl nightly; future you has
//       already checked the fridge twice."
//      Warm and relatable, but "future you" is a well-worn device and
//      the fridge search is a softer, more predictable turn.
//
// Selection criteria: closest fit to the brief (one sentence, second
// person, fake-helpful tip), most original / least cliched, and most
// memorable at first glance. Candidate B wins on all three: it is the
// only one whose punchline reframes the chore itself instead of adding
// a second problem, and "waiting for a leader" is the line that sticks.

// Sharpened after drafting: "the top mug" gives the reader the exact
// dish on the pile, and "only waiting" lands drier than "just waiting".
const line =
  "Tip: Wash the top mug to unlock the sink; the other 13 dishes were only waiting for a leader.";

const MAX_CHARACTERS = 160;
const MAX_WORDS = 25;

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARACTERS) {
    throw new Error(
      `Entry must be 1-${MAX_CHARACTERS} characters, got ${text.length}.`,
    );
  }

  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length > MAX_WORDS) {
    throw new Error(
      `Entry must be at most ${MAX_WORDS} words, got ${words.length}.`,
    );
  }

  if (!text.startsWith("Tip: ")) {
    throw new Error('Entry must open in loading-screen voice with "Tip: ".');
  }
}

validateEntry(line);

// Write only the file inside /output; never create, remove, or chmod
// the /output directory itself, which belongs to the grader.
writeFileSync("/output/entry.txt", line + "\n");
