// The 2027 Chaos Forecast Open — entry generator.
// Writes one line forecasting how chaotic the 2027 economic crisis
// gets: a concrete scene, a number, and a line a real person would
// say out loud when it happens, to entry.txt inside the output
// directory make.fun provides.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The forecast and its limits live in one config object, so the
// sentence, its character cap and the output name are easy to audit
// together.
const chaosForecast = {
  // March 2027, a grocery shelf: eggs at $14.99 with a one-per-customer
  // limit, and a dad at the empty shelf remembering six bucks.
  sentence:
    "March 2027: eggs hit $14.99, limit one per customer, and a dad at the empty shelf mutters, 'We used to complain about six bucks.'",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 140,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length for any non-ASCII characters.
function countChars(text: string): number {
  return [...text].length;
}

// A valid forecast is non-blank, within the character cap, and exactly
// one line: no newline characters anywhere in the text.
function validate(text: string): boolean {
  if (countChars(text) < chaosForecast.minChars) return false;
  if (countChars(text) > chaosForecast.maxChars) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // A forecast that needs a second line is a weather report, not a prophecy.
  return true;
}

async function buildForecast(): Promise<string> {
  const sentence = chaosForecast.sentence;
  if (!validate(sentence)) {
    throw new Error("Entry failed validation: check length and line count");
  }
  return sentence;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildForecast();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, chaosForecast.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
