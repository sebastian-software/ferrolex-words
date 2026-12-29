# Russian dictionary review

[Issue 17](https://github.com/sebastian-software/ferrolex-words/issues/17) needs a Russian
speaker to review these candidates. The current build uses the LibreOffice dictionary
with a limited set of literal additions. It does not import Goudron or use this file
as build input. The additions still need independent review.

[Goudron 1.0.9](https://github.com/Goudron/ru-spelling-dictionary/tree/0f983e6b1950e240f5512974a5f146ea56f64bed)
provides a [Mozilla Public License 2.0 notice](https://github.com/Goudron/ru-spelling-dictionary/blob/0f983e6b1950e240f5512974a5f146ea56f64bed/LICENSE).
With ferrolex 0.5.0 it accepts all 15 examples printed in the issue, including
"нейросеть", "мессенджер" and "локдаун". The other 36 test words were not listed.
Before importing the KOI8-R files, check the source ZIP checksum discrepancy
described in the upstream release notes.

## Candidate forms

Rows show nominative, genitive, dative, accusative, instrumental and prepositional
in that order. Check the spelling and stress-independent endings in both numbers.

| Number | Nominative | Genitive | Dative | Accusative | Instrumental | Prepositional |
| --- | --- | --- | --- | --- | --- | --- |
| Singular | промпт | промпта | промпту | промпт | промптом | промпте |
| Plural | промпты | промптов | промптам | промпты | промптами | промптах |
| Singular | пауэрбанк | пауэрбанка | пауэрбанку | пауэрбанк | пауэрбанком | пауэрбанке |
| Plural | пауэрбанки | пауэрбанков | пауэрбанкам | пауэрбанки | пауэрбанками | пауэрбанках |

The original accepts only "пауэрбанк" and "пауэрбанках" in this table.
It also accepts the declined forms of "фейк" but rejects the nominative singular.
Check whether that rejection is intentional before proposing an entry.
