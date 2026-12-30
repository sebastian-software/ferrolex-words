# Ferrolex words

Spelling dictionaries for [ferrolex](https://github.com/sebastian-software/ferrolex) and other
programs that read Hunspell files, brought up to date.

[**Download v0.5.0**](https://github.com/sebastian-software/ferrolex-words/releases/tag/v0.5.0)
· [Files and checksums](https://github.com/sebastian-software/ferrolex-words/releases/download/v0.5.0/manifest.json)
· [Quality by locale](#quality-by-locale) · [Word frequencies](#optional-word-frequencies)

Version 0.5.0 includes **39 dictionaries**, five frequency tables and
German and English ranking models with context data. The current branch
extends [word and pair counts](reviews/multilingual-ranking.md) to all
35 language codes and adds standalone pilot models for Italian, Czech, French, Polish, Russian, Slovak, Spanish and Turkish.

Many free dictionaries are good, but old. The German one that LibreOffice includes is from 2017:
it does not know "Lockdown", "Chatbot", or "gendern". This repository keeps such a dictionary as
it is and adds the words that it lacks.

## Dictionary sources

The year records the latest upstream vocabulary change we could date. Our own
additions are tracked separately in each directory. An unknown date means we
could not verify the year. For example, the Estonian source dates to 2004
even though the package includes words added in 2026.

| Language | Original                                                                           | Its last word update |
| -------- | ---------------------------------------------------------------------------------- | -------------------- |
| [`ar`](languages/ar/README.md) | Arabic, LibreOffice | unknown |
| [`bg_BG`](languages/bg_BG/README.md) | Bulgarian, LibreOffice | unknown |
| [`bn_BD`](languages/bn_BD/README.md) | Bengali, LibreOffice | unknown |
| [`cs_CZ`](languages/cs_CZ/README.md) | Czech, Miroslav Pošta, LibreOffice | 2021 |
| [`da_DK`](languages/da_DK/README.md) | Danish, LibreOffice | unknown |
| [`de_AT`](languages/de_AT/README.md) | The Austrian edition of the one for `de_DE`                                        | 2017                 |
| [`de_CH`](languages/de_CH/README.md) | The Swiss edition of the one for `de_DE`                                           | 2017                 |
| [`de_DE`](languages/de_DE/README.md) | [igerman98 with the additions of Franz Michael Baumann ("frami")][de], LibreOffice | 2017                 |
| [`el_GR`](languages/el_GR/README.md) | Greek, LibreOffice | unknown |
| [`en_GB`](languages/en_GB/README.md) | [English dictionaries by Marco A.G. Pinto][gb], also in LibreOffice                | 2026                 |
| [`en_US`](languages/en_US/README.md) | [SCOWL][en]                                                                        | 2026                 |
| [`es_ES`](languages/es_ES/README.md) | [RLA-ES][es], also in LibreOffice                                                  | 2025                 |
| [`et_EE`](languages/et_EE/README.md) | Estonian, LibreOffice | 2004 |
| [`fa_IR`](languages/fa_IR/README.md) | Persian, LibreOffice | unknown |
| [`fi_FI`](languages/fi_FI/README.md) | Finnish, Filip Ginter, hunspell-fi 0.2 | 2023 |
| [`fr_FR`](languages/fr_FR/README.md) | ["Dictionnaire classique" by Olivier R.][fr], also in LibreOffice                  | 2025                 |
| [`hi_IN`](languages/hi_IN/README.md) | Hindi, LibreOffice | unknown |
| [`hr_HR`](languages/hr_HR/README.md) | Croatian, LibreOffice | 2018 |
| [`hu_HU`](languages/hu_HU/README.md) | Hungarian, LibreOffice | unknown |
| [`id_ID`](languages/id_ID/README.md) | Indonesian, LibreOffice | unknown |
| [`it_IT`](languages/it_IT/README.md) | ["Dizionario italiano"][it] of Firefox, based on the one in LibreOffice            | 2026                 |
| [`ko_KR`](languages/ko_KR/README.md) | Korean, LibreOffice | unknown |
| [`lb_LU`](languages/lb_LU/README.md) | Luxembourgish, Michel Weimerskirch and Sandra Souza Morais | 2023 |
| [`lt_LT`](languages/lt_LT/README.md) | Lithuanian, LibreOffice | 2020 |
| [`lv_LV`](languages/lv_LV/README.md) | Latvian, LibreOffice | 2020 |
| [`nb_NO`](languages/nb_NO/README.md) | Norwegian Bokmål, Lars Bungum, LibreOffice | 2026 |
| [`nl_NL`](languages/nl_NL/README.md) | [OpenTaal][nl], also in LibreOffice                                                | 2023                 |
| [`nn_NO`](languages/nn_NO/README.md) | Norwegian Nynorsk, Lars Bungum, LibreOffice | 2026 |
| [`pl_PL`](languages/pl_PL/README.md) | [sjp.pl][pl], also in LibreOffice                                                  | 2026                 |
| [`pt_BR`](languages/pt_BR/README.md) | ["Corretor Ortográfico"][pt] of Firefox                                            | 2025                 |
| [`pt_PT`](languages/pt_PT/README.md) | European Portuguese, LibreOffice | unknown |
| [`ro_RO`](languages/ro_RO/README.md) | Romanian, LibreOffice | unknown |
| [`ru_RU`](languages/ru_RU/README.md) | Russian, LibreOffice | unknown |
| [`sk_SK`](languages/sk_SK/README.md) | Slovak, sk-spell, LibreOffice | 2024 |
| [`sl_SI`](languages/sl_SI/README.md) | Slovenian, LibreOffice | unknown |
| [`sv_SE`](languages/sv_SE/README.md) | Swedish, SALDO’s morphology, Språkbanken | 2017 |
| [`tr_TR`](languages/tr_TR/README.md) | Turkish, Turkish Data Depository, LibreOffice | 2023 |
| [`uk_UA`](languages/uk_UA/README.md) | Ukrainian, LibreOffice | unknown |
| [`vi_VN`](languages/vi_VN/README.md) | Vietnamese, LibreOffice | unknown |

[de]: https://github.com/LibreOffice/dictionaries/tree/f2ff99058268502bdcf4cad25c1ca2935ad8aa7d/de
[en]: https://github.com/en-wl/wordlist/releases/tag/rel-2026.02.25
[gb]: https://github.com/marcoagpinto/aoo-mozilla-en-dict/releases/tag/2026.09.01
[es]: https://github.com/sbosio/rla-es/releases/tag/v2.9
[fr]: https://grammalecte.net/
[it]: https://github.com/flodolo/dizionario-it/releases/tag/5.2.0
[nl]: https://github.com/OpenTaal/opentaal-hunspell/tree/ad0351b7c1a862f05d88131046a054f1cc84944a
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

## Quality by locale

The table below uses the frozen v0.4.0 fixtures. See the [fixture review](reviews/catalog-fixtures.md)
for the revised cases and their scores.

We ran `@ferrolex/node` **0.7.0** on all 39 dictionary pairs without optional
ranking files. Compared with 0.5.0 on the same 1,827 typos, first-place hits
rose from **1,624 to 1,693** (88.9% to 92.7%). The target appeared anywhere
in the list 39 more times. See the [per-locale comparison](reviews/ferrolex-0.7.0.md)
for both versions and the separate measurements with ranking data.

We checked the v0.4.0 dictionaries in three ways. Each answers a different question.

- **Spelling.** The dictionaries accepted all 4,897 expected spellings and rejected
  all 3,017 errors in the test sets. The counts include typo pairs and their targets.
  We count distinct spellings once per locale. Regional variants share some tests.
- **Common words.** For 35 locales we checked 5,000 tokens each from wordfreq 3.1.1.
  The original dictionaries recognized 166,828 of 175,000 tokens. The packages
  recognized 167,082, gaining 254 and losing none. A dash means no sample was
  available. Names, tokenization and regional usage affect these counts. We used
  some of the same words to find gaps, so this sample cannot measure accuracy
  on unseen writing.
- **Corrections.** On 1,827 typo pairs, ferrolex ranked the intended correction
  first 1,693 times and native Hunspell 1,682 times. The target appeared anywhere
  in their lists 1,802 and 1,786 times respectively. Ferrolex led on first place
  in 11 locales, Hunspell in six, with 22 ties. No ferrolex search hit the 250 ms limit.

**How to read the table.** Valid and invalid count test cases. Common words shows
recognition before and after our changes. The last two columns count first-place
hits out of the same typo pairs. A score of 2 out of 2 tells us very little about
everyday use. The 21 locales added in v0.3.0 have 307 pairs, including 252 synthetic
swaps, deletions and duplications at grapheme boundaries.

| Locale | Valid | Invalid | Common words / 5,000 | Typos | ferrolex first | Hunspell first |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `ar` | 19 | 16 | 4887 → 4887 | 14 | 10 | 10 |
| `bg_BG` | 45 | 20 | 4848 → 4854 | 16 | 14 | 14 |
| `bn_BD` | 22 | 16 | 4681 → 4769 | 14 | 7 | 7 |
| `cs_CZ` | 8 | 5 | 4930 → 4930 | 3 | 3 | 3 |
| `da_DK` | 8 | 16 | 4933 → 4933 | 14 | 11 | 11 |
| `de_AT` | 500 | 320 | 4791 → 4812 | 173 | 160 | 161 |
| `de_CH` | 510 | 328 | 4859 → 4880 | 174 | 165 | 164 |
| `de_DE` | 327 | 224 | 4791 → 4812 | 123 | 116 | 116 |
| `el_GR` | 15 | 16 | 4702 → 4702 | 14 | 14 | 14 |
| `en_GB` | 213 | 129 | 4950 → 4955 | 66 | 63 | 63 |
| `en_US` | 225 | 149 | 4959 → 4963 | 91 | 91 | 90 |
| `es_ES` | 347 | 184 | 4874 → 4886 | 123 | 114 | 113 |
| `et_EE` | 81 | 20 | — | 16 | 16 | 15 |
| `fa_IR` | 13 | 14 | 4550 → 4551 | 13 | 9 | 10 |
| `fi_FI` | 50 | 20 | 4860 → 4865 | 16 | 15 | 12 |
| `fr_FR` | 400 | 242 | 4943 → 4943 | 131 | 126 | 125 |
| `hi_IN` | 25 | 16 | 4752 → 4766 | 14 | 7 | 7 |
| `hr_HR` | 34 | 20 | — | 16 | 14 | 14 |
| `hu_HU` | 10 | 16 | 4780 → 4780 | 14 | 14 | 14 |
| `id_ID` | 11 | 16 | 4387 → 4390 | 14 | 12 | 13 |
| `it_IT` | 382 | 236 | 4858 → 4887 | 151 | 148 | 147 |
| `ko_KR` | 39 | 16 | 3892 → 3893 | 14 | 10 | 8 |
| `lb_LU` | 4 | 4 | — | 2 | 1 | 1 |
| `lt_LT` | 43 | 20 | 4931 → 4931 | 16 | 13 | 14 |
| `lv_LV` | 25 | 20 | 4913 → 4913 | 16 | 13 | 13 |
| `nb_NO` | 8 | 4 | 4873 → 4874 | 2 | 2 | 2 |
| `nl_NL` | 440 | 308 | 4924 → 4924 | 181 | 164 | 159 |
| `nn_NO` | 4 | 4 | — | 2 | 1 | 1 |
| `pl_PL` | 498 | 247 | 4929 → 4932 | 131 | 124 | 123 |
| `pt_BR` | 324 | 228 | 4951 → 4951 | 147 | 145 | 146 |
| `pt_PT` | 21 | 16 | 4737 → 4737 | 14 | 10 | 10 |
| `ro_RO` | 31 | 18 | 4865 → 4865 | 14 | 12 | 14 |
| `ru_RU` | 34 | 16 | 4936 → 4936 | 14 | 12 | 12 |
| `sk_SK` | 9 | 5 | 4914 → 4914 | 3 | 3 | 3 |
| `sl_SI` | 42 | 20 | 4946 → 4946 | 16 | 13 | 12 |
| `sv_SE` | 63 | 24 | 4881 → 4881 | 14 | 14 | 14 |
| `tr_TR` | 27 | 12 | 4843 → 4847 | 3 | 3 | 3 |
| `uk_UA` | 10 | 16 | 4880 → 4881 | 14 | 13 | 13 |
| `vi_VN` | 30 | 16 | 3078 → 3092 | 14 | 11 | 11 |

### Reproducing the results

Run `pnpm quality` for the spelling tests and `pnpm quality --frequent` for
common words (requires uv). The [sampling notes](reviews/quality-2026-12-29.md)
describe normalization and capitalization. That report records the earlier test set.

The ferrolex column uses the default 250 ms budget. No search on a built
dictionary timed out. The [native Hunspell comparison](https://github.com/sebastian-software/ferrolex/blob/03d7cc80036f4eb4817ba513de69bd7b89abc979/docs/catalog-quality.md)
uses [5c3bd546](https://github.com/hunspell/hunspell/commit/5c3bd54650936e0546b843f0d99be7fe8033a3a8).
We retained those scores because the pairs and test inputs are unchanged.

### With the ranking files

The current source tree adds ranking files to three archives after v0.4.0.
On those 387 cases the intended correction appeared in 385 lists instead of
381, but ranked first 343 times instead of 367. Across all 39 locales this
gives **1,669 first** and **1,806 anywhere**. These regression cases target
known vocabulary gaps. The result may differ on naturally occurring errors.

Run `pnpm quality --bundled de_AT de_DE en_US` to compare the plain
`updated` rows with the `bundled` rows. Version 0.7.0 reads the original
`*.errors.tsv` and `*.freq.tsv` files. It does not use `*.errors-v2.tsv`.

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
pnpm quality --bundled  # also score packages with ranking data
pnpm forms de_DE    # print all forms of our words
pnpm build          # write the dictionaries to dist
pnpm typos de_DE    # list possible hidden typos for review (requires uv)
pnpm package        # build release ZIPs and manifest.json (requires Python 3 and curl)
```

`pnpm quality fi_FI et_EE` limits the comparison to selected locales. The
[quality table](#quality-by-locale) explains the counts and their limits.

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to add a word.

## License

Sebastian Software GmbH and contributors maintain the additions. Each language’s additions
and tests follow the license of its original word list. Earlier CC0 dedications remain in effect.
See [LICENSE.md](LICENSE.md) for the terms of each dictionary.

## Optional word frequencies

The current build produces one `<language>.freq.tsv` and one
`<language>.pairs.tsv` for each of the 35 language codes. Regional variants
share counts. The manifest records file sizes and SHA-256 digests under
`frequencies` and `pairs`. The [coverage report](reviews/multilingual-ranking.md)
lists table sizes and ranking results for all 39 dictionaries.

Tatoeba example sentences can underrepresent regional vocabulary, specialized terms
and compounds. A missing word says nothing about spelling validity.

The [ranking experiment](https://github.com/sebastian-software/ferrolex/blob/03d7cc80036f4eb4817ba513de69bd7b89abc979/docs/catalog-quality.md#frequency-ranking)
left the default order unchanged. Across Spanish, French and Italian, reordering
by frequency reduced first-place hits from 388 to 382 out of 405 regression cases.
On 300 synthetic errors in common words, hits rose from 239 to 278. That sample
favors frequent targets. We still need observed errors from everyday writing.

Each UTF-8 table starts with `# ferrolex-frequency-v1` and the language code.
Keep all comment lines with the data for attribution. Other lines give one token,
a tab and its occurrence count. We normalize curly apostrophes, apply NFC and
lowercase, retain internal apostrophes and omit tokens seen only once.

For contextual ranking, each `*.pairs.tsv` contains ordered pairs
from the same exports. Each file starts with `# ferrolex-pairs-v1` and the
language code. Keep the comment lines for attribution. Each remaining line
contains the left token, right token and raw count, separated by tabs.
Only whitespace may separate the tokens within a sentence. We keep pairs
seen at least three times and sort by the two normalized tokens.

Applications can load the tables on demand. Use zero for missing pairs.
Check the effect on your own text before enabling context, since raw counts
depend on the corpus size and domain.

To refresh, download the [Tatoeba detailed exports](https://tatoeba.org/en/downloads)
as `.cache/<code>.bz2` using the three-letter codes in [the generator](scripts/frequencies.py).
Run `python3 scripts/frequencies.py .cache es fr it` for a subset or
`python3 scripts/frequencies.py .cache` for the whole catalog. The source URLs
are rolling exports. Compare the source hashes and Unicode versions in the headers
when reproducing a snapshot. Packaging uses the checked-in tables offline.

For a separate ranking experiment, run
`node scripts/frequency-cases.mjs > .cache/frequent.tsv` with Node 24 and uv.
It selects 100 common accepted words per Romance language from wordfreq 3.1.1,
excludes existing typo pairs and introduces a swap, deletion or duplication.
The sample favors frequent targets by design. Keep it separate from the
regression scores. The release includes neither wordfreq nor these cases.

## Learned spelling models

The en_US, de_DE and de_AT archives include the matching language's
`*.errors.tsv`, `*.errors-v2.tsv`, `*.freq.tsv`, `*.pairs.tsv` and `RANKING.md`. Keep them next to the affix
and dictionary files to enable ranking in compatible Ferrolex versions.
The release also offers the weights separately with sizes and SHA-256
digests in the manifest's `models` array. See [training and credits](models/NOTICE.md).

Version 2 also scores shared prefixes, suffixes and vowel replacements.
Older readers can continue using the original weights in the same archive.

Italian and Czech v2 models are separate downloads. To try one with
[ferrolex's multilingual ranker](https://github.com/sebastian-software/ferrolex/pull/397),
place the matching `*.errors-v2.tsv` and `*.freq.tsv` beside the dictionary.
The [independent tests](reviews/multilingual-ranking.md) explain why these
weights are excluded from dictionary archives.

### Synthetic pilots

[French, Polish, Russian, Spanish and Turkish](reviews/calibration.md) passed
a second screen on previously unused examples. Slovak retains its original
[experimental weights](reviews/catalog-pilots.md) because no new eligible
examples were available. All six models are separate downloads. No dictionary
ZIP enables these models by default.

To try a pilot, place the matching files beside the dictionary. For example,
use `es.errors-v2.tsv` and `es.freq.tsv` with `es_ES.aff` and `es_ES.dic`.
Use a [Ferrolex build with synthetic pilot support](https://github.com/sebastian-software/ferrolex/pull/402).
Keep the frequency headers and [model credits](models/NOTICE.md). The pilots
only reorder existing suggestions and ignore context pairs.
