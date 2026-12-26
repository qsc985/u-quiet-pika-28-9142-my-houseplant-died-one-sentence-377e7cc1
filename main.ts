// My Houseplant Died, One Sentence: Its Funniest Excuse
// Writes one sentence (1-200 characters) to /output/entry.txt,
// falling back to ./output/entry.txt when /output is not writable.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "I lasted nine days on dust and spite, then your holiday neighbour watered the fake plant beside me, called me dramatic, and left, so I took the hint.";

if (line.length < 1 || line.length > 200 || /[\r\n]/.test(line)) {
  throw new Error(
    `entry must be one line of 1-200 characters, got ${line.length}`,
  );
}

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line, "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  writeEntry(join(process.cwd(), "output", "entry.txt"));
}

console.log(line);
console.log(`(${line.length} characters)`);
