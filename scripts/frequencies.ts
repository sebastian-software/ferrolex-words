import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import { once } from "node:events";
import { join } from "node:path";

// UTF-8 byte order follows Unicode scalar order, including supplementary letters.
export const compare = (a: string, b: string) =>
  Buffer.compare(Buffer.from(a), Buffer.from(b));
export function* tokens(text: string) {
  yield* text.matchAll(/\p{L}(?:[\p{L}\p{M}]|['\u200c\u200d](?=\p{L}))*/gu);
}

export function count(
  text: string,
  words: Map<string, number>,
  pairs: Map<string, number>,
) {
  let last: RegExpExecArray | undefined;
  for (const token of tokens(text)) {
    const word = token[0];
    words.set(word, (words.get(word) ?? 0) + 1);
    if (
      last &&
      /^\s+$/u.test(text.slice(last.index + last[0].length, token.index))
    ) {
      const pair = last[0] + "\t" + word;
      pairs.set(pair, (pairs.get(pair) ?? 0) + 1);
    }
    last = token;
  }
}

const languages: Record<string, string> = {
  ar: "ara",
  bg: "bul",
  bn: "ben",
  cs: "ces",
  da: "dan",
  de: "deu",
  el: "ell",
  en: "eng",
  es: "spa",
  et: "est",
  fa: "pes",
  fi: "fin",
  fr: "fra",
  hi: "hin",
  hr: "hrv",
  hu: "hun",
  id: "ind",
  it: "ita",
  ko: "kor",
  lb: "ltz",
  lt: "lit",
  lv: "lvs",
  nb: "nob",
  nl: "nld",
  nn: "nno",
  pl: "pol",
  pt: "por",
  ro: "ron",
  ru: "rus",
  sk: "slk",
  sl: "slv",
  sv: "swe",
  tr: "tur",
  uk: "ukr",
  vi: "vie",
};

async function generate(directory: string, language: string) {
  const code = languages[language];
  if (!Object.hasOwn(languages, language))
    throw new Error("Unknown language: " + language);
  const path = join(directory, code + ".bz2");
  const source = spawn("bzip2", ["-dc", "--", path], {
    stdio: ["ignore", "pipe", "inherit"],
  });
  const done = once(source, "close");
  const authors = new Set<string>(),
    words = new Map<string, number>(),
    pairs = new Map<string, number>();
  for await (const row of createInterface({
    input: source.stdout,
    crlfDelay: Infinity,
  })) {
    const fields = row.split("\t");
    if (fields.length !== 6 || fields[1] !== code)
      throw new Error("Invalid sentence in " + path);
    const [, , sentence, owner] = fields;
    if (owner && owner !== "\\N") authors.add(owner);
    const normalized =
      language === "tr"
        ? sentence.replaceAll("İ", "i").replaceAll("I", "ı")
        : sentence;
    count(
      normalized.replaceAll("’", "'").normalize().toLowerCase(),
      words,
      pairs,
    );
  }
  if ((await done)[0] !== 0 || !words.size)
    throw new Error("Could not decode " + path);
  const header = [
    "# Derived token counts from Tatoeba contributors (CC BY 2.0 FR)",
    "# https://tatoeba.org/en/downloads https://creativecommons.org/licenses/by/2.0/fr/",
    "# https://downloads.tatoeba.org/exports/per_language/" +
      code +
      "/" +
      code +
      "_sentences_detailed.tsv.bz2",
    "# Source SHA-256: " +
      createHash("sha256").update(readFileSync(path)).digest("hex"),
    "# Unicode version: " + process.versions.unicode,
    "# Sentence owners where recorded:",
    ...[...authors].sort(compare).map((owner) => "# " + owner),
  ];
  for (const [table, kind, name, min] of [
    [words, "frequency", "freq", 2],
    [pairs, "pairs", "pairs", 3],
  ] as const) {
    if (!table.size) continue;
    const keys = [...table.keys()]
      .filter((key) => table.get(key)! >= min)
      .sort(compare);
    const lines = [
      "# ferrolex-" + kind + "-v1 " + language,
      ...header,
      ...keys.map((k) => k + "\t" + table.get(k)),
    ];
    writeFileSync(
      "frequencies/" + language + "." + name + ".tsv",
      lines.join("\n") + "\n",
    );
  }
}
if (import.meta.main) {
  const [dir, ...codes] = process.argv.slice(2);
  if (!dir) throw new Error("Expected directory with Tatoeba exports");
  for (const code of codes.length ? codes : Object.keys(languages))
    await generate(dir, code);
}
