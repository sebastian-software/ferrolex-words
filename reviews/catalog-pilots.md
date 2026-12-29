# Initial screen of 31 synthetic spelling models

These are the initial results before [calibration and additional evaluation](calibration.md).

Polish, Slovak and Turkish qualify for separate downloads. Across their
731 eligible LibreOffice AutoCorrect entries, the correct first suggestion
rose from 477 to 525. The Slovak and Turkish dictionary suites have only
three cases each. These results warrant a trial, not default activation.

Across all 32 locales, the models improved dictionary first-place hits from
947 to 976 out of 1,046 and synthetic hits from 3,073 to 3,797 out of 4,087.
On the external screen they fell from 3,244 to 3,005 out of 4,321. For
example, Persian gained three dictionary hits but lost 106 external hits.
The initial screen withheld 28 models.

## Per-locale results

Each cell gives **cases · plain → model**. The first table shows correct
first suggestions and the second shows targets among the first three.
A dash means no eligible external sample. Portuguese uses one shared model.
The two regional rows report its training size only once.

### First suggestion

| Locale | Training lists used | Dictionary | Synthetic | AutoCorrect | Decision |
| --- | ---: | ---: | ---: | ---: | --- |
| ar | 292 | 14 · 10 → 12 | 96 · 53 → 81 | — | hold |
| bg_BG | 528 | 16 · 14 → 13 | 136 · 106 → 133 | 7 · 6 → 6 | hold |
| bn_BD | 297 | 14 · 7 → 10 | 136 · 60 → 93 | — | hold |
| da_DK | 466 | 14 · 11 → 14 | 137 · 117 → 133 | 257 · 202 → 182 | hold |
| el_GR | 421 | 14 · 14 → 14 | 130 · 119 → 128 | — | hold |
| es_ES | 499 | 123 · 114 → 112 | 137 · 114 → 132 | 348 · 278 → 290 | hold |
| et_EE | 391 | 16 · 16 → 16 | 111 · 79 → 106 | — | hold |
| fa_IR | 399 | 13 · 9 → 12 | 134 · 85 → 122 | 289 · 215 → 109 | hold |
| fi_FI | 516 | 16 · 15 → 13 | 154 · 132 → 149 | — | hold |
| fr_FR | 361 | 131 · 126 → 124 | 137 · 99 → 112 | 208 · 193 → 176 | hold |
| hi_IN | 375 | 14 · 7 → 10 | 112 · 63 → 94 | — | hold |
| hr_HR | 514 | 16 · 14 → 14 | 130 · 88 → 126 | — | hold |
| hu_HU | 520 | 14 · 14 → 14 | 135 · 110 → 131 | 139 · 111 → 103 | hold |
| id_ID | 473 | 14 · 12 → 13 | 131 · 104 → 123 | — | hold |
| ko_KR | 135 | 14 · 10 → 12 | 95 · 14 → 40 | 68 · 44 → 25 | hold |
| lb_LU | 159 | 2 · 1 → 2 | 51 · 40 → 51 | 322 · 262 → 240 | hold |
| lt_LT | 526 | 16 · 13 → 13 | 140 · 121 → 137 | 50 · 46 → 43 | hold |
| lv_LV | 517 | 16 · 13 → 15 | 133 · 115 → 130 | — | hold |
| nb_NO | 505 | 2 · 2 → 2 | 137 · 106 → 125 | — | hold |
| nl_NL | 307 | 181 · 164 → 175 | 137 · 113 → 134 | 81 · 73 → 67 | hold |
| nn_NO | 486 | 2 · 1 → 1 | 128 · 96 → 124 | — | hold |
| pl_PL | 544 | 131 · 124 → 127 | 127 · 97 → 122 | 253 · 180 → 195 | pilot |
| pt_BR | 1043 | 147 · 145 → 139 | 133 · 102 → 122 | 362 · 252 → 240 | hold |
| pt_PT | shared | 14 · 10 → 13 | 127 · 105 → 120 | 388 · 269 → 273 | hold |
| ro_RO | 507 | 14 · 12 → 14 | 132 · 100 → 126 | 385 · 301 → 265 | hold |
| ru_RU | 536 | 14 · 12 → 13 | 130 · 114 → 128 | 186 · 178 → 180 | hold |
| sk_SK | 472 | 3 · 3 → 3 | 145 · 113 → 141 | 118 · 90 → 104 | pilot |
| sl_SI | 492 | 16 · 13 → 14 | 136 · 97 → 133 | 283 · 225 → 193 | hold |
| sv_SE | 500 | 14 · 14 → 13 | 136 · 111 → 129 | 82 · 69 → 69 | hold |
| tr_TR | 513 | 3 · 3 → 3 | 136 · 95 → 133 | 360 · 207 → 226 | pilot |
| uk_UA | 511 | 14 · 13 → 13 | 151 · 134 → 149 | — | hold |
| vi_VN | 330 | 14 · 11 → 13 | 97 · 71 → 90 | 135 · 43 → 19 | hold |

### First three suggestions

