import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

test("the Austrian report isolates local additions and skips frequent alternatives", (t) => {
  const directory = mkdtempSync(join(tmpdir(), "ferrolex-words-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const file = join(directory, "frequencies.json");
  function report(frequencies) {
    writeFileSync(file, JSON.stringify(frequencies));
    return execFileSync(process.execPath, ["scripts/typos.mjs", "de_AT", file], {
      encoding: "utf8",
    });
  }
  const output = report({ stadt: 1, chatbot: 0.1, gemeinschaft: 0.01 });
  assert.match(output, /^Stadl\tStadt$/m);
  assert.doesNotMatch(output, /Chatbots|Germeinschaft/);
  assert.doesNotMatch(report({ stadt: 1, stadl: 0.1 }), /^Stadl\tStadt$/m);
});
