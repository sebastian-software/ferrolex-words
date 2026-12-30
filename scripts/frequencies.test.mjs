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
