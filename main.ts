import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Self-Incriminating Bug Lines: one funny subject line for a bug
// report whose reporter is obviously the one at fault. The line
// opens as a straight complaint about a catastrophic photo loss,
// names a concrete stake (4,000 photos), and lands its turn on
// the last few words: the reporter pressed the very button that
// did it, and never noticed.
const LINE =
  'App deleted all 4,000 of my photos the moment I pressed "Delete all photos"';

function validate(text: string): void {
  const count = [...text].length;
  // The gate accepts 1..200 UTF-8 characters, not only white space.
  if (count < 1 || count > 200) {
    throw new Error(`Line must be 1-200 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Line must not be only white space");
  }
  if (Buffer.from(text, "utf-8").toString("utf-8") !== text) {
    throw new Error("Line failed UTF-8 round-trip validation");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Line must be a single line with no newline characters");
  }
  // The ranking tie-break counts bytes, so hold the byte length
  // inside the same cap as the character count.
  if (Buffer.byteLength(text, "utf-8") > 200) {
    throw new Error("Line exceeds the 200-byte cap");
  }
  // The joke only works if the reporter's own button press stays
  // in the line, quoted, at the end where the turn lands.
  if (!text.endsWith('"Delete all photos"')) {
    throw new Error("Line must end with the quoted button the reporter pressed");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, LINE, { encoding: "utf-8", mode: 0o644 });
chmodSync(entryPath, 0o644);
