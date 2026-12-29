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
