# Polish: what we add

The original is the dictionary of [sjp.pl](https://sjp.pl/sl/ort/), in the version of December 4, 2026. LibreOffice
has an older one. It is the best original of all our languages: a community updates it every month, it has
4.7 million forms, and it already follows the spelling reform of 2026. It knows almost every everyday word, also
new ones such as "deepfake" or "neuroróżnorodność". The gaps are in names, in special fields, and in one kind of
spelling that it leaves out completely: words with an apostrophe.

## What was missing

| Kind                        | Examples                                                                          |
| --------------------------- | --------------------------------------------------------------------------------- |
| Names with an apostrophe    | `George'a`, `Mike'owi`, `Harry'ego`, `Kennedy'emu`, `Shakespeare'a`, `Voltaire'a` |
| The same rule without one   | `cupcakiem`, `cheesecakiem`                                                       |
| Borrowed words with one     | `remake'u`, `software'owi`, `deadline'y`, `fanpage'a`, `iPhone'ów`                |
| Forms of common names       | `Matta`, `Browna`, `O'Connora`, `Sancheza`, `Hermiony`, `Verstappena`             |
| Products and companies      | `Telegrama`, `Copilota`, `TypeScriptu`, `YouTube'a`, `Ozempic`                    |
| Internet and computers      | `backlog`, `endpoint`, `commitować`, `livestream`, `refaktoryzacja`, `LLM-y`      |
| Medicines                   | `esomeprazolu`, `bisoprololu`, `ramiprylu`, `pembrolizumabu`, `rozuwastatyny`     |
| Medicine                    | `trombocytemia`, `pancytopenia`, `limfadenektomia`, `pulsoksymetria`              |
| Biology and chemistry       | `epigenomika`, `ubikwityna`, `lentiwirus`, `tetrahydrofuran`, `tellurowodór`      |
| Physics and mathematics     | `qubit`, `kwarkonium`, `skyrmionowy`, `heteroskedastyczny`                        |
| Farming                     | `glifosatowy`, `tebukonazol`, `azoksystrobina`, `sterygmatocystyna`               |
| Society                     | `overtourism`, `patodeweloperstwo`, `greedflacja`, `intersekcjonalność`           |
| Colloquial and vulgar words | `frajernia`, `ochlejus`, `gównowpis`, `fakapować`, `patogala`                     |
| Political catchwords        | `neosędziowski`, `pisokomuna`, `tuskizm`, `kowidiota`                             |
| Sport, kitchen, and traffic | `wingfoil`, `pickleballistka`, `smashburger`, `edamame`, `tramtrain`              |
| Residents and places        | `Ochocianin`, `Ursynowianka`, `Pokrowsk`, `Kremenczuk`                            |

An entry with an apostrophe stands for one form, because the affix file of the original has no rules for them. We
follow the usual rules: an apostrophe after a silent letter ("Mike'a"), none if the letter changes ("Mikiem"), and
"Harry'ego", but "Harrym".

## Left out on purpose

| Reason                               | Examples                                                                                                  |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Would hide a typo of a frequent word | `refaktor` ("redaktor"), `orbanizm` ("organizm"), `talik` ("talii"), `poke` ("póki"), `farmić` ("karmić") |
| Would hide a missing capital         | `janusz` ("Janusz"), although it is also a common noun                                                    |
| Not the usual Polish spelling        | `krinżowy` ("krindżowy"), `szeelit` ("szelit"), `anatas` ("anataz")                                       |

The checker looks at both parts of a word with a hyphen, so "AI-owy" needs no entry.
