// Report candidates for review. A newly accepted spelling can be a real word.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { SpellChecker } from "@ferrolex/node";
import { buildLanguage, readLanguage, wantedLocales } from "./languages.mjs";

const [locale, file, limit = "5000"] = process.argv.slice(2);
const count = Number(limit);
if (!locale || !Number.isSafeInteger(count) || count < 1 || process.argv.length > 5) {
  throw new Error("Usage: pnpm typos <locale> [frequencies.json|-] [count]");
}
wantedLocales([locale]);
const language = readLanguage(locale);
const code = locale.split("_")[0];
if (["lb", "nn"].includes(code) && (!file || file === "-")) {
  throw new Error(`wordfreq has no data for ${locale}. Supply a local frequencies.json file.`);
}
const input = JSON.parse(
  file && file !== "-" ? readFileSync(file, "utf8") : execFileSync(
    "uv",
    [
      "run", "--no-project", "--with", "wordfreq==3.1.1", "python", "-c",
      "import json, sys, wordfreq; print(json.dumps(wordfreq.get_frequency_dict(sys.argv[1])))",
      code,
    ],
    { encoding: "utf8", maxBuffer: 128 * 1024 * 1024 },
  ),
);

const load = (source) => {
  const { aff, dic } = buildLanguage(source);
  return SpellChecker.fromHunspell(aff, dic, { tolerant: language.original.tolerant ?? false });
};
// Keep inherited entries in the baseline so each report isolates local additions.
const original = load({ ...language, words: [], removed: [] });
const extended = load(language);

const region = locale.replace("_", "-");
const lower = (word) => word.toLocaleLowerCase(region);
const capitalize = (word) => word[0].toLocaleUpperCase(region) + word.slice(1);
const frequencies = new Map();
for (const [word, weight] of Object.entries(input)) {
  if (!/^\p{L}+$/u.test(word) || !(weight > 0)) continue;
  const key = lower(locale === "de_CH" ? word.replaceAll("ß", "ss") : word);
  frequencies.set(key, (frequencies.get(key) ?? 0) + weight);
}
const frequent = [...frequencies.keys()]
  .filter((word) => word.length >= 3)
  .sort((a, b) => frequencies.get(b) - frequencies.get(a))
  .slice(0, count);
const letters = new Set("abcdefghijklmnopqrstuvwxyz" + frequent.join(""));
const typos = new Map();
for (const word of frequent) {
  const correct = [word, capitalize(word)].find((form) => extended.check(form));
  if (!correct) continue;
  const add = (typo) => {
    // A "typo" that is frequent itself is a word of its own.
    const isWord = frequencies.get(lower(typo)) > frequencies.get(word) / 50;
    if (typo !== correct && !isWord && !typos.has(typo)) typos.set(typo, correct);
  };
  for (let i = 0; i <= correct.length; i++) {
    const start = correct.slice(0, i);
    const end = correct.slice(i);
    if (end) add(start + end.slice(1));
    if (i > 0 && end.length > 1) add(start + end[1] + end[0] + end.slice(2));
    if (i === 0) continue;
    for (const letter of letters) {
      add(start + letter + end);
      if (end) add(start + letter + end.slice(1));
    }
  }
}

const hidden = [];
for (const [typo, word] of typos) {
  if (extended.check(typo) && !original.check(typo)) hidden.push([typo, word]);
}
console.log(`${locale}: ${typos.size} typos of ${frequent.length} words, ${hidden.length} hidden`);
for (const [typo, word] of hidden) console.log(`${typo}\t${word}`);
