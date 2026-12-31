import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { SpellChecker } from "@ferrolex/node";
import { buildLanguage, copyRankingFiles, readLanguage } from "./languages.mjs";

test("Austrian everyday vocabulary with neighboring words", (t) => {
  const language = readLanguage("de_AT");
  const directory = mkdtempSync(join(tmpdir(), "ferrolex-everyday-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const { aff, dic } = buildLanguage(language, directory);
  copyRankingFiles(language.locale, directory);
  const checker = SpellChecker.fromHunspell(aff, dic);
  const file = new URL("../languages/de_AT/tests/everyday.tsv", import.meta.url);
  const domains = new Map();
  const inputs = new Set(language.tests.typos.map(([typo]) => typo));
  const misses = [];
  for (const row of readFileSync(file, "utf8").split(/\r?\n/)) {
    if (!row || row.startsWith("#")) continue;
    const [domain, typo, sentence, ...extra] = row.split("\t");
    assert.equal(extra.length, 0, row);
    assert.ok(typo && !inputs.has(typo), row);
    inputs.add(typo);
    const match = /^([^\[\]]*)\[(\p{L}+)\]([^\[\]]*)$/u.exec(sentence);
    assert.ok(match, row);
    const [, before, target, after] = match;
    assert.ok(checker.check(target), target);
    assert.ok(!checker.check(typo), typo);
    const { suggestions } = checker.suggest(typo, {
      previousWord: before.match(/(\p{L}+)\s+$/u)?.[1],
      nextWord: after.match(/^\s+(\p{L}+)/u)?.[1],
      timeLimitMs: Infinity,
    });
    assert.ok(suggestions.slice(0, 2).includes(target), row);
    if (suggestions[0] !== target) misses.push([typo, suggestions[0], target]);
    domains.set(domain, (domains.get(domain) ?? 0) + 1);
  }
  for (const domain of ["home", "food", "errands", "conversation"]) {
    assert.ok(domains.get(domain) >= 10, domain);
  }
  assert.ok(misses.length <= 2, JSON.stringify(misses));
  t.diagnostic("Misses at rank one " + JSON.stringify(misses));
});
