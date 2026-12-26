// Writes the dictionaries with our words to `dist`.
import { buildLanguage, readLanguage, wantedLocales } from "./languages.mjs";

for (const locale of wantedLocales()) {
  const language = readLanguage(locale);
  const { dic } = buildLanguage(language);
  console.log(`${locale}: ${language.words.length} words added, ${dic}`);
}
