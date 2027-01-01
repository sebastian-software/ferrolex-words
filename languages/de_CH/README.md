# Swiss German: what we add

This is the Standard German that people write in Switzerland, not the dialects. The original is the Swiss
edition of igerman98 with the additions of Franz Michael Baumann ("frami"), the dictionary of LibreOffice. Its words are
from 2017. It is the German dictionary with "ss" for every "ß" and some Swiss words: it knows "Velo", "Billett", and
"Perron", but not "Rüebli", "parkieren", or "Traktandum".

Switzerland also gets all of [our German words](../de_DE/README.md), such as "Lockdown" and "Chatbot". The build
turns every "ß" in them into "ss". This page is about the entries that only Switzerland has.

## What was missing

| Kind                        | Examples                                                                           |
| --------------------------- | ---------------------------------------------------------------------------------- |
| Food and drinks             | `Rüebli`, `Gipfeli`, `Znüni`, `Nüsslisalat`, `Cervelat`                            |
| Everyday words              | `Zustupf`, `Trottinett`, `Nastuch`, `Estrichtreppe`, `lismen`                      |
| Offices and politics        | `Ständerätin`, `Zuzüger`, `Urnenabstimmung`, `Einbürgerungsgesuch`, `Ausschaffung` |
| Law and money               | `Konkursit`, `Verzeigung`, `Entlöhnung`, `Taggeld`, `Vergabung`                    |
| School and work             | `Kantischüler`, `Maturaarbeit`, `Kindergärtler`, `Lehrabgänger`                    |
| Traffic                     | `Velofahrende`, `parkieren`, `Töfffahrer`, `Billettautomat`, `Tramchauffeur`       |
| Sports and customs          | `Schwingerkönig`, `Hornusser`, `Unihockey`, `Schwinget`, `jassen`                  |
| Colloquial and vulgar words | `Bünzli`, `hässig`, `Tubel`, `Schafseckel`                                         |
| Abbreviations               | `KESB`, `AHV`, `SBB`, `UVEK`                                                       |
| Places, people, and names   | `Wädenswil`, `Zofinger`, `Bündnerin`, `Ueli`, `Wyss`                               |

## Left out on purpose

| Reason                                       | Examples            |
| -------------------------------------------- | ------------------- |
| Dialect spelling, for which there is no rule | `Chäs`, `Härdöpfel` |
| Would hide a typo of a frequent word         | `Runse` ("Runde")   |

Some words are close to a frequent one, such as "jassen" ("lassen") and "Beiz" ("Bei"). They are so common in
Switzerland that we have them anyway.

## Good to know

Many places have two names, and both are there: "Delsberg" and "Delémont", "Genf" and "Genève".

The original has "Neat" and "Suva" only with the flag `n` for words that are never suggested. In Switzerland these are
normal words, so `removed.dic` takes these entries out, and `words.dic` has them without the flag. It does the same with
"na", see [German](../de_DE/README.md#good-to-know).

Strongly vulgar words of ours have the flag `n`: the dictionary accepts them, but never suggests them.
