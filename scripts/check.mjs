// Builds the dictionaries and runs the tests of each language.
import { readFileSync } from "node:fs";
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
function* checkEntries({ aff, dic, words, removed, included }) {
  const affixes = readAffixes(aff);
  const existing = new Set(dic.split("\n"));
  for (const entry of removed) {
    if (!existing.has(entry)) yield `"${entry}" is in removed.dic, but not in the original`;
  }
  const taken = new Set(included?.words);
  const compare = new Intl.Collator("en", { sensitivity: "variant" }).compare;
  for (const [index, entry] of words.entries()) {
    const previous = words[index - 1];
    if (previous !== undefined && compare(previous, entry) >= 0) {
      yield `"${entry}" must be before "${previous}", or it is there twice`;
    }
    if (existing.has(entry)) yield `"${entry}" is in the original already`;
    if (taken.has(entry)) yield `"${entry}" comes from ${included.from} already`;
    for (const flag of flagsOf(entry, affixes)) {
      if (!isKnownFlag(flag, affixes)) yield `"${entry}" has the unknown flag ${flag}`;
    }
  }
}

/** Checks the built dictionary with ferrolex. */
function* checkDictionary(language) {
  const { locale, words, included } = language;
  const tests = allTests(language);
  const load = ({ aff, dic }) => SpellChecker.fromHunspell(aff, dic, { tolerant: language.original.tolerant ?? false });
  const before = load(buildLanguage({ ...language, words: [] }));
  const original = language.removed.length || included
    ? load(buildLanguage({ ...language, words: [], removed: [], included: undefined }))
    : before;
  const after = load(buildLanguage(language));

  const readme = readFileSync(new URL(`../languages/${locale}/README.md`, import.meta.url), "utf8");
  const section = readme.split(/^## What was missing\s*$/m)[1]?.split(/^## /m)[0];
  const examples = [...(section ?? "").matchAll(/^\|.*?\|([^|]+)\|/gm)]
    .flatMap((row) => [...row[1].matchAll(/`([^`]+)`/g)].map((match) => match[1]));
  if (!examples.length) yield "no README examples under 'What was missing'";
  for (const word of examples) {
    if (original.check(word)) yield `README example "${word}" is already in the original`;
    if (!after.check(word)) yield `README example "${word}" is missing`;
  }

  const affixes = readAffixes(language.aff);
  for (const entry of [...(included?.words ?? []), ...words]) {
    // `tablet/Smoz` is only good for words like "Firmentablet"; `correct.txt` has those.
    if (flagsOf(entry, affixes).includes(affixes.options.get("ONLYINCOMPOUND"))) continue;
    const forms = formsOf(entry, affixes);
    const missing = forms.filter((form) => !after.check(form));
    if (missing.length > 0) yield `${entry} does not accept ${missing.join(", ")}`;
    if (
      words.includes(entry) &&
      !hasOtherRules(entry, affixes) &&
      forms.every((form) => before.check(form))
    ) {
      yield `all forms of ${entry} are there without it`;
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

/** The tests of a language, and those of the language whose words it takes over. */
function allTests({ tests, included }) {
  if (!included) return tests;
  const join = (kind) => [...included.tests[kind], ...tests[kind]];
  return { correct: join("correct"), wrong: join("wrong"), typos: join("typos") };
}
