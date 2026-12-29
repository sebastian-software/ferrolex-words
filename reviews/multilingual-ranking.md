# Word counts and ranking across the catalog

Each row shows distinct words seen at least twice and adjacent pairs seen
at least three times in the same Tatoeba export. Regions share their language
table. The two score columns give top 1 / 3 / 10 hits from plain suggestions
and the frequency heuristic on the same candidates. German regional suites
include the shared German cases. The 1,827 cases are regression checks and
do not represent usage prevalence.

| Locale | Words | Pairs | Cases | Plain | Frequency |
| --- | ---: | ---: | ---: | ---: | ---: |
| ar | 19,224 | 11,443 | 14 | 10 / 13 / 13 | 10 / 13 / 13 |
| bg_BG | 7,329 | 6,915 | 16 | 14 / 16 / 16 | 14 / 16 / 16 |
| bn_BD | 7,779 | 3,762 | 14 | 7 / 10 / 11 | 8 / 10 / 11 |
| cs_CZ | 18,267 | 20,364 | 3 | 3 / 3 / 3 | 3 / 3 / 3 |
| da_DK | 12,587 | 20,832 | 14 | 11 / 13 / 14 | 14 / 14 / 14 |
| de_AT | 66,505 | 205,412 | 173 | 160 / 169 / 169 | 156 / 168 / 169 |
| de_CH | 66,505 | 205,412 | 174 | 165 / 171 / 171 | 162 / 171 / 171 |
| de_DE | 66,505 | 205,412 | 123 | 116 / 121 / 121 | 114 / 121 / 121 |
| el_GR | 10,349 | 12,323 | 14 | 14 / 14 / 14 | 14 / 14 / 14 |
| en_GB | 54,437 | 339,441 | 66 | 63 / 64 / 64 | 62 / 64 / 64 |
| en_US | 54,437 | 339,441 | 91 | 91 / 91 / 91 | 91 / 91 / 91 |
| es_ES | 47,800 | 123,784 | 123 | 114 / 119 / 120 | 110 / 120 / 120 |
| et_EE | 2,477 | 976 | 16 | 16 / 16 / 16 | 16 / 16 / 16 |
| fa_IR | 9,851 | 10,602 | 13 | 9 / 10 / 12 | 9 / 11 / 12 |
| fi_FI | 35,917 | 33,386 | 16 | 15 / 15 / 16 | 13 / 15 / 16 |
| fr_FR | 54,347 | 175,890 | 131 | 126 / 131 / 131 | 125 / 131 / 131 |
| hi_IN | 3,989 | 5,598 | 14 | 7 / 10 / 11 | 8 / 9 / 11 |
| hr_HR | 2,968 | 1,297 | 16 | 14 / 15 / 15 | 14 / 15 / 15 |
| hu_HU | 75,630 | 96,280 | 14 | 14 / 14 / 14 | 14 / 14 / 14 |
| id_ID | 6,019 | 7,600 | 14 | 12 / 13 / 14 | 12 / 14 / 14 |
| it_IT | 50,731 | 183,042 | 151 | 148 / 149 / 150 | 147 / 149 / 150 |
| ko_KR | 6,679 | 1,559 | 14 | 10 / 11 / 14 | 10 / 11 / 14 |
| lb_LU | 498 | 215 | 2 | 1 / 2 / 2 | 1 / 2 / 2 |
| lt_LT | 29,372 | 34,458 | 16 | 13 / 15 / 16 | 14 / 15 / 16 |
| lv_LV | 7,757 | 4,100 | 16 | 13 / 14 / 16 | 13 / 14 / 16 |
| nb_NO | 5,191 | 6,231 | 2 | 2 / 2 / 2 | 2 / 2 / 2 |
| nl_NL | 21,140 | 53,558 | 181 | 164 / 176 / 178 | 166 / 176 / 178 |
| nn_NO | 3,206 | 3,341 | 2 | 1 / 2 / 2 | 1 / 2 / 2 |
| pl_PL | 28,194 | 31,965 | 131 | 124 / 131 / 131 | 124 / 131 / 131 |
| pt_BR | 43,089 | 125,524 | 147 | 145 / 147 / 147 | 144 / 147 / 147 |
| pt_PT | 43,089 | 125,524 | 14 | 10 / 13 / 14 | 10 / 14 / 14 |
| ro_RO | 11,373 | 13,497 | 14 | 12 / 14 / 14 | 13 / 14 / 14 |
| ru_RU | 98,306 | 241,346 | 14 | 12 / 14 / 14 | 13 / 14 / 14 |
| sk_SK | 9,721 | 7,201 | 3 | 3 / 3 / 3 | 3 / 3 / 3 |
| sl_SI | 1,830 | 509 | 16 | 13 / 15 / 16 | 13 / 15 / 16 |
| sv_SE | 10,002 | 15,413 | 14 | 14 / 14 / 14 | 14 / 14 / 14 |
| tr_TR | 84,753 | 149,178 | 3 | 3 / 3 / 3 | 3 / 3 / 3 |
| uk_UA | 25,508 | 37,111 | 14 | 13 / 14 / 14 | 14 / 14 / 14 |
| vi_VN | 3,457 | 15,441 | 14 | 11 / 12 / 12 | 12 / 12 / 12 |
| **Total** | | | **1,827** | **1,693 / 1,779 / 1,798** | **1,686 / 1,782 / 1,798** |

Frequency alone loses seven first places. These results cover the plain
dictionary files without bundled models. To repeat the run, put the .aff
and .dic files in a single directory. Prefix each non-comment typo row
with its locale and a tab, including de_DE cases under de_AT and de_CH.
Run the companion ferrolex example with those files.

```sh
cargo run --release -p ferrolex-hunspell --example frequency_rank -- target/dictionaries ../ferrolex-words/frequencies target/cases.tsv
```

## Italian and Czech pilots

The v2 models trained on MERLIN learner writing improved first-place hits
in five-fold evaluation grouped by target. Italian rose from 592 to 740
out of 979 and Czech from 1,633 to 2,029 out of 2,620. Adding discounted
pair counts yielded 747 and 2,038 respectively.

On the separate dictionary regression cases, Italian fell from 148 to 142
first places out of 151. Czech stayed at three out of three. Both weights
remain optional until we have stronger evidence on independent writing.

[Training, evaluation and reproduction commands](https://github.com/sebastian-software/ferrolex/blob/3d00a6ec29d881e085502f33b28f50bd9feccd4c/docs/multilingual-ranking.md).
