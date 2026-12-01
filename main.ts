// Sell Ice to a Penguin in One Line
// make.fun competition: u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
//
// The pitch: don't sell the penguin cold — sell him a home upgrade.
// The angle is status + family pressure: the ice is not weather, it's a
// walk-in freezer that shuts up the mother-in-law and impresses the neighbours.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PITCH =
  "Buy this block and your igloo becomes the only walk-in freezer on the continent — your mother-in-law finally stops asking about the guest room, and the neighbours start paying for tours.";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, PITCH + "\n", "utf8");
console.log(`Wrote ${PITCH.length} chars to ${OUTPUT_PATH}`);
