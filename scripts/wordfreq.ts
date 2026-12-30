// Read only the pinned data files. No third-party code runs from the archive.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { decode } from "@msgpack/msgpack";

const archive = ".cache/wordfreq-3.1.1.tar.gz";
const url =
  "https://files.pythonhosted.org/packages/4c/cd/9581ff0ea2c581012d0caae4bba024f3ff6b46e030a55ddec1ce545e2caf/wordfreq-3.1.1.tar.gz";
let entries: Set<string> | undefined;
function verify(path: string) {
  if (
    createHash("sha256").update(readFileSync(path)).digest("hex") !==
    "7943098975f25c2a70e1151ee5a62083b14a5f86f6cc5703cc9526f716ceb408"
  )
    throw new Error("Unexpected wordfreq snapshot");
}

export function buckets(code: string): string[][] {
  if (!entries) {
    mkdirSync(".cache", { recursive: true });
    if (!existsSync(archive)) {
      const part = archive + "." + process.pid;
      execFileSync("curl", ["-fsSL", "--retry", "3", url, "-o", part]);
      verify(part);
      renameSync(part, archive);
    }
    verify(archive);
    entries = new Set(
      execFileSync("tar", ["tzf", archive], { encoding: "utf8" }).split("\n"),
    );
  }
  for (const size of ["large", "small"]) {
    const name =
      "wordfreq-3.1.1/wordfreq/data/" + size + "_" + code + ".msgpack.gz";
    if (!entries.has(name)) continue;
    const data = execFileSync("tar", ["xOzf", archive, name], {
      maxBuffer: 64 * 1024 ** 2,
    });
    const [header, ...bins] = decode(gunzipSync(data)) as [
      { format: string; version: number },
      ...string[][],
    ];
    if (header.format !== "cB" || header.version !== 1)
      throw new Error("Invalid wordfreq data");
    return bins;
  }
  return [];
}

export function tokens(code: string, words: Iterable<string>, limit = 5000) {
  const seen = new Set<string>();
  for (let word of words) {
    word = word.normalize();
    if (code === "el") word = word.replace(/σ$/, "ς");
    if (/^\p{L}[\p{L}\p{M}]{2,}$/u.test(word)) seen.add(word);
    if (seen.size >= limit) break;
  }
  return [...seen];
}

export function frequencies(code: string) {
  const result: Record<string, number> = Object.create(null);
  buckets(code).forEach((words, i) => {
    const frequency = 10 ** (-i / 100);
    for (const word of words) result[word] = frequency;
  });
  return result;
}
