import { mkdirSync, writeFileSync } from "node:fs";

// One Funny Line — one short funny line, a joke that stands on its own,
// 1 to 200 characters.
// Draft 2 (revision): sharper turn — the bank account breaks up with me
// by text instead of a vague long-distance metaphor, and the classic
// "it's not you" line lands on my spending habits. Shorter, one breath,
// and the joke's target is me, not the money.
const LINE =
  "My bank account broke up with me by text — it said it's not me, it's my spending habits.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
