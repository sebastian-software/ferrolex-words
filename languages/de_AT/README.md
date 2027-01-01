# Austrian German: what we add

The original is the Austrian edition of igerman98 with the additions of Franz Michael Baumann ("frami"),
the dictionary of LibreOffice. Its words are from 2017. It is the German dictionary with Austrian spellings
such as "Geschoß" and some Austrian words: it knows "Jänner", "Paradeiser", and "Sackerl", but not "Beisl",
"Greißler", or "leiwand".

Austria also gets all of [our German words](../de_DE/README.md), such as "Lockdown" and "Chatbot". This page is
about the entries that only Austria has.

## What was missing

| Kind                        | Examples                                                                       |
| --------------------------- | ------------------------------------------------------------------------------ |
| Food and drinks             | `Frittaten`, `Melanzani`, `Buchtel`, `Grießnockerl`, `Aperolspritzer`          |
| Diminutives in -erl         | `Häferl`, `Weckerl`, `Kapperl`, `Grätzl`, `Pantscherl`                         |
| Everyday words              | `Gatsch`, `Kredenz`, `Wuzler`, `verkutzen`, `hatschen`                         |
| Colloquial and vulgar words | `leiwand`, `goschert`, `Gspusi`, `Oida`, `Schas`                               |
| Offices and law             | `Verlassenschaftsverfahren`, `angeloben`, `Obsorge`, `Exekutionsverfahren`     |
| School and university       | `Ferialpraktikum`, `Klassenvorständin`, `Maturaball`, `Nostrifizierung`, `HTL` |
| Work and social insurance   | `karenziert`, `Krankenstandstage`, `Lohnverrechner`, `AMS`, `ÖGK`              |
| Politics and media          | `Ibizaaffäre`, `ÖVPler`, `Doskozil`, `FPÖler`                                  |
| Places and their people     | `Ottakring`, `Favoritner`, `Mostviertler`, `Pongau`                            |
| Compounds                   | `Obershaube`, `Grammelknödel`, `Fisolengulasch`, `Spitalsambulanz`             |

## Left out on purpose

| Reason                                       | Examples                                   |
| -------------------------------------------- | ------------------------------------------ |
| Dialect spelling, for which there is no rule | `Goschn`, `Oarsch`                         |
| Would hide a typo of a frequent word         | `aper` ("aber"), `zach` ("nach"), `habern` |

## Good to know

Some colloquial words have more than one spelling in newspapers and books, such as "Kieberer" and "Kiberer". We
accept each of them.

The original has "Paradeiser" and "Schmäh" twice, once with the flag `n` for words that are never suggested, and
"Ländle" and "Koloniakübel" only with that flag. In Austria these are normal words, so `removed.dic` takes the entries
with the flag out. It does the same with "na", see [German](../de_DE/README.md#good-to-know).

Strongly vulgar words of ours have the flag `n`: the dictionary accepts them, but never suggests them.

## Everyday language

The [everyday test](tests/everyday.tsv) covers home life, food, errands and
conversation. Each of the 40 original examples marks one expected correction
in brackets. The checker receives the typo and its immediate neighbors.
Run `node --test scripts/everyday.test.mjs` with the packaged ranking data.

With `@ferrolex/node` 0.8.0 the first suggestion improved from 15 to 38 of
40 compared with commit `1fc8131`. The two remaining targets, `Mistküberl`
and `pickige`, both rank second. We selected the examples to cover gaps
and kept them separate from the main catalog. They measure regression
coverage, not how often these errors occur in conversation.

We checked 139 German sentences with Austrian or Viennese tags from
[Tatoeba](https://tatoeba.org/en/downloads). They already belong to the
German frequency export. We used them to spot gaps and counted no sentence
twice. The test sentences are new. Usage references include Duden for
[Genierer](https://www.duden.de/rechtschreibung/Genierer) and
[pickig](https://www.duden.de/rechtschreibung/pickig), the
[Österreichisches Wörterbuch](https://www.oebv.at/flippingbook/9783209107695/teil2/120/)
for `Stopptafel` and the [Austrian health portal](https://www.gesundheit.gv.at/leben/ernaehrung/info/kohlenhydrate.html)
for `zuckerhältig`.

## Austrian frequency data

The Austrian bundle includes 67,933 forms in `de.freq.tsv`. The 66,505 German
Tatoeba counts stay unchanged, as do the German context pairs. The remaining
1,428 forms come from [ParlaMint-AT](https://github.com/acdh-oeaw/parlamint-static/tree/097e6eb333bc24d0986600786290c183c0d9af5c).
See Erjavec, Tomaž et al. (2024), [ParlaMint 4.1](https://hdl.handle.net/11356/1912),
CLARIN.SI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

We count the sittings in which each regional dictionary form occurs in speech.
The vocabulary includes our Austrian additions and entries specific to the
Austrian original, with inflections. We normalize tokens as for German and
keep a form if it occurs in at least two of the 1,221 sittings from 1996 to
2022. The [supplement](../../frequencies/de_AT.sittings.tsv) records those
counts, including forms already known to Tatoeba.

Parliamentary speech favors politics and public administration. To limit
that bias, the bundle uses `1 + floor(log2(sittings))` as a ranking weight
for missing forms. For example, 18 sittings mentioning `Hendl` give it a
weight of 5. This is a measure of breadth across debates. It cannot tell
us how often people use a word in everyday conversation.

To rebuild from the repository root with Node 24, extract the pinned XML
editions into an empty directory. The script checks the SHA-256 digest of
the XML files in filename order before writing the supplement.

```sh
mkdir -p .cache/at
curl -fsSL https://codeload.github.com/acdh-oeaw/parlamint-static/tar.gz/097e6eb333bc24d0986600786290c183c0d9af5c -o .cache/at.tar.gz
tar -xzf .cache/at.tar.gz -C .cache/at --strip-components=3 parlamint-static-097e6eb333bc24d0986600786290c183c0d9af5c/data/editions
node scripts/austrian-frequency.mjs .cache/at
node scripts/build.mjs de_AT
```
