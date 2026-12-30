// Report token coverage, retaining repeated occurrences and the original case.
import { SpellChecker } from "@ferrolex/node";
import { article, sources } from "./articles.ts";
import { readLanguage, buildLanguage } from "./languages.mjs";
import { join } from "node:path";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";

console.log("locale\ttokens\toriginal\tupdated\tlost\turl\ttext_sha256");
for (const locale of Object.keys(sources)) {
  const { words, url, digest } = article(locale);
  const language = readLanguage(locale);
  const dir = mkdtempSync(join(tmpdir(), "ferrolex-article-"));
  try {
    const src = join("languages", locale, "original");
    const { original } = language;
    const before = SpellChecker.fromHunspell(
      join(src, original.aff),
      join(src, original.dic),
    );
    const { aff, dic } = buildLanguage(language, dir);
    const after = SpellChecker.fromHunspell(aff, dic);
    let old = 0,
      current = 0,
      lost = 0;
    for (const word of words) {
      const known = before.check(word),
        accepted = after.check(word);
      old += Number(known);
      current += Number(accepted);
      lost += Number(known && !accepted);
    }
    console.log(
      [locale, words.length, old, current, lost, url, digest].join("\t"),
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
