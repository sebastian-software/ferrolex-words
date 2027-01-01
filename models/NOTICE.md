# Spelling error weights

## English and German

Sebastian Software GmbH and contributors fitted the original weights with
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

### Version 2

The `*.errors-v2.tsv` tables combine the original model with a second
fit that uses shared prefixes, suffixes and vowel substitutions. The
additional training examples are generated edits of observed corrections.
They follow the same credits and license as the original weights.
Use the [version 2 reproduction commands](https://github.com/sebastian-software/ferrolex/blob/e0b17361b4c8aa92aad1229f7028b19b49a302ca/docs/suggestions.md#version-2-ranking)
with the pinned dictionary and frequency inputs above.

## French, Polish, Russian, Spanish and Turkish models

Sebastian Software GmbH and contributors generated typing errors from the
[Tatoeba contributors' sentence counts](https://tatoeba.org/en/downloads)
and fitted numeric weights on candidate lists from the matching dictionaries.
The `errors-v2` tables for `es`, `fr`, `pl`, `ru` and `tr` use
[CC BY 2.0 France](https://creativecommons.org/licenses/by/2.0/fr/).
Keep this notice and the matching frequency file with its full contributor
header when distributing a model. The weights contain no AutoCorrect lists.
We used the initial LibreOffice screen to select shared rank and frequency
coefficients for all of these models. Additional LibreOffice
and LanguageTool examples served only for evaluation. The models include
no rule files or example lists.

[Calibration and fresh examples](https://github.com/sebastian-software/ferrolex/blob/34ce1ca708c4e65e76efce0901360a468bfd4c67/docs/multilingual-ranking.md#calibration-and-fresh-examples).

[Training and evaluation instructions](https://github.com/sebastian-software/ferrolex/blob/4befa2fcf1afec1f734980241839425e77b26a03/docs/multilingual-ranking.md#synthetic-screening-across-the-remaining-31-languages).

## Regional weights

Sebastian Software GmbH and contributors adapted the English v2 weights for
British English, adjusting the balance of rank, frequency and edits. The
British version retains the English credits above and CC BY-SA 4.0.

For Portugal and Brazil we set separate rank weights by hand and reduced
the cost of missing accents and cedillas. We evaluated the weights with
synthetic errors using the shared Portuguese Tatoeba counts. Both tables
are available under [CC BY 2.0 France](https://creativecommons.org/licenses/by/2.0/fr/).
See the Portuguese frequency file for contributor credits.

## Dictionary ranking rules

Sebastian Software GmbH and contributors wrote the rules in the
`*.rules.tsv` tables. Each table carries the same license as its matching
error weights above. The Spanish Hunspell replacement belongs to the
dictionary changes covered by the Spanish dictionary notice.
