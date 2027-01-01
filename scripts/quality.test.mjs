import { tokens } from "./wordfreq.ts";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";

test("the quality report compares identical Estonian cases before and after the additions", () => {
  const output = execFileSync(process.execPath, ["scripts/quality.mjs", "et_EE"], { encoding: "utf8" });
  const [header, original, updated] = output.trim().split("\n").map((row) => row.split("\t"));
  const record = (row) => Object.fromEntries(header.map((name, index) => [name, row[index]]));
  const before = record(original);
  const after = record(updated);
  assert.equal(before.version, "original");
  assert.equal(after.version, "updated");
  for (const field of ["valid", "invalid", "typos"]) {
    assert.equal(before[field], after[field]);
    assert.ok(Number(after[field]) > 0);
  }
  assert.ok(Number(before.missed) > 0);
  assert.equal(after.missed, "0");
  assert.equal(after.accepted_errors, "0");
  assert.ok(Number(after.any) > Number(before.any));
});

test("frequency samples keep combining marks and restore Greek final sigma", () => {
  assert.deepEqual(tokens("hi", ["नाक", "जाकर", "123", "a-b"]), ["नाक", "जाकर"]);
  assert.deepEqual(tokens("bn", ["গাড়ি", "গাড়ি"]), ["গাড়ি"]);
  assert.deepEqual(tokens("el", ["τησ", "της", "όπωσ", "κόσμος"]), ["της", "όπως", "κόσμος"]);
});

test("bundled ranking uses the same US English cases and leaves plain builds separate", () => {
  const output = execFileSync(process.execPath, ["scripts/quality.mjs", "--bundled", "en_US"], { encoding: "utf8" });
  const [header, , plain, bundled] = output.trim().split("\n").map((row) => row.split("\t"));
  assert.equal(plain[1], "updated");
  assert.equal(bundled[1], "bundled");
  assert.equal(bundled.length, header.length);
  for (const field of ["valid", "invalid", "typos", "missed", "accepted_errors"]) {
    assert.equal(bundled[header.indexOf(field)], plain[header.indexOf(field)]);
  }
  assert.ok(Number(bundled[header.indexOf("timeouts")]) >= 0);
});

test("rebuilding a locale never mixes old and current models", async (t) => {
  const { mkdtempSync, readdirSync, rmSync, writeFileSync } = await import("node:fs");
  const { join } = await import("node:path");
  const { tmpdir } = await import("node:os");
  const { copyRankingFiles } = await import("./languages.mjs");
  const dir = mkdtempSync(join(tmpdir(), "ferrolex-rebuild-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const locale of ["sk_SK", "fr_FR", "en_US"]) {
    const code = locale.slice(0, 2);
    for (const kind of ["errors", "errors-v2", "freq", "pairs", "rules"]) {
      writeFileSync(join(dir, `${code}.${kind}.tsv`), "stale");
    }
    const ranking = copyRankingFiles(locale, dir);
    const files = readdirSync(dir).filter(name => name.startsWith(code + "."));
    assert.deepEqual(files.sort(), ranking ? [
      ranking.model, code + ".freq.tsv", ...(ranking.context ? [code + ".pairs.tsv", code + ".rules.tsv"] : []),
    ] : []);
  }
});

test("article coverage counts prose and excludes notes, navigation and tables", async () => {
  const { paragraphs } = await import("./articles.ts");
  const html = '<p>outside</p><div class="mw-parser-output"><p>A <b>leaf</b><sup>citation</sup> grows.</p>' +
    '<nav><p>menu</p></nav><table><tr><td><p>numbers</p></td></tr></table><p>caffe\u0300</p></div>';
  assert.equal(paragraphs(html), "A leaf grows. caffè");
});

test("the pinned binding applies the Spanish v2 model", async (t) => {
  const { mkdtempSync, rmSync } = await import("node:fs");
  const { join } = await import("node:path");
  const { tmpdir } = await import("node:os");
  const { SpellChecker } = await import("@ferrolex/node");
  const { buildLanguage, copyRankingFiles, readLanguage } = await import("./languages.mjs");
  const dir = mkdtempSync(join(tmpdir(), "ferrolex-v2-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const { aff, dic } = buildLanguage(readLanguage("es_ES"), dir);
  const suggest = () => SpellChecker.fromHunspell(aff, dic)
    .suggest("retuiter", { timeLimitMs: Infinity }).suggestions;
  const plain = suggest();
  copyRankingFiles("es_ES", dir);
  const ranked = suggest();
  assert.equal(ranked[0], "retuitear");
  assert.notDeepEqual(ranked, plain);
});

test("the Spanish REP overlay suggests both singular and plural forms", async (t) => {
  const { mkdtempSync, rmSync } = await import("node:fs");
  const { join } = await import("node:path");
  const { tmpdir } = await import("node:os");
  const { SpellChecker } = await import("@ferrolex/node");
  const { buildLanguage, readLanguage } = await import("./languages.mjs");
  const dir = mkdtempSync(join(tmpdir(), "ferrolex-rep-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const { aff, dic } = buildLanguage(readLanguage("es_ES"), dir);
  const checker = SpellChecker.fromHunspell(aff, dic);
  for (const suffix of ["", "s"]) {
    assert.ok(checker.suggest("cocreta" + suffix).suggestions.includes("croqueta" + suffix));
  }
});
