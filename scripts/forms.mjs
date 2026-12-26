// Prints all forms of our words, for a review: `pnpm forms de_DE`
import { formsOf, readAffixes } from "./affixes.mjs";
import { readLanguage, wantedLocales } from "./languages.mjs";

for (const locale of wantedLocales()) {
  const language = readLanguage(locale);
  const affixes = readAffixes(language.aff);
  for (const entry of language.words) console.log(`${entry}: ${formsOf(entry, affixes).join(" ")}`);
}
