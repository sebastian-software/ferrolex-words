import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { unzipSync } from "fflate";
import { austrianTable } from "./regional.ts";
import { compare } from "./frequencies.ts";

type FileRecord = {
  name: string;
  size: number;
  sha256: string;
  license: string;
  ranking?: unknown;
};
const output = "dist/release/";
const manifest = JSON.parse(readFileSync(output + "manifest.json", "utf8"));
const locales = readdirSync("languages", { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort();
const codes = [...new Set(locales.map((l) => l.slice(0, 2)))];
function checked(item: FileRecord) {
  const data = readFileSync(output + item.name);
  assert.equal(item.size, data.length, item.name);
  assert.equal(
    item.sha256,
    createHash("sha256").update(data).digest("hex"),
    item.name,
  );
  return data;
}

for (const kind of ["freq", "pairs"]) {
  const files: FileRecord[] =
    kind === "freq" ? manifest.frequencies : manifest.pairs;
  assert.deepEqual(
    files.map((f) => f.name),
    codes.map((c) => c + "." + kind + ".tsv"),
  );
  for (const item of files) {
    const data = checked(item);
    assert(data.equals(readFileSync("frequencies/" + item.name)));
    assert.equal(item.license, "CC-BY-2.0-FR");
    const lines = data.toString().trimEnd().split("\n");
    const pairs = kind === "pairs";
    assert.equal(
      lines[0],
      "# ferrolex-" +
        (pairs ? "pairs" : "frequency") +
        "-v1 " +
        item.name.slice(0, 2),
    );
    assert(
      lines[1].includes("Tatoeba") &&
        lines[2].includes("creativecommons.org/licenses/by/2.0/fr/"),
    );
    let previous = "";
    for (const line of lines) {
      if (line.startsWith("#")) continue;
      const fields = line.split("\t"),
        count = Number(fields.pop());
      assert(fields.length === (pairs ? 2 : 1) && fields.every(Boolean), line);
      assert(
        Number.isSafeInteger(count) &&
          count >= (pairs ? 3 : 2) &&
          (!pairs || count <= 0xffffffff),
        line,
      );
      const key = fields.join("\t");
      assert(
        compare(previous, key) < 0 && (pairs || key === key.toLowerCase()),
        line,
      );
      previous = key;
    }
    assert(previous);
  }
}
assert.deepEqual(manifest.models, []);
assert(!readdirSync(output).some((n) => n.includes(".errors")));
assert.deepEqual(
  manifest.files.map((f: FileRecord) => f.name),
  locales.map((l) => l + ".zip"),
);

function validateWeights(data: string, code: string) {
  const [header, weights, ...edits] = data.trimEnd().split("\n");
  assert.equal(header, "ferrolex-errors-v2\t" + code);
  const valid = (v: string) => v.trim() !== "" && Math.abs(Number(v)) <= 1e6;
  assert(
    weights.split("\t").length === 13 &&
      weights.split("\t").every(valid) &&
      edits.length,
  );
  const seen = new Set<string>();
  for (const line of edits) {
    const [from, to, value, ...rest] = line.split("\t");
    const key = from + "\t" + to;
    assert(!rest.length && from !== to && !seen.has(key) && valid(value), line);
    seen.add(key);
  }
}

for (const item of manifest.files as FileRecord[]) {
  const locale = item.name.slice(0, -4),
    code = locale.slice(0, 2);
  const dir = "languages/" + locale + "/";
  const zip = unzipSync(checked(item));
  // Independent CRC and directory validation, including entries not inspected below.
  execFileSync("unzip", ["-tqq", output + item.name]);
  const read = (name: string) => {
    assert(Object.hasOwn(zip, name), locale + "/" + name);
    return Buffer.from(zip[name]);
  };
  const match = (name: string, path: string) =>
    assert(read(name).equals(readFileSync(path)), path);
  const settings = JSON.parse(read("language.json").toString());
  assert.deepEqual(
    settings,
    JSON.parse(readFileSync(dir + "language.json", "utf8")),
  );
  assert.equal(settings.license, item.license);
  const { original, license, changed, wordLicense = license } = settings;
  for (const name of readdirSync(dir + "original")) {
    if (name !== original.aff && name !== original.dic)
      match(name, dir + "original/" + name);
  }
  const notice = read("NOTICE.txt").toString();
  for (const text of [
    original.origin,
    changed,
    "Authors of the changes: Sebastian Software GmbH and contributors",
    "Copyright " + changed.slice(0, 4) + " Sebastian Software GmbH",
    "License of the word additions (words.dic) and tests: " +
      wordLicense +
      "\n",
  ])
    assert(notice.includes(text), locale);
  assert(
    readFileSync(dir + "words.dic", "utf8").includes(
      "# License: " + wordLicense + "\n",
    ),
  );
  const aff = read(locale + ".aff"),
    dic = read(locale + ".dic"),
    words = read("words.dic");
  assert(
    aff.length && words.length && dic.subarray(-words.length).equals(words),
    locale,
  );
  const upstream = dir + "original/" + original.aff;
  if (original.preserveAffix) match(locale + ".aff", upstream);
  if (locale === "fi_FI") {
    assert.equal(license, "CC0-1.0");
    match("CC0-1.0.txt", "LICENSES/CC0-1.0.txt");
    assert(
      aff.includes("LANG fi_FI\n") &&
        !aff.includes("LANG sk_SK") &&
        !aff.includes("\nREP "),
    );
    const suffix = readFileSync(upstream, "utf8").split("LANG sk_SK\n")[1];
    assert(suffix && aff.toString().endsWith(suffix));
  } else assert(!Object.hasOwn(zip, "CC0-1.0.txt"));
  if (locale === "bn_BD") {
    const input = readFileSync(upstream, "utf8");
    const expected = input.replace(
      "ICONV 1\nICONV য় য়",
      "ICONV 3\nICONV য় য়\nICONV ড় ড়\nICONV ঢ় ঢ়",
    );
    assert(expected !== input && aff.toString().endsWith(expected));
  }
  if (locale === "sv_SE") {
    assert(
      notice.includes(original.attribution) &&
        read("SALDOM.txt").includes(original.origin),
    );
    match("CC-BY-4.0.txt", "LICENSES/CC-BY-4.0.txt");
    const lines = dic.toString().trimEnd().split("\n");
    assert.equal(Number(lines[0]), lines.length - 1);
  }
  if (locale === "ko_KR") {
    const name = "hunspell-dict-ko-0.7.94.tar.gz";
    match(name, ".cache/" + name);
    assert(notice.includes(original.source));
  }
  if (code === "de")
    for (const name of ["igerman98-20161207.tar.bz2", "frami-20170108.tar.bz2"])
      match(name, ".cache/" + name);

  const actual = Object.keys(zip)
    .filter(
      (n) => n === "RANKING.md" || /\.(freq|pairs|rules)\.tsv$|\.errors/.test(n),
    )
    .sort();
  const context = ["en_US", "en_GB", "de_DE", "de_AT", "es_ES", "fr_FR", "pt_PT", "pt_BR"].includes(locale);
  if (
    !context &&
    !["pl_PL", "ru_RU", "tr_TR"].includes(locale)
  ) {
    assert.equal(item.ranking, null);
    assert.deepEqual(actual, []);
    continue;
  }
  const model = code + ".errors-v2.tsv";
  const sourceModel = ["en_GB", "pt_PT", "pt_BR"].includes(locale) ? locale + ".errors-v2.tsv" : model;
  assert.deepEqual(item.ranking, {
    model,
    context,
    license: ["en", "de"].includes(code) ? "CC-BY-SA-4.0" : "CC-BY-2.0-FR",
  });
  const expected: Record<string, string> = {
    [model]: "models/" + sourceModel,
    "RANKING.md": "models/NOTICE.md",
    [code + ".freq.tsv"]: output + code + ".freq.tsv",
  };
  if (context) {
    const name = code + ".rules.tsv";
    expected[name] = "models/" + locale + ".rules.tsv";
    const table = read(name);
    assert(table.length <= 16384, locale);
    const [header, ...lines] = table.toString().split(/\r?\n/);
    assert.equal(header, "ferrolex-rules-v1\t" + locale);
    const rules = lines.filter(line => line && !line.startsWith("#"));
    assert(rules.length > 0 && rules.length <= 64, locale);
    assert(rules.filter(row => row.startsWith("generate\t")).length <= 8);
    for (const row of rules) {
      assert(Buffer.byteLength(row) <= 512, row);
      const [action, value, ...conditions] = row.split("\t");
      assert(value && ["option", "keep", "calibration", "generate", "score", "late"].includes(action), row);
      if (action === "score" || action === "late") {
        assert(Math.abs(Number(value)) <= 32, row);
        assert(conditions.length > 0 && conditions.length <= 8, row);
        assert(conditions.every(test => /^!?[a-z-]+=\S+$/.test(test)), row);
      }
    }
  }
  if (context) expected[code + ".pairs.tsv"] = output + code + ".pairs.tsv";
  assert.deepEqual(actual, Object.keys(expected).sort());
  for (const [name, path] of Object.entries(expected)) {
    if (locale === "de_AT" && name === "de.freq.tsv") {
      const base = readFileSync(path, "utf8");
      const supplement = readFileSync("frequencies/de_AT.sittings.tsv", "utf8");
      assert.equal(read(name).toString(), austrianTable(base, supplement));
    } else match(name, path);
  }
  validateWeights(read(model).toString(), code);
}
