import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

import { austrianTable } from "./regional.ts";

const root = join(import.meta.dirname, "..");

/** The locales in the arguments of the program, or all of them. */
export function wantedLocales(wanted = process.argv.slice(2)) {
  const all = readdirSync(join(root, "languages"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  const unknown = wanted.filter((locale) => !all.includes(locale));
  if (unknown.length > 0) throw new Error(`there is no language ${unknown.join(", ")}`);
  return wanted.length > 0 ? wanted : all;
}

/** Reads the original dictionary of a language, our words, and the tests. */
export function readLanguage(locale) {
  const directory = join(root, "languages", locale);
  const read = (path) => readFileSync(join(directory, path), "utf8");
  const { original, include, ...settings } = JSON.parse(read("language.json"));
  const decoder = new TextDecoder(original.encoding, { fatal: true });
  const decode = (file) =>
    decoder.decode(readFileSync(join(directory, "original", file))).replaceAll("\r\n", "\n");
  const dic = decode(original.dic);
  return {
    ...settings,
    locale,
    original,
    // The local rule parser cannot expand these files. Only literal additions are safe.
    aff: original.preserveAffix || original.tolerant ? "" : decode(original.aff),
    tolerantAff: original.tolerant ? decode(original.aff) : undefined,
    dic,
    words: entries(read("words.dic")),
    included: include && includeLanguage(include, dic),
    // Entries of the original that are wrong, or that forbid a word of ours. Few languages have any.
    removed: existsSync(join(directory, "removed.dic")) ? entries(read("removed.dic")) : [],
    tests: {
      correct: entries(read("tests/correct.txt")),
      wrong: entries(read("tests/wrong.txt")),
      typos: entries(read("tests/typos.tsv")).map((line) => line.split("\t")),
    },
  };
}

/**
 * The words and tests that a country takes over from another one with the same language, such as
 * Austria from Germany. `replace` changes the spelling: Switzerland has "ss" for every "ß".
 */
function includeLanguage({ from, replace = {} }, dic) {
  const { words, tests } = readLanguage(from);
  const spell = (text) =>
    Object.entries(replace).reduce((result, [old, now]) => result.replaceAll(old, now), text);
  const known = new Set(dic.split("\n"));
  return {
    from,
    words: [...new Set(words.map(spell))].filter((entry) => !known.has(entry)),
    tests: {
      correct: tests.correct.map(spell),
      wrong: tests.wrong.map(spell),
      typos: tests.typos.map((line) => line.map(spell)),
    },
  };
}

/**
 * Writes the dictionary with our words and returns the paths of the two files.
 *
 * The licenses want their text and a note about the changes to go along with the files.
 */
export function buildLanguage(language, directory = join(root, "dist", language.locale)) {
  const { locale, original, changed, license } = language;
  mkdirSync(directory, { recursive: true });

  const [count, ...all] = language.dic.trimEnd().split("\n");
  const lines = all.filter((line) => !language.removed.includes(line));
  // Block specific invalid splits without disabling hyphenated words in Romanian.
  const forbidden = language.forbidden ?? [];
  if (forbidden.length) {
    if (locale !== "ro_RO" || /^FORBIDDENWORD\s|^[SP]FX !\s/m.test(language.aff) || /\/[^\s]*!/u.test(language.dic)) {
      throw new Error(`Cannot reserve the ! flag for ${locale}`);
    }
    lines.push(...forbidden.map((word) => `${word}/!`));
  }
  const words = [...(language.included?.words ?? []), ...language.words];
  // Most texts have the typographic apostrophe. An original without a rule for it only accepts the
  // plain one, which is the one in its words.
  const apostrophes =
    !original.preserveAffix && !original.tolerant && !/^ICONV\s/m.test(language.aff) && [...lines, ...words].some((line) => line.includes("'"));

  const notice = [
    original.attribution ?? `This is a changed version of ${original.aff} and ${original.dic} from`,
    original.origin,
    "",
    "Authors of the changes: Sebastian Software GmbH and contributors",
    `Copyright ${changed.slice(0, 4)} Sebastian Software GmbH and contributors for their changes`,
    "https://github.com/sebastian-software/ferrolex-words",
    `Changed on ${changed}:`,
    `the encoding is UTF-8, and the word list has ${words.length + forbidden.length} more entries.`,
    ...(forbidden.length ? [`Forbidden spellings: ${forbidden.join(", ")}`] : []),
    ...(language.replacements ? ["Additional suggestion replacements: " + language.replacements.join(", ")] : []),
    ...(original.preserveAffix ? ["The original affix file is unchanged."] : []),
    ...(locale === "bn_BD" ? ["Input conversion accepts decomposed Bengali letters with nukta."] : []),
    ...(original.tolerant ? ["Use tolerant import for this dictionary."] : []),
    ...(original.source ? [`Source archive included from ${original.source}`] : []),
    ...(apostrophes ? ["A typographic apostrophe counts as a plain one."] : []),
    ...(language.removed.length > 0
      ? [`These entries of the original are left out: ${language.removed.join(", ")}`]
      : []),
    `License of the changed version: ${license}`,
    `License of the word additions (words.dic) and tests: ${language.wordLicense ?? license}`,
    "Earlier CC0 dedications and public domain material remain unaffected.",
    "",
  ];

  let affixText = (language.tolerantAff ?? language.aff).replace(/^SET .*$/m, "SET UTF-8");
  if (language.replacements) {
    const header = /^REP (\d+)$/m;
    const rows = language.replacements;
    if (!header.test(affixText) || original.preserveAffix || !rows.every(row => /^\S+ \S+$/u.test(row))) {
      throw new Error("Invalid REP overlay for " + locale);
    }
    affixText = affixText.replace(header, (_, count) =>
      ["REP " + (Number(count) + rows.length), ...rows.map(row => "REP " + row)].join("\n"));
  }
  if (locale === "bn_BD") {
    // NFC decomposes these Bengali letters, but the dictionary uses single code points.
    const conversions = "ICONV 1\nICONV য় য়";
    if (!affixText.includes(conversions)) throw new Error("Unexpected Bengali ICONV rules");
    affixText = affixText.replace(conversions, "ICONV 3\nICONV য় য়\nICONV ড় ড়\nICONV ঢ় ঢ়");
  }
  // hunspell-fi 0.2 kept the Slovak builder's suggestion rules and language.
  // Keep the numeric flags and every inflection rule from the original.
  if (locale === "fi_FI") {
    const header = /^SET UTF-8\nTRY [^\n]+\nREP 52\n(?:REP [^\n]+\n){52}FLAG num\nLANG sk_SK\n/;
    if (!header.test(affixText)) throw new Error("Unexpected hunspell-fi header");
    affixText = affixText.replace(header, "SET UTF-8\nTRY ainteskloäuvrmjhpydögbfczwxåšžq\nFLAG num\nLANG fi_FI\n");
  }
  const aff = [
    ...notice.map((line) => `# ${line}`.trimEnd()),
    affixText,
    ...(forbidden.length ? ["FORBIDDENWORD !", ""] : []),
    ...(apostrophes ? ["ICONV 1", "ICONV ’ '", ""] : []),
  ];
  const dic = [
    // Some upstream headers include a comment or a second field after the count.
    count.replace(/^\d+/, (n) => String(Number(n) + lines.length - all.length + words.length)),
    // Word lists have no comments, but the tab makes such a line an entry for "#", which never
    // matters. We only do this if the original does it as well.
    ...(lines[0].startsWith("#\t") ? notice.map((line) => `#\t${line}`) : []),
    ...lines,
    ...words,
    "",
  ];

  const paths = { aff: join(directory, `${locale}.aff`), dic: join(directory, `${locale}.dic`) };
  if ((original.preserveAffix || original.tolerant) && words.some((word) => word.includes("/"))) {
    throw new Error(`${locale} needs literal entries`);
  }
  if (original.preserveAffix) {
    copyFileSync(join(root, "languages", locale, "original", original.aff), paths.aff);
  } else {
    writeFileSync(paths.aff, aff.join("\n"));
  }
  writeFileSync(paths.dic, dic.join("\n"));
  writeFileSync(join(directory, "NOTICE.txt"), notice.join("\n"));
  const originals = join(root, "languages", locale, "original");
  for (const file of readdirSync(originals)) {
    if (file !== original.aff && file !== original.dic) {
      copyFileSync(join(originals, file), join(directory, file));
    }
  }
  const ids = license.split(/ (?:AND|OR) /);
  // The LGPL 3.0 only adds permissions to the GPL 3.0, so both texts go along.
  if (ids.includes("LGPL-3.0-or-later")) ids.push("GPL-3.0-or-later");
  if (ids.includes("LGPL-3.0-only")) ids.push("GPL-3.0-only");
  for (const id of ids) {
    // LicenseRef texts ship with the original.
    if (id.startsWith("LicenseRef-")) continue;
    // `MPL-1.1+` stands for this version or a later one.
    const text = `${id.replace(/\+$/, "")}.txt`;
    copyFileSync(join(root, "LICENSES", text), join(directory, text));
  }
  return paths;
}

/** The lines that are neither empty nor a comment. */
function entries(text) {
  return text.split(/\r?\n/).filter((line) => line !== "" && !line.startsWith("#"));
}

/** One ranking policy per locale, shared by builds, releases and measurements. */
export function copyRankingFiles(locale, directory) {
  const code = locale.slice(0, 2);
  // A reused build directory can contain a previous release's ranking files.
  for (const name of ["RANKING.md", ...["errors", "errors-v2", "freq", "pairs", "rules"].map(kind => `${code}.${kind}.tsv`)]) {
    rmSync(join(directory, name), { force: true });
  }
  const context = ["en_US", "en_GB", "de_DE", "de_AT", "es_ES", "fr_FR", "pt_PT", "pt_BR"].includes(locale);
  if (!context && !["pl_PL", "ru_RU", "tr_TR"].includes(locale)) return null;
  if (context) copyFileSync(join(root, "models", locale + ".rules.tsv"), join(directory, code + ".rules.tsv"));
  const model = code + ".errors-v2.tsv";
  const sourceModel = ["en_GB", "pt_PT", "pt_BR"].includes(locale) ? locale + ".errors-v2.tsv" : model;
  copyFileSync(join(root, "models", sourceModel), join(directory, model));
  for (const kind of context ? ["freq", "pairs"] : ["freq"]) {
    const name = `${code}.${kind}.tsv`;
    const source = join(root, "frequencies", name);
    if (locale === "de_AT" && kind === "freq") {
      const supplement = readFileSync(join(root, "frequencies", "de_AT.sittings.tsv"), "utf8");
      writeFileSync(join(directory, name), austrianTable(readFileSync(source, "utf8"), supplement));
    } else {
      copyFileSync(source, join(directory, name));
    }
  }
  copyFileSync(join(root, "models", "NOTICE.md"), join(directory, "RANKING.md"));
  return { model, context, license: ["en", "de"].includes(code) ? "CC-BY-SA-4.0" : "CC-BY-2.0-FR" };
}
