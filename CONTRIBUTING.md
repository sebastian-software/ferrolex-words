# Contributing

## Add a word

1. Find out which forms the word has. In a Hunspell dictionary, an entry is a word with flags,
   and each flag stands for a rule in the affix file (`original/*.aff`). `Tablet/Sm` is "Tablet"
   and "Tablets".
2. Add the entry to `languages/<locale>/words.dic`. The list is sorted; `pnpm check` tells you
   where an entry belongs.
3. Run `pnpm forms <locale>` and look for your word. All of its forms must be right.
4. Add a form to `tests/correct.txt`, and a likely misspelling with its correction to
   `tests/typos.tsv`.
5. Run `pnpm check`.

Common flags for German:

| Flag   | Forms                                      | Example                          |
| ------ | ------------------------------------------ | -------------------------------- |
| `S`    | -s                                         | `Podcast/Sm`                     |
| `N`    | -n                                         | `Wärmepumpe/Nm`                  |
| `E`    | -e                                         | `Femizid/EPSTm`                  |
| `P`    | -en                                        | `Inzidenz/Pm`                    |
| `T`    | -es                                        | `Femizid/EPSTm`                  |
| `F`    | -in, -innen, and the same with a large I   | `Gamer/FNSm`                     |
| `A`    | the endings of an adjective or participle  | `gestreamt/A`                    |
| `C`    | comparative and superlative                | `trashig/AC`                     |
| `DIXY` | the forms of a regular verb                | `streamen/DIXY`                  |
| `m`    | in lower case after a hyphen: -tablet      | almost all nouns                 |
| `ij`   | the first part of a compound               | `Cloud/ijm` for "Cloudanbieter"  |
| `moz`  | the last part of a compound, in lower case | `tablet/Smoz` for "Firmentablet" |

Common flags for English: `S` for the plural or -s, `M` for 's, `D` for -ed, `G` for -ing. English
rules never double a consonant, so "hashtagged" is an entry of its own.

Common flags for Spanish:

| Flag     | Forms                                                         | Example                                        |
| -------- | ------------------------------------------------------------- | ---------------------------------------------- |
| `S`      | the plural, also with a change such as z to c or a new accent | `tuit/S`, `exjuez/S` for "exjueces"            |
| `G`      | the feminine, singular and plural                             | `virólogo/GS` for "viróloga"                   |
| `RED`    | a regular verb with its participle                            | `teletrabajar/RED`                             |
| `IRD`    | the same with a change in the stem                            | `superpoblar/IRDÀ` for "superpuebla"           |
| `À`      | the infinitive with -lo, -la, -los, -las                      | `hackear/REDÀ` for "hackearlo"                 |
| `Ä`      | the gerund with -lo, -la, -los, -las                          | `geolocalizar/REDÀÄ` for "geolocalizándolo"    |
| `Â`, `Æ` | the infinitive and the gerund with -le, -les                  | `recordar/ÂÆ` for "recordarle", "recordándole" |
| `Á`      | the infinitive with -me, -te, -nos, -os                       | `trolear/REDÀÁ` for "trolearme"                |

The plural of many borrowed words does not follow the rule, so "routers" and "bitcoins" are entries of
their own. So are commands such as "olvídame": their flags would also add "publicadlo", which looks like
a typo of "publicado".

## Which words belong here

- Words that people use in ordinary texts and that dictionaries of the language accept, or would
  accept.
- No misspellings, even if they are common, and no spelling of another country: "colour" does not
  belong in `en_US`.
- No word that looks like a typo of a much more frequent one.
- Names only if they are known far beyond their field.

Do not copy words from a dictionary or website unless its content is in the public domain. By
contributing, you agree to put your words under CC0-1.0.

## Change an original

The files in `original` are exact copies. If a word in there is wrong, tell its authors. To take a
newer version, replace the files and update `language.json`. `pnpm check` then reports the entries
of ours that the new version already has.

## Add a language

Copy the layout of an existing language. The license of the original must allow changes, and all of
its notices go to `original`.

## Pull requests

Titles follow [Conventional Commits](https://www.conventionalcommits.org), for example
`feat(de_DE): add words about energy`. Everything in this repository apart from the dictionaries
is in US English.
