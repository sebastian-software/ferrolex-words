// Article snapshots stay in the local cache. Publish counts and source links only.
import { parse, type DefaultTreeAdapterMap } from "parse5";
import { readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";

type Node = DefaultTreeAdapterMap["node"];
const skipped = new Set([
  "table",
  "nav",
  "footer",
  "aside",
  "figure",
  "sup",
  "style",
  "script",
  "math",
  "svg",
  "noscript",
]);

export function paragraphs(html: string) {
  const result: string[] = [];
  function walk(node: Node, inside = false): string {
    if ("value" in node) return inside ? node.value : "";
    if (!("childNodes" in node)) return "";
    if ("tagName" in node) {
      if (skipped.has(node.tagName)) return " ";
      const classes =
        node.attrs.find((a) => a.name === "class")?.value.split(/\s+/) ?? [];
      if (
        classes.some((c) =>
          [
            "navbox",
            "metadata",
            "mw-editsection",
            "reflist",
            "noprint",
          ].includes(c),
        )
      )
        return " ";
      inside ||= classes.includes("mw-parser-output");
      if (inside && node.tagName === "p") {
        result.push(node.childNodes.map((n) => walk(n, true)).join(""));
        return "";
      }
    }
    return node.childNodes.map((n) => walk(n, inside)).join("");
  }
  walk(parse(html));
  return result.join("\n").normalize().replace(/\s+/gu, " ").trim();
}

export const sources: Record<string, number> = {
  de_DE: 273413705,
  en_US: 1393658225,
  es_ES: 176817991,
  fr_FR: 242552816,
  it_IT: 153570284,
  nl_NL: 72330482,
  pl_PL: 81548056,
  pt_BR: 73032270,
  ru_RU: 156476870,
  sv_SE: 60019638,
};
export function article(locale: string) {
  const code = locale.slice(0, 2);
  const revision = sources[locale];
  if (!revision) throw new Error("No article snapshot for " + locale);
  const url =
    "https://" + code + ".wikipedia.org/w/index.php?oldid=" + revision;
  mkdirSync(".cache/articles", { recursive: true });
  const file = ".cache/articles/" + code + "-" + revision + ".html";
  const html = existsSync(file)
    ? readFileSync(file, "utf8")
    : execFileSync("curl", ["-fsSL", "--retry", "3", url], {
        encoding: "utf8",
        maxBuffer: 10_000_000,
      });
  if (Number(html.match(/"wgRevisionId":(\d+)/)?.[1]) !== revision)
    throw new Error("Unexpected article revision: " + url);
  const text = paragraphs(html);
  const words = text.match(/\p{L}[\p{L}\p{M}]{2,}/gu) ?? [];
  if (words.length < 100)
    throw new Error("Insufficient article text for " + locale);
  if (!existsSync(file)) writeFileSync(file, html);
  return {
    words,
    url,
    digest: createHash("sha256").update(text).digest("hex"),
  };
}