| Locale | Training lists used | Dictionary | Synthetic | AutoCorrect | Decision |
| --- | ---: | ---: | ---: | ---: | --- |
| ar | 292 | 14 · 13 → 13 | 96 · 70 → 81 | — | hold |
| bg_BG | 528 | 16 · 16 → 16 | 136 · 130 → 136 | 7 · 6 → 7 | hold |
| bn_BD | 297 | 14 · 10 → 11 | 136 · 83 → 96 | — | hold |
| da_DK | 466 | 14 · 13 → 14 | 137 · 126 → 135 | 257 · 229 → 212 | hold |
| el_GR | 421 | 14 · 14 → 14 | 130 · 128 → 130 | — | hold |
| es_ES | 499 | 123 · 119 → 120 | 137 · 129 → 137 | 348 · 318 → 326 | hold |
| et_EE | 391 | 16 · 16 → 16 | 111 · 92 → 110 | — | hold |
| fa_IR | 399 | 13 · 10 → 13 | 134 · 117 → 134 | 289 · 266 → 199 | hold |
| fi_FI | 516 | 16 · 15 → 16 | 154 · 149 → 154 | — | hold |
| fr_FR | 361 | 131 · 131 → 129 | 137 · 116 → 121 | 208 · 205 → 203 | hold |
| hi_IN | 375 | 14 · 10 → 11 | 112 · 79 → 97 | — | hold |
| hr_HR | 514 | 16 · 15 → 15 | 130 · 99 → 129 | — | hold |
| hu_HU | 520 | 14 · 14 → 14 | 135 · 124 → 135 | 139 · 125 → 128 | hold |
| id_ID | 473 | 14 · 13 → 14 | 131 · 121 → 130 | — | hold |
| ko_KR | 135 | 14 · 11 → 14 | 95 · 31 → 40 | 68 · 56 → 50 | hold |
| lb_LU | 159 | 2 · 2 → 2 | 51 · 48 → 51 | 322 · 299 → 297 | hold |
| lt_LT | 526 | 16 · 15 → 15 | 140 · 134 → 140 | 50 · 49 → 50 | hold |
| lv_LV | 517 | 16 · 14 → 16 | 133 · 123 → 132 | — | hold |
| nb_NO | 505 | 2 · 2 → 2 | 137 · 115 → 134 | — | hold |
| nl_NL | 307 | 181 · 176 → 177 | 137 · 127 → 135 | 81 · 80 → 76 | hold |
| nn_NO | 486 | 2 · 2 → 2 | 128 · 113 → 128 | — | hold |
| pl_PL | 544 | 131 · 131 → 131 | 127 · 117 → 127 | 253 · 221 → 230 | pilot |
| pt_BR | 1043 | 147 · 147 → 145 | 133 · 128 → 129 | 362 · 306 → 303 | hold |
| pt_PT | shared | 14 · 13 → 14 | 127 · 119 → 125 | 388 · 315 → 319 | hold |
| ro_RO | 507 | 14 · 14 → 14 | 132 · 117 → 132 | 385 · 362 → 349 | hold |
| ru_RU | 536 | 14 · 14 → 14 | 130 · 127 → 130 | 186 · 184 → 183 | hold |
| sk_SK | 472 | 3 · 3 → 3 | 145 · 132 → 144 | 118 · 110 → 111 | pilot |
| sl_SI | 492 | 16 · 15 → 15 | 136 · 115 → 136 | 283 · 271 → 254 | hold |
| sv_SE | 500 | 14 · 14 → 14 | 136 · 123 → 136 | 82 · 79 → 77 | hold |
| tr_TR | 513 | 3 · 3 → 3 | 136 · 123 → 136 | 360 · 266 → 282 | pilot |
| uk_UA | 511 | 14 · 14 → 14 | 151 · 146 → 151 | — | hold |
| vi_VN | 330 | 14 · 12 → 13 | 97 · 81 → 94 | 135 · 56 → 38 | hold |

## Method and limitations

We generated edits of frequent Tatoeba words and trained only on targets
outside the synthetic holdout. Both sides of the dictionary tests were
excluded across regions. We retained only rejected inputs with accepted
targets. Missing suggestions count as misses. Python and Rust returned
identical candidate orders on all 9,454 evaluation rows.

For a pilot, every locale must improve first-place hits on at least 100
eligible [LibreOffice AutoCorrect](https://github.com/LibreOffice/core/tree/libreoffice-25.2.0.3/extras/source/autocorr/lang)
entries. Neither first-place nor top-three hits may drop on any suite.
The entries include editorial substitutions, and the synthetic sample
favors words with frequency counts. We chose the screening rule after
exploring the results. It does not measure typical user accuracy.

The external lists are evaluation inputs only. We found no matching list
in the pinned snapshot for Arabic, Bengali, Estonian, Hindi, Indonesian,
Latvian, Norwegian Bokmål, Norwegian Nynorsk or Ukrainian. Greek, Finnish
and Croatian provided no eligible probes under this filter. The
[GitHub Typo Corpus](https://github.com/mhagiwara/github-typo-corpus#terms)
retains per-repository terms and was excluded from training.

See [the reproducible experiment](https://github.com/sebastian-software/ferrolex/blob/4befa2fcf1afec1f734980241839425e77b26a03/docs/multilingual-ranking.md#synthetic-screening-across-the-remaining-31-languages)
and [model licenses](../models/NOTICE.md).
