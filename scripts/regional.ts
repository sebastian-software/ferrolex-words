import { compare } from "./frequencies.ts";

// Keep the Tatoeba source digest for matching context pairs. The supplement
// has a separate digest and only fills gaps in the unigram table.
export function austrianTable(base: string, supplement: string) {
  const header: string[] = [];
  const counts = new Map<string, number>();
  for (const [index, table] of [base, supplement].entries()) {
    let previous = "";
    for (const row of table.trimEnd().split("\n")) {
      if (row.startsWith("#")) {
        header.push(row);
        continue;
      }
      const [word, value, ...extra] = row.split("\t");
      const n = Number(value);
      if (extra.length || compare(previous, word) >= 0 || !Number.isSafeInteger(n) || n < 2)
        throw new Error("Invalid frequency row: " + row);
      previous = word;
      // Count doublings to limit the influence of parliamentary topics.
      if (!counts.has(word)) counts.set(word, index === 0 ? n : 1 + Math.floor(Math.log2(n)));
    }
  }
  header.push("# Tatoeba counts take precedence. Missing forms use 1 + floor(log2(Austrian sittings)).");
  return [...header, ...[...counts.keys()].sort(compare).map(w => w + "\t" + counts.get(w))].join("\n") + "\n";
}
