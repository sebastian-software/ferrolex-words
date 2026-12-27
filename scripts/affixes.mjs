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
  const patternFlags = new Set();
  const flagType = /^FLAG\s+(\S+)/m.exec(aff)?.[1];
  let combines = false;
  for (const line of aff.split("\n")) {
    const [kind, flag, strip, add, condition] = line.trim().split(/\s+/);
    if (FLAG_OPTIONS.has(kind)) options.set(kind, flag);
    if (kind === "CHECKCOMPOUNDPATTERN") {
      // `a /C1` forbids a compound of a word in -a and a word with the flag C1.
      for (const part of [flag, strip]) patternFlags.add(part?.split("/")[1]);
    }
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
      flags: splitFlags(flags, flagType),
      condition: new RegExp(kind === "SFX" ? `(?:${condition})$` : `^(?:${condition})`, "u"),
    });
    rules.set(flag, list);
  }
  return { rules, options, patternFlags, flagType };
}

/** The flags of an entry like `Computer/NS`. */
export function flagsOf(entry, { flagType }) {
  return splitFlags(entry.split("/")[1] ?? "", flagType);
}

/** Whether the affix file says what a flag means. */
export function isKnownFlag(flag, { rules, options, patternFlags }) {
  return rules.has(flag) || [...options.values()].includes(flag) || patternFlags.has(flag);
}

/** Whether an entry allows more than `formsOf` tells, such as compounds. */
export function hasOtherRules(entry, affixes) {
  const { rules, options } = affixes;
  const forCompounds = ["COMPOUNDFLAG", "COMPOUNDBEGIN", "COMPOUNDMIDDLE", "COMPOUNDEND"].map(
    (name) => options.get(name),
  );
  return flagsOf(entry, affixes).some(
    (flag) =>
      forCompounds.includes(flag) || (rules.get(flag) ?? []).some((rule) => isOther(rule, options)),
  );
}

/**
 * All forms of an entry like `Computer/NS`, without compounds.
 *
 * Rules that only make parts of compounds are left out. So are rules that apply to the result of
 * another one, such as those for "l'abeille" in French. This is for people who review an entry,
 * not for checking words.
 */
export function formsOf(entry, affixes) {
  const { rules, options } = affixes;
  const [word] = entry.split("/");
  const flags = flagsOf(entry, affixes);
  const fitting = flags
    .flatMap((flag) => rules.get(flag) ?? [])
    .filter((rule) => !isOther(rule, options) && rule.condition.test(word));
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

/**
 * An affix file can say with `FLAG` how it writes flags. Without it, each character is one.
 * If a flag of two characters has lost one, the rest is kept, so that the check can report it.
 */
function splitFlags(flags, type) {
  if (type === "long") return flags.match(/..?/gu) ?? [];
  if (type === "num") return flags.split(",").filter(Boolean);
  return [...flags];
}

/**
 * Whether a rule makes no word that stands on its own.
 *
 * A flag that only allows a form in compounds, such as `COMPOUNDBEGIN`, says nothing about the
 * form itself: the plural "zalen" in Dutch is a word and can also begin a compound.
 */
function isOther({ flags, add }, options) {
  const inPartsOnly = ["FORBIDDENWORD", "NEEDAFFIX", "ONLYINCOMPOUND"].map((name) =>
    options.get(name),
  );
  return (
    add.startsWith("-") || add.endsWith("-") || flags.some((flag) => inPartsOnly.includes(flag))
  );
}

function withSuffix(word, { strip, add }) {
  return word.slice(0, word.length - strip.length) + add;
}

function withPrefix(word, { strip, add }) {
  return add + word.slice(strip.length);
}
