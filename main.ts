import { mkdirSync, writeFileSync } from "node:fs";

// The word to delete from the dictionary: a non-word people use to
// sound clever while being wrong — deleting it fixes the language.
const LINE = "irregardless";

// Self-check: the sealed gate wants 1-77 characters, not only white
// space. The entry must be exactly one word — no spaces, no punctuation
// splitting it in two. Fail loudly instead of shipping an invalid entry.
if (
  LINE.length === 0 ||
  LINE.length > 77 ||
  LINE.trim() !== LINE ||
  /\s/.test(LINE)
) {
  throw new Error(`line must be 1-77 chars (got ${LINE.length})`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
