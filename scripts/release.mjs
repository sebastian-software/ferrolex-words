import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { buildLanguage, readLanguage, wantedLocales } from "./languages.mjs";

// Also pinned in ferrolex's crates/ferrolex-dictionaries/src/sources.rs.
const germanSources = {
  "igerman98-20161207.tar.bz2": "17296f03c5fea62d76ecc530ebe80f6adc430278f58d472dc1842d71612960a8",
  "frami-20170108.tar.bz2": "3efd84ea2cc684bf9ff443c32db2677e3309b707726068443006c36440383501",
};
const koreanSources = {
  "hunspell-dict-ko-0.7.94.tar.gz": "8c80596ad51084485d3377138618d84133305f8b14dd8add03e7cd51a4974c7f",
};
const sha256 = (data) => createHash("sha256").update(data).digest("hex");
const output = "dist/release";
mkdirSync("dist", { recursive: true });
mkdirSync(".cache", { recursive: true });
const staging = mkdtempSync(".cache/release-");
try {
  const packages = join(staging, "packages");
  mkdirSync(packages);
  const files = [];
  const frequencies = [];
  const pairs = [];
  for (const locale of new Set(wantedLocales().sort())) {
    const language = readLanguage(locale);
    const directory = join(staging, locale);
    buildLanguage(language, directory);
    const words = [...(language.included?.words ?? []), ...language.words];
    writeFileSync(join(directory, "words.dic"), words.join("\n") + "\n");
    copyFileSync(`languages/${locale}/language.json`, join(directory, "language.json"));

    if (locale.startsWith("de_") || locale === "ko_KR") {
      const korean = locale === "ko_KR";
      const sources = korean ? koreanSources : germanSources;
      const sourceLocale = korean ? "ko_KR" : "de_DE";
      for (const [name, hash] of Object.entries(sources)) {
        const path = join(".cache", name);
        if (!existsSync(path)) {
          const url = `https://assets.ferrolex.dev/dictionaries/${sourceLocale}/${hash.slice(0, 16)}/${name}`;
          const download = join(staging, name);
          execFileSync("curl", ["-fsSL", "--retry", "3", url, "-o", download]);
          if (sha256(readFileSync(download)) !== hash) throw new Error(`Invalid download: ${url}`);
          renameSync(download, path);
        }
        if (sha256(readFileSync(path)) !== hash) throw new Error(`Invalid source archive: ${path}`);
        copyFileSync(path, join(directory, name));
      }
    }
    if (["en_US", "de_DE", "de_AT"].includes(locale)) {
      const code = locale.slice(0, 2);
      for (const kind of ["errors", "errors-v2"]) {
        const name = `${code}.${kind}.tsv`;
        copyFileSync(join("models", name), join(directory, name));
      }
      copyFileSync(`frequencies/${code}.freq.tsv`, join(directory, code + ".freq.tsv"));
      copyFileSync(`frequencies/${code}.pairs.tsv`, join(directory, code + ".pairs.tsv"));
      copyFileSync("models/NOTICE.md", join(directory, "RANKING.md"));
    }
    const name = locale + ".zip";
    const path = join(packages, name);
    execFileSync("python3", ["scripts/archive.py", directory, path]);
    const data = readFileSync(path);
    files.push({ name, size: data.length, sha256: sha256(data), license: language.license });
  }
  const models = [];
  for (const code of ["de", "en"]) {
    if (!files.some((file) => ["de_AT.zip", "de_DE.zip", "en_US.zip"].includes(file.name) && file.name.startsWith(code))) continue;
    for (const kind of ["errors", "errors-v2"]) {
      const name = `${code}.${kind}.tsv`;
      const data = readFileSync(join("models", name));
      writeFileSync(join(packages, name), data);
      models.push({ name, size: data.length, sha256: sha256(data), license: "CC-BY-SA-4.0" });
    }
  }
  if (models.length) copyFileSync("models/NOTICE.md", join(packages, "RANKING.md"));
  for (const language of ["de", "en", "es", "fr", "it"]) {
    if (!files.some((file) => file.name.startsWith(language + "_"))) continue;
    if (["en", "de"].includes(language)) {
      const name = language + ".pairs.tsv";
      const data = readFileSync(join("frequencies", name));
      writeFileSync(join(packages, name), data);
      pairs.push({ name, size: data.length, sha256: sha256(data), license: "CC-BY-2.0-FR" });
    }
    const name = language + ".freq.tsv";
    const data = readFileSync(join("frequencies", name));
    writeFileSync(join(packages, name), data);
    frequencies.push({ name, size: data.length, sha256: sha256(data), license: "CC-BY-2.0-FR" });
  }
  writeFileSync(join(packages, "manifest.json"), JSON.stringify({ files, frequencies, pairs, models }, null, 2) + "\n");
  rmSync(output, { recursive: true, force: true });
  renameSync(packages, output);
} finally {
  rmSync(staging, { recursive: true, force: true });
}
