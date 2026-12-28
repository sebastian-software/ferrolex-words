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

## Findings reproduced locally

The following observations were checked with ferrolex 0.5.0 or directly in the
word lists. They describe the current behavior before any dictionary fixes.

| Locale | Observation | Follow-up |
| --- | --- | --- |
| de_DE | `Segelbot`, `Motorbot` and `Ruderbot` pass. The productive `bot/Smoz` ending can hide mistakes in compounds ending in `Boot`. | Check valid bot compounds before narrowing the rule. Include Austria and Switzerland. |
| de_AT | `Kassastürze` fails despite `Kassasturz/Tpm`. | Check the umlaut plural and genitives. |
| en_GB | `shadowban/MS!` is accepted but `shdowban` suggests `showband` and `shadowbanned`. | Check the no-suggestion flag against the US entry. |
| nl_NL | `OpenAI's` and `Deliveroo's` fail with the existing PN entries. | Confirm the genitive spellings and test explicit forms. |
| pl_PL | `Thermomix/NOTs` is a subset of `Thermomix/NOQTs`. | Compare the forms before dropping the redundant entry. |

Language judgments beyond these checks still need independent verification.
