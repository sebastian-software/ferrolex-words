# Ferrolex words

Spelling dictionaries for [ferrolex](https://github.com/sebastian-software/ferrolex) and other
programs that read Hunspell files, brought up to date.

Many free dictionaries are good, but old. The German one that LibreOffice includes is from 2017:
it does not know "Lockdown", "Chatbot", or "gendern". This repository keeps such a dictionary as
it is and adds the words that it lacks.

| Language | Original                                                                           | Its last word update |
| -------- | ---------------------------------------------------------------------------------- | -------------------- |
| `ar`  | [Arabic](languages/ar/README.md), LibreOffice | unknown |
| `bg_BG`  | [Bulgarian](languages/bg_BG/README.md), LibreOffice | unknown |
| `bn_BD`  | [Bengali](languages/bn_BD/README.md), LibreOffice | unknown |
| `cs_CZ`  | [Czech](languages/cs_CZ/README.md), Miroslav Pošta, LibreOffice | 2021 |
| `da_DK`  | [Danish](languages/da_DK/README.md), LibreOffice | unknown |
| `de_AT`  | The Austrian edition of the one for `de_DE`                                        | 2017                 |
| `de_CH`  | The Swiss edition of the one for `de_DE`                                           | 2017                 |
| `de_DE`  | [igerman98 with the additions of Franz Michael Baumann ("frami")][de], LibreOffice | 2017                 |
| `el_GR`  | [Greek](languages/el_GR/README.md), LibreOffice | unknown |
| `en_GB`  | [English dictionaries by Marco A.G. Pinto][gb], also in LibreOffice                | 2026                 |
| `en_US`  | [SCOWL][en]                                                                        | 2026                 |
| `es_ES`  | [RLA-ES][es], also in LibreOffice                                                  | 2025                 |
| `et_EE`  | [Estonian](languages/et_EE/README.md), LibreOffice | 2004 |
| `fa_IR`  | [Persian](languages/fa_IR/README.md), LibreOffice | unknown |
| `fi_FI`  | [Finnish](languages/fi_FI/README.md), Filip Ginter, hunspell-fi 0.2 | 2023 |
| `fr_FR`  | ["Dictionnaire classique" by Olivier R.][fr], also in LibreOffice                  | 2025                 |
| `hi_IN`  | [Hindi](languages/hi_IN/README.md), LibreOffice | unknown |
| `hr_HR`  | [Croatian](languages/hr_HR/README.md), LibreOffice | 2018 |
| `hu_HU`  | [Hungarian](languages/hu_HU/README.md), LibreOffice | unknown |
| `id_ID`  | [Indonesian](languages/id_ID/README.md), LibreOffice | unknown |
| `it_IT`  | ["Dizionario italiano"][it] of Firefox, based on the one in LibreOffice            | 2026                 |
| `ko_KR`  | [Korean](languages/ko_KR/README.md), LibreOffice | unknown |
| `lb_LU`  | [Luxembourgish](languages/lb_LU/README.md), Michel Weimerskirch and Sandra Souza Morais | 2023 |
| `lt_LT`  | [Lithuanian](languages/lt_LT/README.md), LibreOffice | 2020 |
| `lv_LV`  | [Latvian](languages/lv_LV/README.md), LibreOffice | 2020 |
| `nb_NO`  | [Norwegian Bokmål](languages/nb_NO/README.md), Lars Bungum, LibreOffice | 2026 |
| `nl_NL`  | [OpenTaal][nl], also in LibreOffice                                                | 2023                 |
| `nn_NO`  | [Norwegian Nynorsk](languages/nn_NO/README.md), Lars Bungum, LibreOffice | 2026 |
| `pl_PL`  | [sjp.pl][pl], also in LibreOffice                                                  | 2026                 |
| `pt_BR`  | ["Corretor Ortográfico"][pt] of Firefox                                            | 2025                 |
| `pt_PT`  | [European Portuguese](languages/pt_PT/README.md), LibreOffice | unknown |
| `ro_RO`  | [Romanian](languages/ro_RO/README.md), LibreOffice | unknown |
| `ru_RU`  | [Russian](languages/ru_RU/README.md), LibreOffice | unknown |
| `sk_SK`  | [Slovak](languages/sk_SK/README.md), sk-spell, LibreOffice | 2024 |
| `sl_SI`  | [Slovenian](languages/sl_SI/README.md), LibreOffice | unknown |
| `sv_SE`  | [Swedish](languages/sv_SE/README.md), SALDO’s morphology, Språkbanken | 2017 |
| `tr_TR`  | [Turkish](languages/tr_TR/README.md), Turkish Data Depository, LibreOffice | 2023 |
| `uk_UA`  | [Ukrainian](languages/uk_UA/README.md), LibreOffice | unknown |
| `vi_VN`  | [Vietnamese](languages/vi_VN/README.md), LibreOffice | unknown |

[de]: https://github.com/LibreOffice/dictionaries/tree/f2ff99058268502bdcf4cad25c1ca2935ad8aa7d/de
[en]: https://github.com/en-wl/wordlist/releases/tag/rel-2026.02.25
[gb]: https://github.com/marcoagpinto/aoo-mozilla-en-dict/releases/tag/2026.09.01
[es]: https://github.com/sbosio/rla-es/releases/tag/v2.9
[fr]: https://grammalecte.net/
[it]: https://github.com/flodolo/dizionario-it/releases/tag/5.2.0
[nl]: https://github.com/OpenTaal/opentaal-hunspell/tree/1c22bc3d61b2735afee5f27a3499b7026cfcf661
[pl]: https://sjp.pl/sl/ort/
[pt]: https://addons.mozilla.org/firefox/addon/corretor/

## Release files

Each [release](https://github.com/sebastian-software/ferrolex-words/releases) uses one version for all languages.
Pin a tag and read `manifest.json`. Each entry in `files` gives the ZIP name, size in bytes,
SHA-256 and dictionary license. Reuse an earlier download if its checksum matches.

Each ZIP contains the built pair, notices, license texts, upstream details in `language.json`,
and our additions in `words.dic` under the word list license in `NOTICE.txt`. That file includes inherited entries in local
spelling and has no count line. All three German ZIPs include the igerman98 and frami sources.
The Korean ZIP includes the matching hunspell-dict-ko source archive.
Use tolerant import for Bengali. Hungarian keeps the original affix bytes intact.
Both dictionaries accept only literal additions in this build.

## What is in a language

```text
languages/de_DE/
  README.md         what we add, with typical examples
  language.json     where the original comes from, and its license
  original/         upstream files or a reproducible conversion (Swedish)
  words.dic         our words
  removed.dic       only if needed: entries of the original that we leave out
  tests/            words that must be right or wrong, and typos with their correction
```

Austria and Switzerland take over our German words, so their `words.dic` only has what is special there. For
Switzerland, the build writes "ss" for every "ß".

`pnpm build` puts the original and our words together and writes `dist/de_DE/de_DE.aff` and
`dist/de_DE/de_DE.dic` in UTF-8, with the notices of the original next to them.

## What was missing

The gaps are similar in every language:

| Kind                                | Examples                                                                      |
| ----------------------------------- | ----------------------------------------------------------------------------- |
| Things and events of the last years | German "Lockdown", French "vélotafeur", Italian "overtourism"                 |
| Internet and computers              | English "chatbot", Dutch "datingapps", Spanish "ciberseguridad"               |
| Everyday words                      | German "Lavalampe", Spanish "calabacín", Portuguese "almoxarife"              |
| Regular forms of known words        | German "runterladen", Spanish "recordándole", Dutch "gestreamde"              |
| Compounds and words with a prefix   | German "Cloudanbieter", Dutch "appgebruiker", Portuguese "hora-aula"          |
| Science and medicine                | English "phosphorylate", Dutch "trombocyt", Polish "trombocytemia"            |
| Colloquial and vulgar words         | German "Tussi", English "shitstorm", Spanish "tocapelotas"                    |
| Society and politics                | German "gendern", French "LGBTphobie", Portuguese "gordofobia"                |
| Names and abbreviations             | German "DSGVO", French "iPhone", Polish "George'a"                            |
| Parts of borrowed expressions       | Italian "call" and "center", because a spell checker looks at each word alone |

Some words are missing on purpose:

- **Words that look like a typo of a much more frequent one.** German "matchen" would hide the typo in
  "wir _matchen_ das", and Italian "vlog" one in "blog".
- **Misspellings**, even common ones, and spellings or words of another country, such as "colour" in
  `en_US` or "autocarro" in `pt_BR`.

Whether a word is polite does not matter. If people use it and spell it that way, it belongs in the
dictionary, also if it is vulgar, an insult, or a political catchword. Most dictionaries have a flag
for words that are correct but never suggested. Strongly vulgar words of ours have it, so nobody
gets one as a correction for a typo. The Spanish, Italian, and Polish originals do not have this flag.

See the [language directories](languages) for examples and notes on each dictionary.

## Where our words come from

- The inflected forms come from the [lexemes of Wikidata](https://www.wikidata.org/wiki/Wikidata:Lexicographical_data),
  which are in the public domain (CC0).
- Word frequencies and recent Wikipedia articles showed which of these words people use. We only
  counted words there and copied nothing.
- Other words were written for this repository, most of them by an AI model. In French, Italian,
  Dutch, Polish, and Portuguese these are nearly all, because the originals already have the frequent words of Wikidata.

Native speakers can [review part of a list](https://github.com/sebastian-software/ferrolex-words/issues/18)
or [help with Arabic, Indonesian, Korean, Persian, or Vietnamese](https://github.com/sebastian-software/ferrolex-words/issues/19).
See the [review instructions](CONTRIBUTING.md#review-a-language).

## Commands

You need Node.js 24 or later and pnpm.

```sh
pnpm install
pnpm check          # build the dictionaries and run all tests
pnpm check de_DE    # the same for one language
pnpm quality        # compare each original with its updated build
pnpm forms de_DE    # print all forms of our words
pnpm build          # write the dictionaries to dist
pnpm typos de_DE    # list possible hidden typos for review (requires uv)
pnpm package        # build release ZIPs and manifest.json (requires Python 3 and curl)
```

`pnpm quality fi_FI et_EE` limits the comparison to selected locales. The
[quality report](reviews/quality-2026-12-29.md) explains the counts and their limits.

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to add a word.

## License

Sebastian Software GmbH and contributors maintain the additions. Each language’s additions
and tests follow the license of its original word list. Earlier CC0 dedications remain in effect.
See [LICENSE.md](LICENSE.md) for the terms of each dictionary.

## Optional word frequencies

Releases include separate tables for German, English, Spanish, French and Italian
(`de.freq.tsv`, `en.freq.tsv`, `es.freq.tsv`, `fr.freq.tsv` and `it.freq.tsv`).
The `frequencies` array in `manifest.json` records their sizes and SHA-256 digests.
Each table covers a language across regions. These are counts from example sentences,
so regional vocabulary, specialized terms and compounds can be underrepresented.
A missing word says nothing about spelling validity.

Each UTF-8 table starts with `# ferrolex-frequency-v1` and the language code.
Keep all comment lines with the data for attribution. Other lines give one token,
a tab and its occurrence count. We normalize curly apostrophes, apply NFC and
lowercase, retain internal apostrophes and omit tokens seen only once.

To refresh, download the [Tatoeba detailed exports](https://tatoeba.org/en/downloads)
as `.cache/<code>.bz2` using deu, eng, spa, fra and ita. To refresh just the three
Romance languages, run `python3 scripts/frequencies.py .cache es fr it`. For all five, run
`python3 scripts/frequencies.py .cache` from the repository root. The source URLs
are rolling exports. Compare the source hashes and Unicode versions in the headers
when reproducing a snapshot. Packaging uses the checked-in tables offline.

For a separate ranking experiment, run
`node scripts/frequency-cases.mjs > .cache/frequent.tsv` with Node 24 and uv.
It selects 100 common accepted words per Romance language from wordfreq 3.1.1,
excludes existing typo pairs and introduces a swap, deletion or duplication.
The sample favors frequent targets by design. Keep it separate from the
regression scores. The release includes neither wordfreq nor these cases.

The 21 locales introduced in v0.3.0 now have 307 regression pairs, up from 55.
The additional 12 per locale use the same three edits on accepted test words,
with grapheme boundaries preserved. They test recovery from synthetic mistakes.
They do not estimate how often people make those mistakes.

## Learned spelling models

The en_US, de_DE and de_AT archives include the matching language's
`*.errors.tsv`, `*.freq.tsv` and `RANKING.md`. Keep them next to the affix
and dictionary files to enable ranking in compatible Ferrolex versions.
The release also offers the weights separately with sizes and SHA-256
digests in the manifest's `models` array. See [training and credits](models/NOTICE.md).
