// Rebuild the regional supplement from the pinned ParlaMint-AT editions.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SaxesParser } from "saxes";
import { formsOf, readAffixes, flagsOf } from "./affixes.mjs";
import { compare, tokens } from "./frequencies.ts";
import { readLanguage } from "./languages.mjs";

export function speechWords(xml, vocabulary) {
  const found = new Set();
  const parser = new SaxesParser();
  let segment = false;
  parser.on("opentag", ({ name }) => {
    if (name === "seg") segment = true;
  });
  parser.on("closetag", ({ name }) => {
    if (name === "seg") segment = false;
  });
  parser.on("text", text => {
    if (!segment) return;
    for (const [word] of tokens(text.replaceAll("’", "'").normalize().toLowerCase())) {
      if (vocabulary.has(word)) found.add(word);
    }
  });
  parser.write(xml).close();
  return found;
}

function vocabulary() {
  const at = readLanguage("de_AT");
  const shared = new Set(readLanguage("de_DE").dic.split("\n"));
  const affixes = readAffixes(at.aff);
  const excluded = ["ONLYINCOMPOUND", "FORBIDDENWORD", "NOSUGGEST"].map(k => affixes.options.get(k));
  const local = at.dic.trimEnd().split("\n").slice(1)
    .filter(entry => !shared.has(entry) && !at.removed.includes(entry));
  const words = new Set();
  for (const entry of [...local, ...at.words]) {
    if (flagsOf(entry, affixes).some(flag => excluded.includes(flag))) continue;
    for (const word of formsOf(entry, affixes)) words.add(word.normalize().toLowerCase());
  }
  return words;
}

if (import.meta.main) {
  const directory = process.argv[2];
  const files = readdirSync(directory).filter(name => name.endsWith(".xml")).sort();
  if (files.length !== 1221) throw new Error("Expected 1,221 ParlaMint-AT editions");
  const digest = createHash("sha256");
  const words = vocabulary();
  const counts = new Map();
  for (const name of files) {
    const xml = readFileSync(join(directory, name));
    digest.update(xml);
    for (const word of speechWords(xml.toString(), words)) {
      counts.set(word, (counts.get(word) ?? 0) + 1);
    }
  }
  const hash = digest.digest("hex");
  if (hash !== "89ce14316421e12b1d12796b73d213a3f329c7ca1193437d85e0253d5d4a0727")
    throw new Error("Unexpected ParlaMint-AT XML digest: " + hash);
  const rows = [...counts.keys()].filter(word => counts.get(word) >= 2).sort(compare);
  console.log(hash, words.size, counts.size, rows.length);
  writeFileSync("frequencies/de_AT.sittings.tsv", [
    "# Austrian dictionary forms by number of distinct sittings (1996–2022).",
    "# Erjavec, Tomaž et al. (2024). ParlaMint 4.1, CLARIN.SI. https://hdl.handle.net/11356/1912",
    "# ParlaMint-AT via ÖAW. CC BY 4.0 https://creativecommons.org/licenses/by/4.0/",
    "# https://github.com/acdh-oeaw/parlamint-static/tree/097e6eb333bc24d0986600786290c183c0d9af5c",
    "# ParlaMint XML SHA-256: " + hash,
    ...rows.map(word => word + "\t" + counts.get(word)),
  ].join("\n") + "\n");
}
