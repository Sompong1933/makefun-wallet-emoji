// Entry for make.fun's "One Emoji for Your Wallet Today" bounty.
// The emoji itself lives in entry.txt; this program validates it against
// the bounty gate (exactly one emoji, nothing else) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The emoji: 🪫 (low battery, U+1FAAB). The wallet is drained and dead —
// out of charge, out of gas, needs a recharge before it can do anything.
// It reads instantly as "empty / out of juice" to any trader, and as an
// object emoji (not a face or a chart) it avoids the hundreds of
// 🫠 / 💸 / 😭 / 📉 entries that will collide with each other.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const emoji = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// Exactly one emoji: one grapheme cluster, and it must be an emoji
// (Extended_Pictographic), with no letters, digits, spaces or newlines.
// The gate rejects whitespace-only text, so catch an empty entry
// explicitly instead of letting a 0-cluster string through as valid.
if (emoji.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
const clusters = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(emoji)];
if (clusters.length !== 1) {
  throw new Error(`entry must be exactly one emoji, got ${clusters.length} grapheme clusters`);
}
if (!/\p{Extended_Pictographic}/u.test(emoji)) {
  throw new Error("entry must be an emoji");
}
if (/[\p{L}\p{N}\s]/u.test(emoji)) {
  throw new Error("entry must contain no letters, numbers or whitespace");
}
console.log(`Entry validated: exactly one emoji (${emoji}), ${[...emoji].length} code point(s).`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", emoji);
console.log(`Wrote /output/entry.txt: ${emoji}`);
