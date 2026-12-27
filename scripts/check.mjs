// Builds the dictionaries and runs the tests of each language.
import { join } from "node:path";

import { SpellChecker } from "@ferrolex/node";

import { flagsOf, formsOf, hasOtherRules, isKnownFlag, readAffixes } from "./affixes.mjs";
import { buildLanguage, readLanguage, wantedLocales } from "./languages.mjs";

let failed = false;

for (const locale of wantedLocales()) {
  const language = readLanguage(locale);
  const problems = [...checkEntries(language), ...checkDictionary(language)];
  for (const problem of problems) console.error(`${locale}: ${problem}`);
  if (problems.length > 0) failed = true;
}
process.exitCode = failed ? 1 : 0;

/** The entries must be sorted, new, and only use flags that the affix file has. */
function* checkEntries({ aff, dic, words, removed }) {
  const affixes = readAffixes(aff);
  const existing = new Set(dic.split("\n"));
  for (const entry of removed) {
    if (!existing.has(entry)) yield `"${entry}" is in removed.dic, but not in the original`;
  }
  const compare = new Intl.Collator("en", { sensitivity: "variant" }).compare;
  for (const [index, entry] of words.entries()) {
    const previous = words[index - 1];
    if (previous !== undefined && compare(previous, entry) >= 0) {
      yield `"${entry}" must be before "${previous}", or it is there twice`;
    }
    if (existing.has(entry)) yield `"${entry}" is in the original already`;
    for (const flag of flagsOf(entry, affixes)) {
      if (!isKnownFlag(flag, affixes)) yield `"${entry}" has the unknown flag ${flag}`;
    }
  }
}

/** Checks the built dictionary with ferrolex. */
function* checkDictionary(language) {
  const { locale, original, words, tests } = language;
  const directory = join(import.meta.dirname, "..", "languages", locale, "original");
  const before = SpellChecker.fromHunspell(
    join(directory, original.aff),
    join(directory, original.dic),
  );
  const paths = buildLanguage(language);
  const after = SpellChecker.fromHunspell(paths.aff, paths.dic);

  const affixes = readAffixes(language.aff);
  for (const entry of words) {
    // `tablet/Smoz` is only good for words like "Firmentablet"; `correct.txt` has those.
    if (flagsOf(entry, affixes).includes(affixes.options.get("ONLYINCOMPOUND"))) continue;
    const forms = formsOf(entry, affixes);
    const missing = forms.filter((form) => !after.check(form));
    if (missing.length > 0) yield `${entry} does not accept ${missing.join(", ")}`;
    if (!hasOtherRules(entry, affixes) && forms.every((form) => before.check(form))) {
      yield `the original has all forms of ${entry}`;
    }
  }

  for (const word of tests.correct) {
    if (!after.check(word)) yield `"${word}" is correct, but it is reported`;
  }
  for (const word of tests.wrong) {
    if (after.check(word)) yield `"${word}" is wrong, but it is accepted`;
  }
  for (const [typo, word] of tests.typos) {
    if (after.check(typo)) yield `the typo "${typo}" is accepted`;
    if (!after.check(word)) yield `"${word}", the correction of "${typo}", is reported`;
  }

  const found = { first: 0, any: 0 };
  const without = [];
  for (const [typo, word] of tests.typos) {
    const { suggestions } = after.suggest(typo);
    if (suggestions[0] === word) found.first += 1;
    if (suggestions.includes(word)) found.any += 1;
    else without.push(`${typo} (${word})`);
  }
  console.log(
    `${locale}: ${words.length} words added; ${tests.typos.length} typos, ` +
      `${found.first} corrected with the first suggestion, ${found.any} with any`,
  );
  if (without.length > 0) console.log(`${locale}: no suggestion for ${without.join(", ")}`);
}
