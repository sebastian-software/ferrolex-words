# Context ranking for five locales

We compared Ferrolex 51d81a2 and ferrolex-words 9fcbe74 with
[the updated engine](https://github.com/sebastian-software/ferrolex/pull/449)
and these bundles. Both runs used the same inputs and no time limit.
Each column counts first-place corrections before and after the change.

| Locale | Everyday sentences (100 each) | Eligible catalog pairs | Synthetic controls (600 each) |
| --- | ---: | ---: | ---: |
| en_GB | 90 → 98 | 64 → 64 of 64 | 512 → 535 |
| es_ES | 89 → 90 | 116 → 118 of 123 | 526 → 526 |
| fr_FR | 86 → 90 | 126 → 129 of 131 | 524 → 524 |
| pt_PT | 90 → 91 | 10 → 11 of 14 | 476 → 480 |
| pt_BR | 82 → 84 | 145 → 145 of 147 | 456 → 463 |
| Total | 437 → 453 of 500 | 461 → 467 of 479 | 2,494 → 2,528 of 3,000 |

Everyday candidate coverage rose from 485 to 493 of 500. The catalog
improved from 476 to 479. Neither suite lost a previous first hit.
Two British targets carry NOSUGGEST and are checked separately in both
engines. They must be accepted as words and absent from the suggestions.

## Evaluation

Each locale has 25 examples each for home, food, errands and conversation.
The native engine gets only the adjacent words separated by whitespace.
The sentences and catalog informed development, so the results measure
regression coverage. Run the tests from this repository and then from the
Ferrolex checkout, respectively.

```sh
node scripts/build.mjs en_GB es_ES fr_FR pt_PT pt_BR
node --test scripts/everyday.test.mjs
```

```sh
FERROLEX_WORDS=/path/to/ferrolex-words cargo test --release -p ferrolex-hunspell --test everyday -- --ignored
```

The Node tests protect the 0.8.0 baseline. The Rust test checks the higher
thresholds with the companion change.

After development we sampled 300 accepted words from each frequency table
and 300 from each dictionary per locale, excluding previously tested inputs
and targets. We swapped adjacent letters, deleted a letter or substituted
one, retaining rejected spellings. This separate run (seed 900412) tests
isolated words. It cannot establish how well context generalizes to real
writing. Portuguese variants share source material. The five lost first
hits were `sxarch` (exarch → search) in British English and `cntes`
(cantes → antes), `quecia` (aquecia → queria), `ferroos` (ferroso → ferros)
and `roeses` (roesse → roesses) in Portugal.

## Portuguese regional evidence

The [tagged sample](portuguese-regions.tsv) covers just 90 sentences from
Portugal and 145 from Brazil. For example, ten Portuguese sentences contain
*comboio* and two Brazilian ones contain *celular*. These sentences already
contribute to the shared Portuguese frequencies. Counting them again would
overweight a small sample. Both variants therefore share frequencies and
pairs, with separate dictionaries and rank weights.

Run `node scripts/portuguese-regions.mjs tags.tar.bz2 por_sentences_detailed.tsv.bz2`
with the exports identified in the table header. Each lowercase token of
at least four characters counts once per sentence. The table includes tokens
that occur in at least two sentences in either region.
