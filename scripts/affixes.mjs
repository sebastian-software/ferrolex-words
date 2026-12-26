/** Reads the prefix and suffix rules of an affix file. */
export function readAffixes(aff) {
  const rules = new Map();
  const special = new Set();
  let onlyInCompound;
  for (const line of aff.split("\n")) {
    const [kind, flag, strip, add, condition] = line.trim().split(/\s+/);
    if (/^(COMPOUND|NOSUGGEST|FORBIDDENWORD|KEEPCASE|NEEDAFFIX|CIRCUMFIX|ONLYINCOMPOUND)/.test(kind)) {
      special.add(flag);
    }
    if (kind === "ONLYINCOMPOUND") onlyInCompound = flag;
    // The header of a group has only four parts, the rules have five.
    if ((kind !== "SFX" && kind !== "PFX") || condition === undefined) continue;
    const [text, flags = ""] = add.split("/");
    const list = rules.get(flag) ?? [];
    list.push({
      kind,
      strip: strip === "0" ? "" : strip,
      add: text === "0" ? "" : text,
      flags,
      condition: new RegExp(kind === "SFX" ? `(?:${condition})$` : `^(?:${condition})`, "u"),
    });
    rules.set(flag, list);
  }
  return { rules, special, onlyInCompound };
}

/**
 * All forms of an entry like `Computer/NS`, without compounds.
 *
 * Rules that only make parts of compounds are left out, and so are those that apply to
 * another rule. This is for people who review an entry, not for checking words.
 */
export function formsOf(entry, { rules }) {
  const [word, flags = ""] = entry.split("/");
  const forms = new Set([word]);
  for (const flag of flags) {
    for (const { kind, strip, add, flags: more, condition } of rules.get(flag) ?? []) {
      if (more !== "" || !condition.test(word)) continue;
      if (kind === "SFX" && word.endsWith(strip)) {
        forms.add(word.slice(0, word.length - strip.length) + add);
      } else if (kind === "PFX" && word.startsWith(strip)) {
        forms.add(add + word.slice(strip.length));
      }
    }
  }
  return [...forms];
}
