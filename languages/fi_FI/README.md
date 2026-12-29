# Finnish

We use Filip Ginter’s [hunspell-fi 0.2](https://github.com/fginter/hunspell-fi/releases/tag/0.2).
The SHA-256 in `language.json` identifies `fi-spell-0.2.xpi`. The two files come
from `dictionaries/fi_FI`. The [original notice](original/README.md) describes
the corpus and the CC0 dedication.

The upstream file specifies `LANG sk_SK` and 52 Slovak replacements. The build
sets the language to Finnish, replaces the letter order and drops those
replacements. The original numeric inflection rules stay intact.

This is a corpus-derived dictionary. Rare inflections and compounds can be
missing. We list individual forms without extending the inferred affix rules.

## What was missing

| Topic | Examples |
| --- | --- |
| Technology and health | `chatbotti`, `koronapandemia`, `kielimalleissa`, `koronarokote` |
