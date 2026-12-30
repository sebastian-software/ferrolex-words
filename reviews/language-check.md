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
spot-checked inflections. Gemini Neon reviewed all 28 smaller lists and
sampled 50 entries from each of the 11 larger lists alongside targeted
affix checks. These reviews cannot establish that every form is correct.
We kept difficult typo pairs even where the engine missed the target.

## Changes

- French keeps the plural `halloumis` and rejects elision before the
  [aspirated h in halloumi](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/26541683/halloumi).
- Italian accepts `percularlo` from the [transitive verb](https://www.treccani.it/vocabolario/perculare_%28Neologismi%29/)
  and rejects the feminine article in `un'event`.
- Spanish uses the regular present forms of [hibridar](https://www.wordreference.com/definicion/hibrido)
  in place of two manually listed plurals.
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
