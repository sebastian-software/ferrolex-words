# Catalog fixture review

Gemini Neon and Claude Opus 5.6 each reviewed all 1,581 source pairs across
39 locales. Regional inheritance brings the evaluation to 1,827 pairs. Gemini
also reviewed the negative lists, read 28 smaller positive lists and sampled
the other 11. These are model judgments. Native speakers can still help,
especially with regional forms, inflection and technical vocabulary.

We changed 23 pairs in 14 locales. For example, Korean 전기동차 names a train,
Vietnamese tủy can mean marrow, Austrian Primariat names a post and Montpelier
is a place in its own right. The Arabic prefix in لرقمنة can be intentional.
The fixtures now introduce errors into the intended words. The British
target for skuldugery is the closer spelling skulduggery. We also dropped
nine negative assertions involving variants, names or other valid readings.
Dropping an assertion leaves the dictionary's acceptance behavior unchanged.

We kept the Polish bempediowy after checking the [earlier source review](word-lists-2026-12-28.md#where-the-review-needed-a-second-look).
We left ambiguous suggestions about loanwords and transliterations for further
review. Bengali normalization and Indic character boundaries need separate
engine tests. No dictionary entries, licenses or ranking data changed.

## Reproduction

Run `pnpm quality` with @ferrolex/node 0.7.0. Across the 39 updated rows,
all 4,898 positive checks passed and all 3,001 negative checks passed.
Of 1,827 corrections, 1,707 ranked first and 1,804 appeared in the list.
Korean and Swedish each reached the deadline once. Timing can vary.

The [previous comparison](ferrolex-0.7.0.md) uses the frozen pairs at
`c69e9b4`. Replacing ambiguous inputs changes difficulty. The difference
between these totals cannot establish an improvement in the engine.
