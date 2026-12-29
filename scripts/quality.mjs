// Report recognition separately from ranking. Fixtures target known gaps.
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { SpellChecker } from "@ferrolex/node";
import { buildLanguage, readLanguage, wantedLocales } from "./languages.mjs";

function score(checker, { correct, wrong, typos }) {
  const valid = new Set([...correct, ...typos.map(([, word]) => word)]);
  const invalid = new Set([...wrong, ...typos.map(([typo]) => typo)]);
  const missed = [...valid].filter((word) => !checker.check(word)).length;
  const accepted = [...invalid].filter((word) => checker.check(word)).length;
  let first = 0;
  let any = 0;
  for (const [typo, word] of typos) {
    if (checker.check(typo)) continue;
    const { suggestions } = checker.suggest(typo);
    if (suggestions[0] === word) first++;
    if (suggestions.includes(word)) any++;
  }
  return [missed, valid.size, accepted, invalid.size, first, any, typos.length];
}

// Keep the word lists out of both the repository and the release.
function frequentWords(locale) {
  const code = locale.split("_")[0];
  return JSON.parse(execFileSync("uv", [
    "run", "--no-project", "--with", "wordfreq==3.1.1", "python", "-c",
    `import json, sys
from itertools import islice
from wordfreq import available_languages, iter_wordlist
code = sys.argv[1]
words = iter_wordlist(code) if code in available_languages() else []
print(json.dumps(list(islice((w for w in words if w.isalpha() and len(w) >= 3), 5000))))`,
    code,
  ], { encoding: "utf8" }));
}

const args = process.argv.slice(2);
const sample = args.includes("--frequent");
const locales = wantedLocales(args.filter((arg) => arg !== "--frequent"));
console.log(sample
  ? "locale\tsampled\toriginal\tupdated\tlost"
  : "locale\tversion\tmissed\tvalid\taccepted_errors\tinvalid\tfirst\tany\ttypos");
for (const locale of locales) {
  const language = readLanguage(locale);
  const { original, included, tests } = language;
  const directory = join(import.meta.dirname, "..", "languages", locale, "original");
  const before = SpellChecker.fromHunspell(join(directory, original.aff), join(directory, original.dic), { tolerant: original.tolerant ?? false });
  const { aff, dic } = buildLanguage(language);
  const after = SpellChecker.fromHunspell(aff, dic, { tolerant: language.original.tolerant ?? false });
  if (sample) {
    const words = frequentWords(locale);
    if (!words.length) {
      console.log([locale, 0, "-", "-", "-"].join("\t"));
      continue;
    }
    const region = locale.replace("_", "-");
    const recognized = (checker) => new Set(words.filter((word) =>
      checker.check(word) || checker.check(word[0].toLocaleUpperCase(region) + word.slice(1))));
    const old = recognized(before);
    const current = recognized(after);
    const lost = [...old].filter((word) => !current.has(word));
    console.log([locale, words.length, old.size, current.size, lost.length].join("\t"));
    continue;
  }
  const fixtures = {};
  for (const key of ["correct", "wrong", "typos"]) {
    fixtures[key] = [...tests[key], ...(included?.tests[key] ?? [])];
  }
  console.log([locale, "original", ...score(before, fixtures)].join("\t"));
  console.log([locale, "updated", ...score(after, fixtures)].join("\t"));
}
