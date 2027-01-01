import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { SpellChecker } from "@ferrolex/node";
import { buildLanguage, copyRankingFiles, readLanguage } from "./languages.mjs";

for (const locale of ["de_AT", "en_GB", "es_ES", "fr_FR", "pt_PT", "pt_BR"]) {
  test(locale + " everyday vocabulary with neighboring words", (t) => checkEveryday(t, locale));
}

function checkEveryday(t, locale) {
  const language = readLanguage(locale);
  const directory = mkdtempSync(join(tmpdir(), "ferrolex-everyday-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const { aff, dic } = buildLanguage(language, directory);
  copyRankingFiles(language.locale, directory);
  const checker = SpellChecker.fromHunspell(aff, dic);
  const file = new URL("../languages/" + locale + "/tests/everyday.tsv", import.meta.url);
  const domains = new Map();
  const inputs = new Set(language.tests.typos.map(([typo]) => typo));
  const misses = [];
  const targets = new Set();
  let found = 0;
  for (const row of readFileSync(file, "utf8").split(/\r?\n/)) {
    if (!row || row.startsWith("#")) continue;
    const [domain, typo, sentence, ...extra] = row.split("\t");
    assert.equal(extra.length, 0, row);
    assert.ok(typo && !inputs.has(typo), row);
    inputs.add(typo);
    const match = /^([^\[\]]*)\[(\p{L}+)\]([^\[\]]*)$/u.exec(sentence);
    assert.ok(match, row);
    const [, before, target, after] = match;
    assert.ok(!targets.has(target), target);
    targets.add(target);
    assert.ok(checker.check(target), target);
    assert.ok(!checker.check(typo), typo);
    const { suggestions } = checker.suggest(typo, {
      previousWord: before.match(/(\p{L}+)\s+$/u)?.[1],
      nextWord: after.match(/^\s+(\p{L}+)/u)?.[1],
      timeLimitMs: Infinity,
    });
    if (suggestions.includes(target)) found++;
    if (locale === "de_AT") assert.ok(suggestions.slice(0, 2).includes(target), row);
    if (suggestions[0] !== target) misses.push([typo, suggestions[0], target]);
    domains.set(domain, (domains.get(domain) ?? 0) + 1);
  }
  for (const domain of ["home", "food", "errands", "conversation"]) {
    assert.ok(domains.get(domain) >= (locale === "de_AT" ? 10 : 25), domain);
  }
  t.diagnostic(JSON.stringify({ locale, total: targets.size, first: targets.size - misses.length, found }));
  const [firstFloor, foundFloor] = {
    de_AT: [38, 40], en_GB: [90, 100], es_ES: [89, 95],
    fr_FR: [86, 97], pt_PT: [90, 99], pt_BR: [82, 94],
  }[locale];
  assert.ok(targets.size - misses.length >= firstFloor, JSON.stringify(misses));
  assert.ok(found >= foundFloor, locale + " candidate coverage");
}

test("British English accepts suppressed words without suggesting them", (t) => {
  const directory = mkdtempSync(join(tmpdir(), "ferrolex-gb-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const { aff, dic } = buildLanguage(readLanguage("en_GB"), directory);
  copyRankingFiles("en_GB", directory);
  const checker = SpellChecker.fromHunspell(aff, dic);
  const file = new URL("../languages/en_GB/tests/suppressed.tsv", import.meta.url);
  for (const row of readFileSync(file, "utf8").trim().split(/\r?\n/)) {
    const [typo, target] = row.split("\t");
    assert.ok(checker.check(target), target);
    assert.ok(!checker.check(typo), typo);
    assert.ok(!checker.suggest(typo, { timeLimitMs: Infinity }).suggestions.includes(target), row);
  }
});
