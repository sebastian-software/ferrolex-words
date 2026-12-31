// Isolate the two ranking stages in ferrolex 0.8.0 without editing release inputs.
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { SpellChecker } from "@ferrolex/node";
import { buildLanguage, copyRankingFiles, readLanguage } from "./languages.mjs";

const extra = process.argv[2]
  ? readFileSync(process.argv[2], "utf8").split(/\r?\n/).map(line => line.split("\t"))
  : [];
console.log("locale\tinput\ttarget\twinner\ttargetCount\twinnerCount\tplain\tprior\tpackaged\tnoLog\tnoRare\tneither\tflat");
for (const locale of ["de_AT", "de_DE", "en_US"]) {
  const dir = mkdtempSync(join(tmpdir(), "ferrolex-ranking-"));
  try {
    measure(locale, dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function measure(locale, dir) {
  const language = readLanguage(locale);
  const local = [...language.tests.typos, ...(language.included?.tests.typos ?? [])];
  const blind = extra.filter(([id]) => id === locale).map(([, typo, target]) => [typo, target]);
  if (process.argv[2] && (blind.length !== 360 || blind.some(([typo, target]) => !typo || !target))) {
    throw new Error("Expected 360 synthetic pairs for " + locale);
  }
  const cases = [...local, ...blind];
  const { aff, dic } = buildLanguage(language, dir);
  function run(label) {
    const checker = SpellChecker.fromHunspell(aff, dic);
    const results = cases.map(([typo, target]) => {
      const { suggestions } = checker.suggest(typo, { timeLimitMs: Infinity });
      return { rank: suggestions.indexOf(target) + 1, winner: suggestions[0] };
    });
    const first = rows => rows.filter(row => row.rank === 1).length;
    console.error(locale, label, first(results.slice(0, local.length)), blind.length ? first(results.slice(local.length)) : "-");
    return results;
  }
  const plain = run("plain");
  const { model } = copyRankingFiles(locale, dir);
  const packaged = run("packaged");
  const modelPath = join(dir, model);
  const [header, weights, ...edits] = readFileSync(modelPath, "utf8").split("\n");
  const freqPath = join(dir, locale.slice(0, 2) + ".freq.tsv");
  const freq = readFileSync(freqPath, "utf8");
  const counts = new Map(freq.split("\n").filter(line => !line.startsWith("#")).map(line => line.split("\t")));
  // A dominant reciprocal-rank coefficient preserves the incoming shortlist order,
  // even with the German repeated-key bonus. No learned edits in this control.
  writeFileSync(modelPath, [header, [10000, ...Array(12).fill(0)].join("\t"), ""].join("\n"));
  const prior = run("prior");
  function omit(label, ...indices) {
    const fields = weights.split("\t");
    for (const index of indices) fields[index] = "0";
    writeFileSync(modelPath, [header, fields.join("\t"), ...edits].join("\n"));
    return run(label);
  }
  const noLog = omit("noLog", 1);
  const noRare = omit("noRare", 5);
  const neither = omit("neither", 1, 5);
  // Keep the vocabulary and the seen/unseen distinction in the first stage.
  writeFileSync(freqPath, freq.replace(/^(?!#)([^\t\n]+)\t\d+$/gm, "$1\t2"));
  const flat = run("flat");
  const count = word => counts.get(word.toLowerCase()) ?? "-";
  local.forEach(([typo, target], i) => {
    const { winner, rank } = packaged[i];
    if (plain[i].rank !== 1 || rank === 1) return;
    const ranks = [plain, prior, packaged, noLog, noRare, neither, flat].map(rows => rows[i].rank);
    console.log([locale, typo, target, winner, count(target), count(winner), ...ranks].join("\t"));
  });
}
