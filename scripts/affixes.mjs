/** The options that give a single flag a meaning of its own. */
const FLAG_OPTIONS = new Set([
  "CIRCUMFIX",
  "COMPOUNDBEGIN",
  "COMPOUNDEND",
  "COMPOUNDFLAG",
  "COMPOUNDFORBIDFLAG",
  "COMPOUNDMIDDLE",
  "COMPOUNDPERMITFLAG",
  "COMPOUNDROOT",
  "FORBIDDENWORD",
  "KEEPCASE",
  "NEEDAFFIX",
  "NOSUGGEST",
  "ONLYINCOMPOUND",
]);

/** Reads the prefix and suffix rules of an affix file, and the flags with a meaning of their own. */
export function readAffixes(aff) {
  const rules = new Map();
  const options = new Map();
  let combines = false;
  for (const line of aff.split("\n")) {
    const [kind, flag, strip, add, condition] = line.trim().split(/\s+/);
    if (FLAG_OPTIONS.has(kind)) options.set(kind, flag);
    if (kind !== "SFX" && kind !== "PFX") continue;
    // The header of a group has only four parts, the rules have five.
    if (condition === undefined) {
      combines = strip === "Y";
      continue;
    }
    const [text, flags = ""] = add.split("/");
    const list = rules.get(flag) ?? [];
    list.push({
      kind,
      combines,
      strip: strip === "0" ? "" : strip,
      add: text === "0" ? "" : text,
      flags,
      condition: new RegExp(kind === "SFX" ? `(?:${condition})$` : `^(?:${condition})`, "u"),
    });
    rules.set(flag, list);
  }
  return { rules, options };
}

/** Whether the affix file says what a flag means. */
export function isKnownFlag(flag, { rules, options }) {
  return rules.has(flag) || [...options.values()].includes(flag);
}

/** Whether an entry has rules that `formsOf` leaves out, such as those for compounds. */
export function hasOtherRules(entry, { rules }) {
  return flagsOf(entry).some((flag) => (rules.get(flag) ?? []).some(isOther));
}

/**
 * All forms of an entry like `Computer/NS`, without compounds.
 *
 * Rules that only make parts of compounds are left out, and so are those that apply to
 * another rule. This is for people who review an entry, not for checking words.
 */
export function formsOf(entry, { rules, options }) {
  const [word] = entry.split("/");
  const flags = flagsOf(entry);
  const fitting = flags
    .flatMap((flag) => rules.get(flag) ?? [])
    .filter((rule) => !isOther(rule) && rule.condition.test(word));
  const suffixes = fitting.filter(({ kind, strip }) => kind === "SFX" && word.endsWith(strip));
  const prefixes = fitting.filter(({ kind, strip }) => kind === "PFX" && word.startsWith(strip));

  const forms = new Set(flags.includes(options.get("NEEDAFFIX")) ? [] : [word]);
  for (const suffix of suffixes) forms.add(withSuffix(word, suffix));
  for (const prefix of prefixes) {
    forms.add(withPrefix(word, prefix));
    for (const suffix of suffixes) {
      if (prefix.combines && suffix.combines) {
        forms.add(withPrefix(withSuffix(word, suffix), prefix));
      }
    }
  }
  return [...forms];
}

/** The flags of an entry. */
function flagsOf(entry) {
  return [...(entry.split("/")[1] ?? "")];
}

function isOther({ flags, add }) {
  return flags !== "" || add.startsWith("-");
}

function withSuffix(word, { strip, add }) {
  return word.slice(0, word.length - strip.length) + add;
}

function withPrefix(word, { strip, add }) {
  return add + word.slice(strip.length);
}
