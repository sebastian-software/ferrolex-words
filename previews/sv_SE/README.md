# Swedish for local testing

Run `pnpm check sv_SE` with Python 3 and curl installed. The first run downloads
Göran Andersson’s DSSO 2.42 extension to `.cache`. Each run checks its SHA-256
before reading the dictionary. Use `pnpm forms sv_SE` to review additions.
The [source review](../../reviews/sv_SE.md) explains why this dictionary stays
out of releases. Do not redistribute the local build pending source confirmation.

## What was missing

| Kind | Examples |
| --- | --- |
| Computing | `chattbot`, `chattbottarna`, `bitcoin`, `streamingtjänster` |
| Games and media | `gamer`, `gejmare`, `poddaren` |
| Everyday words | `hemestern`, `laddboxar`, `corona`, `covid-19` |

The [Swedish Language Council](https://www.isof.se/svenska-spraket/klarsprak/bulletinen-klarsprak/artiklar-klarsprak/2023-12-06-sprakfragan-hur-skriver-man-ai-orden)
recommends doubling the t in inflected forms of "chattbot". DSSO already accepts
"chattbotten". We add the plural forms explicitly. We include both "gamer" and
[the Swedish alternative](https://frageladan.isof.se/faqs/31125) "gejmare".
