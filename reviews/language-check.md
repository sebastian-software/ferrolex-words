# Language review after the catalog fixture update

We reviewed the word lists at 9e7f817 for [#18](https://github.com/sebastian-software/ferrolex-words/issues/18).
This is a model review. Please [report a problem](https://github.com/sebastian-software/ferrolex-words/issues/new)
with its locale, an example sentence and the expected spelling.

Astra screened 38,131 local entries across all 39 locales for encoding
and form anomalies, inspecting samples in the ten core languages. The
local affix helper produced 369,895 forms including duplicates. Korean
uses decomposed Hangul intentionally. Opus 5.6 read 35 addition lists
in full and sampled Italian, Dutch, Brazilian Portuguese and Polish. It
reviewed test files across the catalog with a gap in Swiss German and
spot-checked inflections. Neither pass establishes that every form is correct.

## Changes

- Spanish now accepts both `bitcoines` and `bítcoins` alongside `bitcoins`.
  [FundéuRAE](https://www.fundeu.es/recomendacion/bitcoin-bitcoins-bitcoines/)
  explains which singular goes with each plural.
- German now accepts the plural `Vierteljahrschriften`. We dropped the
  assertion that `gibts` is always wrong. The dictionary still omits this
  contraction to avoid masking a typo of `gibst`.
- Swedish gains twelve plural and genitive forms of `lösenordshanterare`,
  `molntjänst` and `videosamtal`.
- British English and French use a transposition to test `halloumi`.
  The [OQLF](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/26541683/halloumi)
  also records the old input `haloumi`. Dutch and Croatian use less
  ambiguous inputs for `tempeh` and `drona`.

The changed fixtures affect test difficulty. Compare engines only on
identical samples. The [technical prose sample](articles.md) measures
recognition separately from the typo tests.
