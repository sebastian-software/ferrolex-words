# License

This repository has parts with different licenses. The full texts are in [LICENSES](LICENSES) and
next to the original files.

| Part                                            | License                                                                                                                                                                                                          |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `languages/*/words.dic` and `languages/*/tests` | [CC0-1.0](LICENSES/CC0-1.0.txt)                                                                                                                                                                                  |
| `languages/de_DE/original`                      | [GPL-2.0-only](LICENSES/GPL-2.0-only.txt) or [GPL-3.0-only](LICENSES/GPL-3.0-only.txt), see [its readme](languages/de_DE/original/README_de_DE_frami.txt)                                                        |
| `languages/en_US/original`                      | The permissive terms of SCOWL and Ispell in [its readme](languages/en_US/original/README_en_US.txt)                                                                                                              |
| `languages/es_ES/original`                      | [GPL-3.0-or-later](LICENSES/GPL-3.0-or-later.txt), [LGPL-3.0-or-later](LICENSES/LGPL-3.0-or-later.txt), or [MPL-1.1](LICENSES/MPL-1.1.txt) or later, see [its license note](languages/es_ES/original/LICENSE.md) |
| `languages/fr_FR/original`                      | [MPL-2.0](LICENSES/MPL-2.0.txt), see [its readme](languages/fr_FR/original/README_dict_fr.txt)                                                                                                                   |
| `languages/it_IT/original`                      | [GPL-3.0-only](LICENSES/GPL-3.0-only.txt), see [its readme](languages/it_IT/original/README.txt)                                                                                                                 |
| `languages/nl_NL/original`                      | [BSD-3-Clause](LICENSES/BSD-3-Clause.txt) or [CC-BY-3.0](LICENSES/CC-BY-3.0.txt), see [its license](languages/nl_NL/original/LICENSE.txt)                                                                        |
| `languages/pt_BR/original`                      | [GPL-2.0-only](LICENSES/GPL-2.0-only.txt), [LGPL-2.1-only](LICENSES/LGPL-2.1-only.txt), or [MPL-1.1](LICENSES/MPL-1.1.txt), see [its readme](languages/pt_BR/original/README_pt_BR.txt)                          |
| Everything else                                 | [Apache-2.0](LICENSES/Apache-2.0.txt)                                                                                                                                                                            |

A dictionary that `pnpm build` writes contains the original. The license of the original therefore
applies to it, not CC0-1.0. The build puts the license texts, the notices of the original, and a note
about our changes next to it. Whoever passes the dictionary on must pass these files on as well.
