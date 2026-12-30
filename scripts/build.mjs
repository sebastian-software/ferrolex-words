// Writes the dictionaries with our words to `dist`.
import { dirname } from "node:path";
import { buildLanguage, copyRankingFiles, readLanguage, wantedLocales } from "./languages.mjs";

for (const locale of wantedLocales()) {
  const language = readLanguage(locale);
  const { dic } = buildLanguage(language);
  copyRankingFiles(locale, dirname(dic));
  console.log(`${locale}: ${language.words.length} words added, ${dic}`);
}
