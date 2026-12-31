import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { compare, tokens } from "./frequencies.ts";

const [tags, sentences] = process.argv.slice(2);
const digest = file => createHash("sha256").update(readFileSync(file)).digest("hex");
function rows(command, args) {
  return execFileSync(command, args, { encoding: "utf8", maxBuffer: 128 * 1024 * 1024 }).split("\n");
}

const regions = new Map();
for (const row of rows("tar", ["-xOf", tags, "tags.csv"])) {
  const [id, tag] = row.split("\t");
  if (tag === "Portuguese from Portugal") regions.set(id, 0);
  if (tag === "Brazilian Portuguese" || tag === "Portuguese from Brazil") regions.set(id, 1);
}

const totals = [0, 0];
const counts = new Map();
for (const row of rows("bzcat", [sentences])) {
  const [id, language, text] = row.split("\t");
  if (language !== "por" || !regions.has(id)) continue;
  const region = regions.get(id);
  totals[region]++;
  const words = new Set(Array.from(tokens(text.normalize("NFC").toLowerCase()), match => match[0]));
  for (const word of words) {
    if (word.length < 4) continue;
    const pair = counts.get(word) ?? [0, 0];
    pair[region]++;
    counts.set(word, pair);
  }
}

console.log("# Sentence counts from Tatoeba contributors (see frequencies/pt.freq.tsv for credits)");
console.log("# https://creativecommons.org/licenses/by/2.0/fr/");
console.log("# https://downloads.tatoeba.org/exports/tags.tar.bz2", digest(tags));
console.log("# https://downloads.tatoeba.org/exports/per_language/por/por_sentences_detailed.tsv.bz2", digest(sentences));
console.log("# Sentences by region", ...totals);
console.log("token\tpt_PT\tpt_BR");
for (const word of [...counts.keys()].sort(compare)) {
  const pair = counts.get(word);
  if (Math.max(...pair) >= 2) console.log([word, ...pair].join("\t"));
}
