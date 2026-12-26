# Ferrolex words

Spelling dictionaries for [ferrolex](https://github.com/sebastian-software/ferrolex) and other
programs that read Hunspell files, brought up to date.

Many free dictionaries are good, but old. The German one that LibreOffice includes is from 2017:
it does not know "Lockdown", "Chatbot", or "gendern". This repository keeps such a dictionary as
it is and adds the words that it lacks.

| Language | Original                                                                           | Its last word update |
| -------- | ---------------------------------------------------------------------------------- | -------------------- |
| `de_DE`  | [igerman98 with the additions of Franz Michael Baumann ("frami")][de], LibreOffice | 2017                 |
| `en_US`  | [SCOWL][en]                                                                        | 2026                 |
| `es_ES`  | [RLA-ES][es], also in LibreOffice                                                  | 2025                 |
| `fr_FR`  | ["Dictionnaire classique" by Olivier R.][fr], also in LibreOffice                  | 2025                 |
| `it_IT`  | ["Dizionario italiano"][it] of Firefox, based on the one in LibreOffice            | 2026                 |

[de]: https://github.com/LibreOffice/dictionaries/tree/f2ff99058268502bdcf4cad25c1ca2935ad8aa7d/de
[en]: https://github.com/en-wl/wordlist/releases/tag/rel-2026.02.25
[es]: https://github.com/sbosio/rla-es/releases/tag/v2.9
[fr]: https://grammalecte.net/
[it]: https://github.com/flodolo/dizionario-it/releases/tag/5.2.0

## What is in a language

```text
languages/de_DE/
  language.json     where the original comes from, and its license
  original/         the original files, never changed
  words.dic         our words
  tests/            words that must be right or wrong, and typos with their correction
```

`pnpm build` puts the original and our words together and writes `dist/de_DE/de_DE.aff` and
`dist/de_DE/de_DE.dic` in UTF-8, with the notices of the original next to them.

## Where our words come from

- The inflected forms come from the [lexemes of Wikidata](https://www.wikidata.org/wiki/Wikidata:Lexicographical_data),
  which are in the public domain (CC0).
- Word frequencies and recent Wikipedia articles showed which of these words people use. We only
  counted words there and copied nothing.
- Other words were written for this repository, most of them by an AI model. In French these are
  nearly all, because the original already has the frequent words of Wikidata.

An AI model selected every word, other models read the whole list, and the tests below ran. No
native speaker has read all of it yet, so [reports of wrong words](https://github.com/sebastian-software/ferrolex-words/issues)
are welcome.

A word is left out if it looks like a typo of a much more frequent one. For example, German
`matchen` is missing because it would hide the typo in "wir _matchen_ das".

## Commands

You need Node.js 24 or later and pnpm.

```sh
pnpm install
pnpm check          # build the dictionaries and run all tests
pnpm check de_DE    # the same for one language
pnpm forms de_DE    # print all forms of our words
pnpm build          # write the dictionaries to dist
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to add a word.

## License

Our words are in the public domain (CC0-1.0). Each original keeps its license, which also applies
to the dictionary that `pnpm build` makes from it. See [LICENSE.md](LICENSE.md).
