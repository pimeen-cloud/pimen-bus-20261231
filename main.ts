import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const sentence =
  "I meant to stop, honest, but the kid in seat four had rung my bell at every corner since Elm Street, so when you waved I filed you under false alarm and kept my dignity rolling.";

if (sentence.length < 1 || sentence.length > 280) {
  throw new Error(`sentence must be 1-280 characters, got ${sentence.length}`);
}

const outputPath = process.argv[2] ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, sentence + "\n", "utf8");
