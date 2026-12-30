// Stream the pinned SALDOM LexicalEntry records, retaining single words only.
import { createHash } from "node:crypto";
import { createReadStream, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SaxesParser } from "saxes";
import { compare } from "../../scripts/frequencies.ts";

const directory = import.meta.dirname;
const { original } = JSON.parse(
  readFileSync(join(directory, "language.json"), "utf8"),
);
const words = new Set<string>();
const hash = createHash("sha256");
const parser = new SaxesParser();
let form: Map<string, string> | undefined;
parser.on("opentag", ({ name, attributes }) => {
  if (name === "WordForm") form = new Map();
  if (name === "feat" && form) form.set(attributes.att, attributes.val);
});
parser.on("closetag", ({ name }) => {
  if (name !== "WordForm" || !form) return;
  const tag = form.get("msd"),
    word = form.get("writtenForm");
  form = undefined;
  if (!tag) throw new Error("Missing morphological tag");
  if (tag.includes(":") || ["c", "ci", "cm", "sms"].includes(tag)) return;
  if (!word) throw new Error("Missing word");
  if (/^\p{L}+(?:-\p{L}+)*$/u.test(word)) words.add(word);
});
for await (const chunk of createReadStream(process.argv[2], {
  encoding: "utf8",
})) {
  hash.update(chunk);
  parser.write(chunk);
}
parser.close();
if (hash.digest("hex") !== original.sha256 || !words.size)
  throw new Error("Unexpected SALDOM snapshot");
writeFileSync(
  join(directory, "original", original.dic),
  [words.size, ...[...words].sort(compare)].join("\n") + "\n",
);
