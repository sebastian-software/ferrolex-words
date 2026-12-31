import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { SpellChecker } from "@ferrolex/node";
import { buildLanguage, readLanguage } from "./languages.mjs";

function checker(t, locale) {
  const directory = mkdtempSync(join(tmpdir(), "ferrolex-words-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const { aff, dic } = buildLanguage(readLanguage(locale), directory);
  return SpellChecker.fromHunspell(aff, dic);
}

test("British English suggests shadowban", (t) => {
  const dictionary = checker(t, "en_GB");
  assert.ok(dictionary.suggest("shdowban").suggestions.includes("shadowban"));
});

test("all German dictionaries suggest phrases with na", (t) => {
  for (const locale of ["de_DE", "de_AT", "de_CH"]) {
    const dictionary = checker(t, locale);
    for (const [typo, phrase] of [["nagut", "na gut"], ["naklar", "na klar"], ["Nadann", "Na dann"]]) {
      assert.ok(dictionary.suggest(typo).suggestions.includes(phrase), `${locale}: ${typo}`);
    }
  }
});

test("US English accepts profane abbreviations without suggesting them", (t) => {
  const dictionary = checker(t, "en_US");
  for (const word of ["wtf", "stfu", "lmfao", "omfg"]) {
    for (const spelling of [word, word.toUpperCase()]) {
      assert.ok(dictionary.check(spelling), spelling);
      const typo = spelling + spelling.at(-1);
      const { suggestions } = dictionary.suggest(typo);
      assert.ok(!suggestions.some((s) => s.toLowerCase() === word), typo);
    }
  }
});
