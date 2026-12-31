# Dictionary quality with ferrolex 0.8.0

We ran both Node bindings on the same [v0.6.0 dictionaries and fixtures](https://github.com/sebastian-software/ferrolex-words/tree/v0.6.0).
Version 0.7.0 ignores v2 weights. Without ranking files, 0.8.0 matched its
first and anywhere counts in every locale. The shipped 0.8.0 configuration
loads ranking files for eight locales. The other 31 dictionaries keep their original order.

| Configuration | First / 1,827 | Anywhere / 1,827 | Timeouts |
| --- | ---: | ---: | ---: |
| 0.7.0 with release files | 1,708 | 1,803 | 6 |
| 0.8.0 plain | 1,708 | 1,803 | 8 |
| 0.8.0 with release files | 1,700 | 1,806 | 7 |

The time limit was 250 ms per query. We counted partial results. The earlier
README recorded one more hit in Korean on 0.7.0, where this rerun had two
timeouts. Use the paired runs above for comparisons. Regional German tests
share examples. Counts describe test cases, not unique misspellings.

| Locale | Cases | First 0.7 | First 0.8 | Anywhere 0.7 | Anywhere 0.8 |
| --- | ---: | ---: | ---: | ---: | ---: |
| de_AT | 173 | 163 | 157 | 170 | 172 |
| de_DE | 123 | 116 | 113 | 121 | 122 |
| en_US | 91 | 91 | 90 | 91 | 91 |
| es_ES | 123 | 115 | 116 | 120 | 120 |
| fr_FR | 131 | 126 | 126 | 131 | 131 |
| pl_PL | 131 | 124 | 124 | 131 | 131 |
| ru_RU | 14 | 12 | 13 | 14 | 14 |
| tr_TR | 3 | 3 | 3 | 3 | 3 |

## Changes with ranking enabled

These are the cases where first place or presence in the list changed
between plain and packaged 0.8.0. A dash means the target was absent.
We kept all fixtures and model choices unchanged.

| Locale | Input | Target | Plain rank | Packaged rank |
| --- | --- | --- | ---: | ---: |
| de_AT | Gascht | Gatsch | 1 | 46 |
| de_AT | Gescheiterl | Gscheiterl | 1 | 7 |
| de_AT | Pickrel | Pickerl | 1 | 2 |
| de_AT | Watshcen | Watschen | 1 | 2 |
| de_AT | Zweglet | Zweigelt | — | 1 |
| de_AT | Burgre | Burger | 1 | 2 |
| de_AT | Hastag | Hashtag | 1 | 5 |
| de_AT | Quniao | Quinoa | — | 1 |
| de_AT | Traige | Triage | 1 | 4 |
| de_AT | Ukrainekrige | Ukrainekriege | 1 | 2 |
| de_AT | YouTubre | YouTuber | 1 | 2 |
| de_AT | gednert | gendert | 1 | 4 |
| de_AT | runterzladen | runterzuladen | 2 | 1 |
| de_AT | übergriffg | übergriffig | 2 | 1 |
| de_DE | Burgre | Burger | 1 | 2 |
| de_DE | Hastag | Hashtag | 1 | 5 |
| de_DE | Quniao | Quinoa | — | 1 |
| de_DE | Traige | Triage | 1 | 4 |
| de_DE | Ukrainekrige | Ukrainekriege | 1 | 2 |
| de_DE | YouTubre | YouTuber | 1 | 2 |
| de_DE | gednert | gendert | 1 | 4 |
| de_DE | runterzladen | runterzuladen | 2 | 1 |
| de_DE | übergriffg | übergriffig | 2 | 1 |
| en_US | esprots | esports | 1 | 3 |
| es_ES | retuiter | retuitear | 3 | 1 |
| ru_RU | язк | язык | 3 | 1 |

## Synthetic typing errors

We ran the [frozen synthetic suite](https://github.com/sebastian-software/ferrolex/blob/ferrolex-v0.8.0/tests/data/misspellings-blind.tsv)
separately with 0.8.0. Each locale has 360 cases. Neither run timed out.
This measures typing errors on a separate target pool. It does not estimate
real-world error rates or the effect of neighboring words.

| Locale | First plain | First packaged | Anywhere plain | Anywhere packaged |
| --- | ---: | ---: | ---: | ---: |
| de_AT | 264 | 323 | 315 | 354 |
| de_DE | 252 | 324 | 308 | 349 |
| en_US | 266 | 336 | 322 | 360 |
| Total | 782 | 983 | 945 | 1,063 |

## Reproduction

Run `pnpm quality --bundled` with each binding on the same checkout.
Use the updated row for plain results. For packaged results, substitute
the bundled row where present. For the synthetic suite, pass each input
to `SpellChecker.suggest` with default options using the same two loaders
in [quality.mjs](../scripts/quality.mjs). Compare the target with the first
suggestion and with the full returned list.

The [common word sample](../README.md#quality-by-locale) and
[technical prose sample](articles.md) reproduced the previous counts for
every locale. Both measure word recognition separately from suggestions.
