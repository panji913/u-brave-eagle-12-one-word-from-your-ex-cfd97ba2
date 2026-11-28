// One Word From Your Ex — the entry is exactly one word.
// Run: node entry.mjs  (prints the word, then its character count)
import { readFileSync } from "node:fs";

const word = readFileSync(new URL("./word.txt", import.meta.url), "utf8").trim();
console.log(word);
console.log(`${word.length} characters`);
