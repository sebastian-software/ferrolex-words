import assert from "node:assert/strict";
import test from "node:test";
import { wantedLocales } from "./languages.mjs";

test("Swedish is opt-in and cannot be packaged while source review is pending", () => {
  assert.deepEqual(wantedLocales(["sv_SE"]), ["sv_SE"]);
  assert.ok(!wantedLocales([]).includes("sv_SE"));
  assert.ok(!wantedLocales([], { release: true }).includes("sv_SE"));
  assert.throws(() => wantedLocales(["sv_SE"], { release: true }), /sv_SE/);
});
