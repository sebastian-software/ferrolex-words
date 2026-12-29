// Report recognition separately from ranking. Fixtures target known gaps.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { SpellChecker } from "@ferrolex/node";
import { buildLanguage, copyRankingFiles, readLanguage, wantedLocales } from "./languages.mjs";

function score(checker, { correct, wrong, typos }) {
  const valid = new Set([...correct, ...typos.map(([, word]) => word)]);
  const invalid = new Set([...wrong, ...typos.map(([typo]) => typo)]);
  const missed = [...valid].filter((word) => !checker.check(word)).length;
  const accepted = [...invalid].filter((word) => checker.check(word)).length;
  let first = 0;
  let any = 0;
  let timeouts = 0;
  for (const [typo, word] of typos) {
    if (checker.check(typo)) continue;
    const { suggestions, completeness } = checker.suggest(typo);
    if (completeness === "timeLimitReached") timeouts++;
    if (suggestions[0] === word) first++;
    if (suggestions.includes(word)) any++;
  }
  return [missed, valid.size, accepted, invalid.size, first, any, typos.length, timeouts];
}

// Keep the word lists out of both the repository and the release.
function frequentWords(locale) {
  const code = locale.split("_")[0];
  return JSON.parse(execFileSync("uv", [
    "run", "--no-project", "--with", "wordfreq==3.1.1", "python",
    join(import.meta.dirname, "sample.py"),
    code,
  ], { encoding: "utf8" }));
}

const args = process.argv.slice(2);
const sample = args.includes("--frequent");
const bundled = args.includes("--bundled");
if (sample && bundled) throw new Error("Run --frequent and --bundled separately.");
const locales = wantedLocales(args.filter((arg) => arg !== "--frequent" && arg !== "--bundled"));
console.log(sample
  ? "locale\tsampled\toriginal\tupdated\tlost"
  : "locale\tversion\tmissed\tvalid\taccepted_errors\tinvalid\tfirst\tany\ttypos\ttimeouts");
// Keep the plain run isolated from any ranking files left in dist.
for (const locale of locales) {
  const dir = mkdtempSync(join(tmpdir(), "ferrolex-quality-"));
  try {
    measure(locale, dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function measure(locale, dir) {
  const language = readLanguage(locale);
  const { original, included, tests } = language;
  const directory = join(import.meta.dirname, "..", "languages", locale, "original");
  const before = SpellChecker.fromHunspell(join(directory, original.aff), join(directory, original.dic), { tolerant: original.tolerant ?? false });
  const { aff, dic } = buildLanguage(language, dir);
  const after = SpellChecker.fromHunspell(aff, dic, { tolerant: language.original.tolerant ?? false });
  if (sample) {
    const words = frequentWords(locale);
    if (!words.length) {
      console.log([locale, 0, "-", "-", "-"].join("\t"));
      return;
    }
    const region = locale.replace("_", "-");
    const recognized = (checker) => new Set(words.filter((word) =>
      checker.check(word) || checker.check(word[0].toLocaleUpperCase(region) + word.slice(1))));
    const old = recognized(before);
    const current = recognized(after);
    const lost = [...old].filter((word) => !current.has(word));
    console.log([locale, words.length, old.size, current.size, lost.length].join("\t"));
    return;
  }
  const fixtures = {};
  for (const key of ["correct", "wrong", "typos"]) {
    fixtures[key] = [...tests[key], ...(included?.tests[key] ?? [])];
  }
  console.log([locale, "original", ...score(before, fixtures)].join("\t"));
  console.log([locale, "updated", ...score(after, fixtures)].join("\t"));
  if (bundled && copyRankingFiles(locale, dir)) {
    const ranked = SpellChecker.fromHunspell(aff, dic, { tolerant: original.tolerant ?? false });
    console.log([locale, "bundled", ...score(ranked, fixtures)].join("\t"));
  }
}
