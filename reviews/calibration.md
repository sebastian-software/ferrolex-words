# Ranking calibration on previously unused examples

French, Polish, Russian, Spanish and Turkish qualify for standalone calibrated
weights. Slovak retains its earlier optional model without fresh confirmation.
The remaining 25 language models stay out of releases. Dictionary archives
do not enable any of these six pilots by default.

## What changes in the downloads

On the 510 fresh cases for the five selected languages, loading the
available pilots in the first PR revision gave 281 first and 352 top-three
hits. With the new files, those counts are 302 and 372. This comparison
uses plain ranking wherever a model was unavailable. The subset was
selected using these results, so the numbers are descriptive.

## Results before selecting pilots

We fixed the calibration using the [initial screen](catalog-pilots.md).
On **5,388 fresh cases**, it put the intended word first 155 more times
than plain ranking, with 285 wins and 130 losses. The measurements below
include models that failed the release screen. Original means the initial
synthetic model for each language, including unreleased experiments.

| Source | Cases | Plain top 1 / 3 | Original top 1 / 3 | Calibrated top 1 / 3 |
| --- | ---: | ---: | ---: | ---: |
| Additional LibreOffice | 2,896 | 2,226 / 2,605 | 1,939 / 2,470 | 2,313 / 2,647 |
| LanguageTool | 2,492 | 1,335 / 1,821 | 1,239 / 1,778 | 1,403 / 1,821 |
| Both | 5,388 | 3,561 / 4,426 | 3,178 / 4,248 | 3,716 / 4,468 |

We excluded both sides of prior examples across regional variants. The new
rows come from additional [AutoCorrect entries](https://github.com/LibreOffice/core/tree/libreoffice-25.2.0.3/extras/source/autocorr/lang)
and literal [LanguageTool examples and replacements](https://github.com/languagetool-org/languagetool/tree/405c1b59b28669ac40113db1f516e2d14543f4e4/languagetool-language-modules).
These are curated examples. They can include style choices, and Portuguese
variants can share cases. The results describe this sample, not the expected
gain for a particular user.

### Decisions by locale

Each cell shows cases followed by **plain → calibrated** hits at rank one
and in the first three. A dash means no eligible cases. Each region needs
to pass the original screen after calibration, have at least 50 fresh cases,
improve first-place hits overall on those cases and avoid both first-place
and top-three losses on each fresh source. These selection criteria were
chosen during analysis. Results on the selected subset need confirmation
on further data.

| Locale | Additional LibreOffice | LanguageTool | Decision |
| --- | --- | --- | --- |
| ar | — | 58 · 14 → 18 / 16 → 28 | Hold |
| bg_BG | — | — | Hold |
| bn_BD | — | — | Hold |
| da_DK | — | 9 · 8 → 8 / 9 → 9 | Hold |
| el_GR | — | 2 · 2 → 2 / 2 → 2 | Hold |
| es_ES | — | 168 · 91 → 96 / 117 → 123 | Calibrated |
| et_EE | — | — | Hold |
| fa_IR | 177 · 131 → 126 / 164 → 161 | 209 · 93 → 114 / 149 → 163 | Hold |
| fi_FI | — | — | Hold |
| fr_FR | — | 84 · 49 → 52 / 59 → 62 | Calibrated |
| hi_IN | — | — | Hold |
| hr_HR | — | — | Hold |
| hu_HU | — | — | Hold |
| id_ID | — | — | Hold |
| ko_KR | 95 · 68 → 66 / 79 → 82 | — | Hold |
| lb_LU | — | — | Hold |
| lt_LT | — | — | Hold |
| lv_LV | — | — | Hold |
| nb_NO | — | — | Hold |
| nl_NL | — | 207 · 135 → 145 / 168 → 181 | Hold |
| nn_NO | — | — | Hold |
| pl_PL | — | 76 · 44 → 48 / 57 → 60 | Calibrated |
| pt_BR | 647 · 503 → 511 / 580 → 580 | 20 · 17 → 17 / 18 → 17 | Hold |
| pt_PT | 734 · 553 → 570 / 624 → 649 | 20 · 18 → 15 / 18 → 18 | Hold |
| ro_RO | 1155 · 919 → 978 / 1094 → 1105 | 366 · 224 → 231 / 292 → 287 | Hold |
| ru_RU | — | 94 · 42 → 44 / 53 → 57 | Calibrated |
| sk_SK | — | — | Original pilot |
| sl_SI | — | — | Hold |
| sv_SE | — | 2 · 2 → 2 / 2 → 2 | Hold |
| tr_TR | 88 · 52 → 62 / 64 → 70 | — | Calibrated |
| uk_UA | — | 1177 · 596 → 611 / 861 → 812 | Hold |
| vi_VN | — | — | Hold |

Romanian gained 59 first places on additional AutoCorrect entries but lost
five top-three hits on LanguageTool examples. Ukrainian gained 15 first
places but lost 49 top-three hits. Both stay out of releases.

## Development trade-offs

The shared calibration adds 8 to the rank coefficient and 4 to the
frequency coefficient. We tested 96 settings on the initial AutoCorrect
screen. The winning setting raised first-place hits there from 3,005 to
3,437, compared with 3,244 plain. It traded some performance on the
synthetic and dictionary suites for better results on fresh data.

| Suite | Cases | Plain top 1 | Original top 1 | Calibrated top 1 |
| --- | ---: | ---: | ---: | ---: |
| Initial AutoCorrect | 4,321 | 3,244 | 3,005 | 3,437 |
| Dictionary tests | 1,046 | 947 | 976 | 972 |
| Synthetic | 4,087 | 3,073 | 3,797 | 3,611 |

Two full runs yielded identical weights. Python and Rust agreed on the
order of all 14,842 exported lists. See [the reproduction guide](https://github.com/sebastian-software/ferrolex/blob/34ce1ca708c4e65e76efce0901360a468bfd4c67/docs/multilingual-ranking.md#calibration-and-fresh-examples)
and [model credits](../models/NOTICE.md).
