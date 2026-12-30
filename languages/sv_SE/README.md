# Swedish

## What was missing

| Kind | Examples |
| --- | --- |
| Computing | `chattbot`, `chattbottarna`, `bitcoin`, `streamingtjänster`, `språkmodell` |
| Games and media | `gamer`, `gejmare`, `poddaren` |
| Everyday words | `hemestern`, `laddboxar`, `corona`, `covid-19` |

The [Swedish Language Council](https://www.isof.se/svenska-spraket/klarsprak/bulletinen-klarsprak/artiklar-klarsprak/2023-12-06-sprakfragan-hur-skriver-man-ai-orden)
recommends doubling the t in inflected forms such as "chattbotten" and "chattbottar".

## Source and coverage

[Språkbanken’s SALDO morphology](https://sprakbanken.se/en/resources/saldom)
provides the inflected forms under CC BY 4.0. The dictionary lists complete words.
It recognizes compounds present in the data, such as "sjuksköterska", but cannot
infer new compounds. We do not import entries from DSSO, hunspell-sv or SAOL.
See the [source review](../../reviews/sv_SE.md) and [credits](original/SALDOM.txt).

## Rebuild the base dictionary

Normal builds use the checked-in conversion. To reproduce it from the university’s
2017 XML file, run these commands from the repository root with Node 24.

```sh
mkdir -p .cache
curl -fL https://svn.spraakbanken.gu.se/sb-arkiv/pub/lmf/saldom/saldom.xml -o .cache/saldom.xml
node languages/sv_SE/import.ts .cache/saldom.xml
git diff --exit-code -- languages/sv_SE/original/sv_SE.dic
pnpm check sv_SE
```

The importer verifies the SHA-256 in `language.json` before writing the dictionary.
It takes written forms from WordForm elements, skipping compound stems,
numbered parts of phrases and strings other than letters and internal hyphens.
It sorts the 868,821 distinct forms by Unicode code point. The small Hunspell
affix file sets the language, encoding and letter order for suggestions.
