# Spelling error weights

Sebastian Software GmbH and contributors fitted these weights with
[ferrolex's training script](https://github.com/sebastian-software/ferrolex/blob/4aba57a/scripts/learn_errors.py).
They summarize spelling errors as numeric coefficients for letter edits and ranking features.
The weights are available under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

- English uses [TOEFL-Spell](https://github.com/EducationalTestingService/TOEFL-Spell)
  by Flor, Fried and Rozovskaya (2019), CC BY-SA 4.0.
- German uses [MERLIN](https://hdl.handle.net/20.500.12124/59) by Wisniewski et al.,
  EXMARaLDA v1.2, CC BY-SA 4.0.
- Candidate frequencies use Tatoeba contributor counts. The frequency files
  include contributor credits and the [CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/) notice.

To reproduce the models, follow the [observed data and Rust replay instructions](https://github.com/sebastian-software/ferrolex/blob/4aba57a/docs/suggestions.md)
with ferrolex-words v0.2.0 dictionaries and the German and English frequency tables.
Use the full observed sample for training. Keep the downloaded corpora and derived lists local.
