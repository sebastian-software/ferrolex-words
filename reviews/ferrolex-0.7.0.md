# Dictionary quality with ferrolex 0.7.0

On December 29, 2026, we compared the Node bindings on the same dictionary
pairs and regression cases from ferrolex-words v0.4.0. We retained the 0.5.0
run as the baseline. Each score is **first / anywhere**. A first-place hit
also counts toward anywhere. Regional variants share cases.

| Locale | Typos | 0.5.0 | 0.7.0 | 0.7.0 with ranking files |
| --- | ---: | ---: | ---: | ---: |
| `ar` | 14 | 9 / 14 | 10 / 14 | — |
| `bg_BG` | 16 | 14 / 16 | 14 / 16 | — |
| `bn_BD` | 14 | 7 / 9 | 7 / 11 | — |
| `cs_CZ` | 3 | 3 / 3 | 3 / 3 | — |
| `da_DK` | 14 | 4 / 5 | 11 / 14 | — |
| `de_AT` | 173 | 145 / 162 | 160 / 169 | 147 / 172 |
| `de_CH` | 174 | 155 / 166 | 165 / 171 | — |
| `de_DE` | 123 | 106 / 116 | 116 / 121 | 108 / 122 |
| `el_GR` | 14 | 14 / 14 | 14 / 14 | — |
| `en_GB` | 66 | 63 / 64 | 63 / 64 | — |
| `en_US` | 91 | 90 / 91 | 91 / 91 | 88 / 91 |
| `es_ES` | 123 | 113 / 120 | 114 / 120 | — |
| `et_EE` | 16 | 10 / 16 | 16 / 16 | — |
| `fa_IR` | 13 | 9 / 13 | 9 / 13 | — |
| `fi_FI` | 16 | 12 / 15 | 15 / 16 | — |
| `fr_FR` | 131 | 125 / 131 | 126 / 131 | — |
| `hi_IN` | 14 | 7 / 11 | 7 / 11 | — |
| `hr_HR` | 16 | 14 / 16 | 14 / 16 | — |
| `hu_HU` | 14 | 14 / 14 | 14 / 14 | — |
| `id_ID` | 14 | 12 / 14 | 12 / 14 | — |
| `it_IT` | 151 | 147 / 150 | 148 / 150 | — |
| `ko_KR` | 14 | 10 / 14 | 10 / 14 | — |
| `lb_LU` | 2 | 1 / 2 | 1 / 2 | — |
| `lt_LT` | 16 | 13 / 16 | 13 / 16 | — |
| `lv_LV` | 16 | 13 / 16 | 13 / 16 | — |
| `nb_NO` | 2 | 2 / 2 | 2 / 2 | — |
| `nl_NL` | 181 | 153 / 168 | 164 / 178 | — |
| `nn_NO` | 2 | 1 / 2 | 1 / 2 | — |
| `pl_PL` | 131 | 123 / 131 | 124 / 131 | — |
| `pt_BR` | 147 | 145 / 147 | 145 / 147 | — |
| `pt_PT` | 14 | 10 / 14 | 10 / 14 | — |
| `ro_RO` | 14 | 12 / 14 | 12 / 14 | — |
| `ru_RU` | 14 | 12 / 14 | 12 / 14 | — |
| `sk_SK` | 3 | 3 / 3 | 3 / 3 | — |
| `sl_SI` | 16 | 12 / 16 | 13 / 16 | — |
| `sv_SE` | 14 | 14 / 14 | 14 / 14 | — |
| `tr_TR` | 3 | 3 / 3 | 3 / 3 | — |
| `uk_UA` | 14 | 13 / 14 | 13 / 14 | — |
| `vi_VN` | 14 | 11 / 13 | 11 / 13 | — |
| **All locales** | **1,827** | **1,624 / 1,763** | **1,693 / 1,802** | **1,669 / 1,806** |

A dash means the archive has no model. Its plain score carries into the last
total. We verified all three model scores against freshly unpacked ZIPs.
The largest first-place gains on plain pairs were Austrian German (+15),
Dutch (+11), Swiss German (+10) and German as used in Germany (+10).
No locale lost first-place hits with plain pairs.

## Recognition and timing

All 4,897 expected spellings passed and all 3,017 negative cases were rejected.
The wordfreq sample was unchanged in every locale. The upstream files recognized
166,828 of 175,000 tokens and the updated files recognized 167,082, with no
losses. See the [README](../README.md#quality-by-locale) for sample limits.

The 0.7.0 run hit the default 250 ms limit twice on the original Finnish
source and never on the updated or bundled dictionaries. The first run with
0.5.0 did not record timeouts. Timing can affect comparisons.

## Reproduce the 0.7.0 measurements

With Node.js 24, pnpm and uv installed, run the following from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm quality --bundled
pnpm quality --frequent
```

The `original` rows measure upstream files. The `updated` rows measure built
pairs. The `bundled` rows add the ranking files that the release script copies.
They measure expanded search and ranking together. Version 0.7.0 uses the
first-generation error model. The results do not evaluate the contextual model.
