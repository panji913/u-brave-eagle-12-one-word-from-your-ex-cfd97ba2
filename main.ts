// One Word From Your Ex — the entry is exactly one word, the word
// my ex would use to describe me, and nothing else.
// Run: node main.ts  (prints the word, then its character count)
import { readFileSync } from "node:fs";

const word: string = readFileSync(new URL("./word.txt", import.meta.url), "utf8").trim();
console.log(word);
console.log(`${word.length} characters`);
