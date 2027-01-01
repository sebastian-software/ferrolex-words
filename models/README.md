# Dictionary spelling rules

Edit the locale's `*.rules.tsv` beside its model. A build copies it as
`<language>.rules.tsv` into that locale's directory. Keep it with the v2
weights, frequencies, pairs and credits. The locale in the header includes
the region, so the two Portuguese packages cannot be interchanged.

Use Hunspell first when possible. For an ordinary replacement, add a
`replacements` array of space-separated source and destination strings to
`language.json`. The builder extends the existing REP block and updates its
count without editing the upstream file. For example, Spanish
`cocreta croqueta` also covers the plural. Existing MAP declarations remain
in the upstream affix file. Use scoring rules for context or ranking, and
generation rules only for bounded whole-ending alternatives.

## Version 1

Use UTF-8 and literal tabs. The first line contains `ferrolex-rules-v1`
and the locale. Blank lines and lines beginning with # are ignored. Limit
each file to 16 KiB, 64 active lines and 512 bytes per active line.
The engine rejects a malformed table as a unit.

| Row | Meaning |
| --- | --- |
| generate FROM TO | Replace a nonempty suffix after a nonempty stem. Up to eight rules with alphabetic endings of up to 32 bytes. Hunspell checks the result, including suggestion restrictions. |
| keep fold=… | Prioritize a non-ASCII restoration before truncating expanded candidates. |
| score WEIGHT TEST… | Add a finite weight from −32 to 32 if all one to eight tests match. |
| late WEIGHT TEST… | Same, using the leader after all score rows. |
| calibration WEIGHT SCALE | Discount common candidates when scoring adjacent words with Tatoeba counts. |
| option NAME | Select a built-in search or scoring algorithm. |

Weights add within a stage. The leader stays fixed during each stage.
Prefix a test with ! to negate it. Comma-separated alternatives are
accepted by left, input and word.

| Test | Meaning |
| --- | --- |
| left=a,b or left=* | Previous word, lowercased, or any previous word |
| left-ending=es | Previous word with this ending and a nonempty stem |
| input=x,y or word=x,y | Suffix of the typo or candidate |
| initial=upper or initial=lower | Initial case of the typo |
| right=upper | Following word starts with an uppercase letter |
| edit=a:b, prefix=a:b, suffix=a:b | Replace one segment, prefix or suffix, preserving all other letters |
| has=accent | Candidate contains non-ASCII text |
| fold=accent | Removing supported diacritics gives the input |
| fold=v:b | Replace v with b in the input and compare to the folded candidate |
| fold=double | Remove one repeated ASCII key and compare to the folded candidate |
| longer=s, shorter=s | A related candidate with this suffix added or removed exists |
| inflection=ns | A candidate with one of these letters appended exists |
| swap=N | Supported adjacent swap in an input of at least N letters |
| count=N or count=leader | Candidate frequency reaches N or the current leader's frequency |
| pair=N | Pair with the preceding word occurs at least N times |
| guard=N | Require pair evidence if the leader's left pair occurs at least N times |

The search options are `expand` for nearby roots and affixed forms and
`full-search` for the larger search including compounds. Other options
select preservation of the dictionary lead (`protect-first`), regional
contractions (`regional`), capitalized nouns (`noun-evidence`), compensation
for an unseen leading swap (`initial-swap`) and unsupported word splits
(`split-penalty`). Use the existing locale files as examples.

Run `node scripts/build.mjs`, then run the native everyday and bundle tests
in Ferrolex with FERROLEX_WORDS set to this checkout and FERROLEX_BUNDLES
set to its dist directory. The pinned Node binding checks legacy behavior
and does not interpret these tables.
