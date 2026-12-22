import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Loyal past expiration — ask the lone pickle, three open milks, and nugget in a champagne glass he's kept longer than any girlfriend; swipe right, he'll check on you at 2 a.m.";

for (const path of ["/output/entry.txt", "./entry.txt"]) {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, entry + "\n", "utf8");
    break;
  } catch {
    // Fall through to the local path when /output is not writable.
  }
}

console.log(entry);
