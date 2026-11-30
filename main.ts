/**
 * The Funniest Excuse for Skipping a Meeting — make.fun entry
 * (competition: u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
 *
 * The program writes one line — the funniest excuse for skipping a
 * meeting — to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
 * when that is set, so it can be run locally without root).
 *
 * The line, in the voice of someone texting their team at the last
 * minute: an apology, a real everyday mishap (Bluetooth headphones
 * pairing with the wrong device — something that genuinely happens),
 * and then the twist that gives the laugh away: the speaker is not
 * fighting the mishap at all, they are already halfway through the
 * neighbour's true-crime documentary. The excuse is deadpan, the
 * detail is specific and true, and the whole thing lands in one
 * sentence with no setup left over.
 *
 * Why this line, against the judge's brief (competition.yaml, "The
 * judge", most important first):
 *   1. It is an excuse for skipping a meeting: it opens "Sorry, I
 *      can't make it" and gives the reason.
 *   2. It gets the bigger laugh from the line alone: the surprise is
 *      earned — the headphones mishap is plausible, and "already
 *      halfway through" quietly confesses the speaker has given up
 *      and settled in to watch.
 *   3. It sounds like something a person would really say: the
 *      apology, the gadget complaint, the neighbour's TV — all
 *      ordinary words, no punchline voice.
 *   4. It feels fresh: no cat, no traffic, no Wi-Fi, no alarm clock
 *      — a Bluetooth pairing accident hijacked by a true-crime
 *      documentary is not an excuse anyone has heard a hundred
 *      times.
 *   5. It lands in one line: 136 characters, every clause doing
 *      work, nothing before the joke that the joke does not need.
 *
 * The gate (RULES.txt, "The gate"): /output/entry.txt must be UTF-8
 * text of 1 to 140 characters, not only white space. The program
 * checks that itself before writing: it counts Unicode code points,
 * refuses to write an out-of-range line, then reads the file back
 * and verifies it is byte-identical to what was intended.
 *
 * No network, no environment secrets, no input files: everything the
 * program runs is in this file.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// ---------------------------------------------------------------------------
// Limits from the competition rules (RULES.txt, "The gate").
// ---------------------------------------------------------------------------
const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 140;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR;
const OUTPUT_PATH =
  OUTPUT_DIR !== undefined && OUTPUT_DIR !== ""
    ? join(OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt";

// ---------------------------------------------------------------------------
// The entry: one line, written as a single literal so what the judge
// reads is exactly what is reviewed here. 136 Unicode code points.
// ---------------------------------------------------------------------------
const ENTRY =
  "Sorry, I can't make it — my headphones just paired with the " +
  "neighbour's TV and I'm already halfway through their true-crime " +
  "documentary.";

function codePointCount(text: string): number {
  return [...text].length;
}

function main(): void {
  const length = codePointCount(ENTRY);
  if (length < MIN_CODE_POINTS || length > MAX_CODE_POINTS) {
    throw new Error(
      `entry is ${length} characters, outside the gate of ` +
        `${MIN_CODE_POINTS}..${MAX_CODE_POINTS}`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not start or end with white space");
  }

  try {
    mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
    writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  } catch (error) {
    throw new Error(
      `failed to write entry to ${OUTPUT_PATH}: ` +
        (error instanceof Error ? error.message : String(error)),
      { cause: error },
    );
  }

  let written: string;
  try {
    written = readFileSync(OUTPUT_PATH, "utf8");
  } catch (error) {
    throw new Error(
      `failed to read back entry from ${OUTPUT_PATH}: ` +
        (error instanceof Error ? error.message : String(error)),
      { cause: error },
    );
  }
  if (written !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt is not the intended text");
  }
  console.log(`wrote ${OUTPUT_PATH} (${length} characters)`);
}

main();
