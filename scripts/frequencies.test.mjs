import { speechWords } from "./austrian-frequency.mjs";
import { austrianTable } from "./regional.ts";
import assert from "node:assert/strict";
import test from "node:test";
import { count, tokens } from "./frequencies.ts";
import { archive } from "./archive.ts";
import {
  mkdtempSync,
  writeFileSync,
  readFileSync,
  rmSync,
  mkdirSync,
} from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { createHash } from "node:crypto";

test("tokenization preserves marks, joiners and internal apostrophes", () => {
  assert.deepEqual(
    [...tokens("हिंदी বাংলা می‌روم l'aria 'test' 123 하나")].map((m) => m[0]),
    ["हिंदी", "বাংলা", "می‌روم", "l'aria", "test", "하나"],
  );
});

test("only whitespace connects words in a pair", () => {
  const pairs = new Map();
  count("एक दो, तीन चार! cinq 42 six", new Map(), pairs);
  assert.deepEqual(
    [...pairs],
    [
      ["एक\tदो", 1],
      ["तीन\tचार", 1],
    ],
  );
});

test("ZIPs have fixed timestamps, order and permissions", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "dictionary-zip-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const src = join(dir, "input");
  mkdirSync(src);
  for (const word of ["b", "a"]) writeFileSync(join(src, word), word);
  const path = join(dir, "test.zip");
  archive(src, path);
  assert.equal(
    createHash("sha256").update(readFileSync(path)).digest("hex"),
    "e2d73992ff440881dac8b6b0b2f9fcbda1314aba27dc81e1e904fb430412fb7a",
  );
});

test("a sitting counts speech once and excludes speaker notes", () => {
  const xml = "<u><note>Wien</note><seg>Hendl, Hendl!</seg><seg>Hendl und Beisl</seg></u>";
  assert.deepEqual([...speechWords(xml, new Set(["wien", "hendl", "beisl"]))], ["hendl", "beisl"]);
});

test("regional evidence fills gaps and keeps the base count and pair digest", () => {
  const base = "# Source SHA-256: abc\ngatsch\t42\n";
  const supplement = "# Source credit\nbeisl\t7\ngatsch\t9\nhendl\t18\n";
  const table = austrianTable(base, supplement);
  assert.ok(table.startsWith("# Source SHA-256: abc\n# Source credit\n"));
  assert.ok(table.endsWith("beisl\t3\ngatsch\t42\nhendl\t5\n"));
  assert.throws(() => austrianTable(base, "a\t2\na\t3\n"));
});
