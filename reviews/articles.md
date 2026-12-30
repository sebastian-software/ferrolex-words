# Technical prose coverage

We read the photosynthesis article in ten editions of Wikipedia. Each link
credits the article's contributors and identifies the revision. The articles
are independent texts of different lengths. Only aggregate counts and hashes
are stored here. Wikipedia text stays in the local cache.

Run `pnpm articles` with Node 24, curl and an installed workspace. The script
selects article paragraphs, skips tables, figures, footnotes and math markup,
and normalizes whitespace and Unicode. It checks each run of at least three
letters or combining marks beginning with a letter, preserving case and
repeated occurrences. Compare the SHA-256 of extracted prose before comparing
two runs, since templates and rendering can change.

| Article | Tokens | Original | Updated | Lost |
| --- | ---: | ---: | ---: | ---: |
| [de_DE](https://de.wikipedia.org/w/index.php?oldid=273413705) | 8077 | 7538 | 7541 | 0 |
| [en_US](https://en.wikipedia.org/w/index.php?oldid=1393658225) | 5496 | 5104 | 5148 | 0 |
| [es_ES](https://es.wikipedia.org/w/index.php?oldid=176817991) | 5089 | 4622 | 4677 | 0 |
| [fr_FR](https://fr.wikipedia.org/w/index.php?oldid=242552816) | 3587 | 3439 | 3440 | 0 |
| [it_IT](https://it.wikipedia.org/w/index.php?oldid=153570284) | 1123 | 1024 | 1033 | 0 |
| [nl_NL](https://nl.wikipedia.org/w/index.php?oldid=72330482) | 2010 | 1880 | 1900 | 0 |
| [pl_PL](https://pl.wikipedia.org/w/index.php?oldid=81548056) | 5150 | 4880 | 4906 | 0 |
| [pt_BR](https://pt.wikipedia.org/w/index.php?oldid=73032270) | 8751 | 7896 | 8007 | 0 |
| [ru_RU](https://ru.wikipedia.org/w/index.php?oldid=156476870) | 2915 | 2650 | 2650 | 0 |
| [sv_SE](https://sv.wikipedia.org/w/index.php?oldid=60019638) | 1121 | 1039 | 1039 | 0 |
| Total | 43,319 | 40,072 | 40,341 | 0 |

An unknown token may be a name, formula, foreign term or error. Recognition
does not measure correction quality. Do not rank languages by these samples
or automatically add unknown words to a dictionary.

## Extracted text digests

```text
bcec2e182298b2f0b0414034fadd7eade85befa4727d49e4155e0a75a223664f  de_DE
310e0412aa5ab643ae0858bcb999d32cf7c2d725e57da3e3f7ec87514caee25d  en_US
ed073255c8092c437e18492942fd33227abcdfff2351d275b1b8de4eae059bf8  es_ES
e2464ad941ecdac18287fa27cf22087374a146be84f9f7a0ec3a876070a8d163  fr_FR
b7dd1adbca9c4cc80455497d55e8f7187e1eb8f779beb5239a8240822e586a36  it_IT
4e0dad999deeec92e58b9fab00e8bb22402af59ce601910f6e39de747c3d5b37  nl_NL
f4f72257f7f62413f8765a7eff729eb46e7b41f3df931269b9babf2285279125  pl_PL
2005650aae3af873b86ab85be5037ebc5de3aecba63139eba2491ea271da2262  pt_BR
360bdf73a95bb6eeee23038cac4a084823f19eba4bba0a580cd0c01b9f4f972d  ru_RU
e319057bd3af9ee09ef103901b7860c9922130276bbb2a7051dbd77f535aeb0d  sv_SE
```
