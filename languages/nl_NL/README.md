# Dutch: what we add

The original is the dictionary of [OpenTaal](https://www.opentaal.org), version 2.20.23 of 2022. LibreOffice
has a slightly older version. It is large, follows the official spelling, and builds compounds from
their parts, so it accepts most long words. It often lacks the parts themselves: names of medicines, animals,
and rocks, and words that are younger than about 2018.

## What was missing

| Kind                        | Examples                                                                      |
| --------------------------- | ----------------------------------------------------------------------------- |
| Internet and computers      | `deepfakes`, `metaverse`, `datingapps`, `AI-tool`                             |
| Compounds with a new word   | `appgebruiker`, `tokenhandel`, `influencernetwerk`, `cloudbedrijf`            |
| Forms of verbs from English | `gestreamde`, `gewhatsappte`, `gecancelde`, `geswipet`, `livestreamde`        |
| Diminutives                 | `podcastje`, `vlogje`                                                         |
| The years of COVID-19       | `covid-19`, `coronapas`, `lockdownmaatregel`, `boostercampagne`               |
| Society and climate         | `lhbti'er`, `non-binaire`, `femicide`, `neurodivergent`, `koolstofvoetafdruk` |
| Colloquial and vulgar words | `shitstorm`, `takkezooi`, `kontkruiper`, `toetsenbordridder`, `bitchy`        |
| Political catchwords        | `deugpronker`, `complotwappie`, `klimaatdrammer`, `gutmensch`                 |
| Medicines                   | `omeprazol`, `metformine`, `atorvastatine`, `semaglutide`                     |
| Medicine                    | `glioblastoom`, `trombocyt`, `trombocytopenie`, `microbioom`                  |
| Animals and plants          | `clownvis`, `labradoodle`, `spinosaurus`, `reuzenberenklauw`, `bosandoorn`    |
| Other sciences              | `mitochondrie`, `saprotroof`, `andesiet`, `kimberliet`                        |
| Kitchen                     | `burrata`, `quesadilla`, `pokébowl`, `smashburger`                            |
| Sport, music, and transport | `padelbaan`, `gepadeld`, `skeletonster`, `k-popgroep`, `fatbike`, `e-steps`   |
| Names                       | `Kyiv`, `WhatsAppbericht`                                                     |

## Left out on purpose

| Reason                                   | Examples                                                           |
| ---------------------------------------- | ------------------------------------------------------------------ |
| Would hide a typo of a frequent word     | `doxen` ("dozen"), `kofte` ("koffie"), `reels` ("reeks")           |
| Spellings that are not the official ones | `startup` ("start-up"), `popup` ("pop-up"), `rhyoliet` ("ryoliet") |
| Small letters that the original forbids  | `koningsdag` ("Koningsdag")                                        |

Dutch writes many English expressions as two words, such as "tiny house" or "open source". The checker looks at
each word alone, so the list has `tiny` and not "tinyhouse".

Strongly vulgar words have the flag `NS`: the dictionary accepts them, but never suggests them. The original does
the same with its own.

## Changed in the original

The original has the plural "chatboten" and forbids "chatbots". [`removed.dic`](removed.dic) lists its two
entries. The build leaves them out, and `words.dic` has "chatbot" with the right plural.
"chatboten" still passes, because it can also be a compound of "chat" and "boten".
