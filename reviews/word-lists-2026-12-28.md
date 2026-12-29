# Word list review of v0.1.0

Gemini Neon reviewed [the 17 released locales](https://github.com/sebastian-software/ferrolex-words/releases/tag/v0.1.0)
for [#18](https://github.com/sebastian-software/ferrolex-words/issues/18).
This was a model review. Native-speaker review remains open.

- The model reviewed the forms of all 53 additions for Czech, Luxembourgish,
  Bokmål, Nynorsk, Slovak and Turkish.
- For the other 11 locales it reported automated scans of 37,501 entries,
  linguistic samples of 80 per locale and targeted checks of unusual flags.
- Separately, it found no case errors in the 24 Russian candidate cells.
  Swedish was outside the scope of this pass.

## Corrections checked with ferrolex 0.5.0

| Locale | Change |
| --- | --- |
| de_DE | Replace the unrestricted compound ending `bot` with explicit words such as `Suchbot`. Reject `Segelbot`, `Motorbot` and `Ruderbot`. Limit adjective endings on selected infinitives. |
| de_AT, de_CH | Drop unused plural flags and test the umlaut plurals. Add `Kassastürze` and `Kassastürzen` for Austria. |
| en_GB, en_US | Suggest `shadowban` for `shdowban` in British English. Keep profane US abbreviations out of suggestions while accepting their spelling. |
| fr_FR | Remove elision rules from `hatha`, `healthy`, `hygge` and `hoax` and plural rules from `grindcore` and `retail`. |
| it_IT | Remove unused flags from three verbs and test forms with pronouns. |
| nl_NL | Add `OpenAI's` and `Deliveroos` explicitly. Drop the ineffective flag on `Tromsø` and leave its possessive open for review. |
| pl_PL | Remove redundant entries and flags. Keep the [attested spelling](https://rowna.pwr.edu.pl/dyskryminacja/slownik-rownosciowy) `intersekcjonalność` and reject `interseksjonalność`. |
| pt_BR | Add `gordofobicamente` explicitly, remove unused flags and prefer `vice-campeão` over `subcampeão`. |
| tr_TR | Test both parts of [`alt yazı`](https://yazim.tdk.gov.tr/content/06-birlesik-kelimelerin-yazilisi.html) and reject the joined spelling. |

## Where the review needed a second look

- The [European Medicines Agency](https://www.ema.europa.eu/pl/documents/overview/nustendi-epar-medicine-overview_pl.pdf)
  uses `kwas bempediowy`. The Polish tests keep `bempediowy` and `bempediowego`.
- The [Dutch spelling guide](https://woordenlijst.org/img/Technische_Handleiding.pdf#page=49)
  gives `gescrold` with one l. The [possessive rules](https://onzetaal.nl/taalloket/bezits-s-algemene-regels)
  also support `Deliveroos` without an apostrophe after a double vowel.
- Some German infinitives can take adjective endings, as in `die abzutanzende Choreografie`.
  We kept those forms. Short words such as Italian `ban` and `fix` can hide typos
  for `ben` and `fin`, but a collision alone does not establish a spelling error.
