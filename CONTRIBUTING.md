# Contributing

## Add a word

1. Find out which forms the word has. In a Hunspell dictionary, an entry is a word with flags,
   and each flag stands for a rule in the affix file (`original/*.aff`). `Tablet/Sm` is "Tablet"
   and "Tablets".
2. Add the entry to `languages/<locale>/words.dic`. The list is sorted; `pnpm check` tells you
   where an entry belongs.
3. Run `pnpm forms <locale>` and look for your word. All of its forms must be right.
4. Add a form to `tests/correct.txt`, and a likely misspelling with its correction to
   `tests/typos.tsv`.
5. Run `pnpm check`.

Common flags for German:

| Flag   | Forms                                      | Example                          |
| ------ | ------------------------------------------ | -------------------------------- |
| `S`    | -s                                         | `Podcast/Sm`                     |
| `N`    | -n                                         | `Wärmepumpe/Nm`                  |
| `E`    | -e                                         | `Femizid/EPSTm`                  |
| `P`    | -en                                        | `Inzidenz/Pm`                    |
| `T`    | -es                                        | `Femizid/EPSTm`                  |
| `F`    | -in, -innen, and the same with a large I   | `Gamer/FNSm`                     |
| `A`    | the endings of an adjective or participle  | `gestreamt/A`                    |
| `C`    | comparative and superlative                | `trashig/AC`                     |
| `DIXY` | the forms of a regular verb                | `streamen/DIXY`                  |
| `m`    | in lower case after a hyphen: -tablet      | almost all nouns                 |
| `ij`   | the first part of a compound               | `Cloud/ijm` for "Cloudanbieter"  |
| `moz`  | the last part of a compound, in lower case | `tablet/Smoz` for "Firmentablet" |

Be careful with `ij` and `moz` for short words. "Germ" (yeast) as a first part also allows "Germeinschaft", a typo of
"Gemeinschaft". Add the compounds that people use instead, such as "Germteig".

Common flags for American English: `S` for the plural or -s, `M` for 's, `D` for -ed, `G` for -ing. English
rules never double a consonant, so "hashtagged" is an entry of its own.

The flags for British English have the same letters, but other rules. `D` and `G` double a consonant after a short vowel.
This is wrong for a verb such as "blether", which takes `d` for -ed and -ing: `blether/Sd`. Look at `pnpm forms en_GB`.

Common flags for Spanish:

| Flag     | Forms                                                         | Example                                        |
| -------- | ------------------------------------------------------------- | ---------------------------------------------- |
| `S`      | the plural, also with a change such as z to c or a new accent | `tuit/S`, `exjuez/S` for "exjueces"            |
| `G`      | the feminine, singular and plural                             | `virólogo/GS` for "viróloga"                   |
| `RED`    | a regular verb with its participle                            | `teletrabajar/RED`                             |
| `IRD`    | the same with a change in the stem                            | `superpoblar/IRDÀ` for "superpuebla"           |
| `À`      | the infinitive with -lo, -la, -los, -las                      | `hackear/REDÀ` for "hackearlo"                 |
| `Ä`      | the gerund with -lo, -la, -los, -las                          | `geolocalizar/REDÀÄ` for "geolocalizándolo"    |
| `Â`, `Æ` | the infinitive and the gerund with -le, -les                  | `recordar/ÂÆ` for "recordarle", "recordándole" |
| `Á`      | the infinitive with -me, -te, -nos, -os                       | `trolear/REDÀÁ` for "trolearme"                |

The plural of many borrowed words does not follow the rule, so "routers" and "bitcoins" are entries of
their own. So are commands such as "olvídame": their flags would also add "publicadlo", which looks like
a typo of "publicado".

Common flags for French. A flag has two characters, and most of them also add the forms with l', d', and
qu':

| Flag           | Forms                                                      | Example                                |
| -------------- | ---------------------------------------------------------- | -------------------------------------- |
| `S.`           | the plural with -s                                         | `podcast/S.`                           |
| `X.`           | the plural with -x                                         | `microréseau/X.`, `nanocristal/X.`     |
| `F.`           | the feminine and the plurals                               | `écoconstruit/F.`, `réfractif/F.`      |
| `F+`           | the same with a doubled consonant                          | `néopaysan/F+` for "néopaysanne"       |
| `W.`           | the feminine and the plurals of words in -al and -eux      | `phygital/W.`, `écoanxieux/W.`         |
| `Fs`, `Fc`     | -eur with -euse, -teur with -trice                         | `vélotafeur/Fs`, `superpropagateur/Fc` |
| `a0p+`         | a regular verb in -er with its participle                  | `ubériser/a0p+`                        |
| `b0p+`, `c0p+` | the same with a change of e or é to è                      | `cyberharceler/b0p+`, `autogérer/c0p+` |
| `L'D'Q'`       | only l', d', and qu', for names and words without a plural | `iOS/L'D'Q'`                           |

`S.` does nothing for a word in -s, -x, or -z. Such a word is an entry without a flag, or with `L'D'Q'` if it
begins with a vowel. A word with two flags is two entries: `streamer/S.` and `streamer/a0p+`.

The original is the "classique" edition. It leaves out most spellings of the reform of 1990, such as
"connaitre", and so do we.

Common flags for Italian:

| Flag     | Forms                                                            | Example                           |
| -------- | ---------------------------------------------------------------- | --------------------------------- |
| `O`      | the plural of a noun in -o, also -chi, -ghi, and -i for -io      | `datterino/O`, `minigioco/O`      |
| `Q`      | the plural in -e, also -che and -ghe                             | `microplastica/Q`                 |
| `S`      | the plural of a word in -e                                       | `compostabile/S`                  |
| `R`      | the plural in -i of a word in -a; `QR` for both genders          | `microbioma/R`, `complottista/QR` |
| `n`      | the plural in -ci or -gi, also -ce or -ge for a word in -ia      | `neosindaco/n`, `videodenuncia/n` |
| `o`, `p` | all forms of an adjective in -o, or in -co and -go with -ci, -gi | `divisivo/o`, `domotico/p`        |
| `ALKh`   | a regular verb in -are, `LKh` for the commands with a pronoun    | `taggare/ALKhI` for "taggalo"     |
| `I`      | the infinitive with a pronoun                                    | `taggare/ALKhI` for "taggarlo"    |
| `D`      | the gerund with a pronoun                                        | `taggando/D` for "taggandolo"     |
| `T`      | l', dell', all', quest', and the like before a vowel or h        | `outfit/T`                        |
| `U`      | un' and ciascun', only for feminine words                        | `app/TU`                          |
| `X`      | m', t', s', c', v', and n' before a verb                         | `esternalizzare/ALKhTXI`          |
| `q`, `s` | bell', and buon' for feminine words                              | `outfit/Tq`, `app/TUqs`           |
| `r`      | brav', for people                                                | `influencer/TUqrs`                |

The infinitive, the participle, and the gerund of a verb are entries of their own: `taggare/ALKhI`,
`taggato/o`, `taggando/D`. An adjective in -o that begins with a vowel has one entry for each gender,
because only the singular takes l': `esodato/OT`, `esodata/QTU`. An adjective in -e has one entry:
`abbonabile/STU`. The prefix flags look at the first letter, not at the sound, so "l'FBI" is an entry of
its own. They do not know accented letters either: "l'équipe" is an entry of its own too.

Italian does not add -s to borrowed words: the plural of "influencer" is "influencer". The exceptions are
words that Italian took over with it, such as "tacos" and "desaparecidos".

Common flags for Dutch. A flag has two characters:

| Flag           | Forms                                                                                        | Example                              |
| -------------- | -------------------------------------------------------------------------------------------- | ------------------------------------ |
| `Za`           | the plural -s                                                                                | `chatbot/Za`                         |
| `Zc`           | the plural -'s                                                                               | `burrata/Zc`                         |
| `Zb`           | the plural -en, also -ën for a word in -ie                                                   | `andesiet/Zb`, `cardiomyopathie/Zb`  |
| `Ze`           | the same with a doubled consonant                                                            | `klimbos/Ze` for "klimbossen"        |
| `Zf`           | the same with one vowel instead of two                                                       | `alkaan/Zf` for "alkanen"            |
| `Zh`           | the same with z for s, or v for f                                                            | `passiefhuis/Zh` for "passiefhuizen" |
| `Zi`           | the plural -n                                                                                | `kinase/Zi`                          |
| `Ya`, `Yb`     | the diminutive -tje or -je and its plural                                                    | `drone/ZaYa`, `podcast/ZaYb`         |
| `Aa`           | the -e of an adjective                                                                       | `cytotoxisch/Aa`                     |
| `Al`, `Ar`     | the same with one vowel instead of two, or with v for f, z for s                             | `chiraal/Al`, `klimaatpositief/Ar`   |
| `Vi`           | an infinitive with -d and -de                                                                | `streamen/Vi`                        |
| `V3Vp`, `V3Vq` | the stem of a verb with -t and -de, or with -t and -te                                       | `livestream/V3Vp`, `swipe/V3Vq`      |
| `Ve`           | a participle with -e                                                                         | `gestreamd/Ve`                       |
| `PN`           | the genitive of a name                                                                       | `Agadir/PN`                          |
| `CaCb`         | the first or a middle part of a compound                                                     | `tweet/ZaCaCb` for "tweetgedrag"     |
| `Cc`           | the last part of a compound                                                                  | `app/ZaCcC1` for "weerapp"           |
| `Ce`           | like `CaCb`, for a word that ends in a vowel                                                 | `avocado/ZcCe` for "avocadosalade"   |
| `ClCw`         | an abbreviation that takes a hyphen in compounds                                             | `ALS/ClCw` for "ALS-patiënt"         |
| `C1` to `C5`   | with `Cc`, for a word that begins with a vowel: no compound if the vowels would run together | `app/ZaCcC1`                         |

Dutch writes compounds as one word, so give a word compound flags if people combine it freely. Then
look for new typos: with "bot" as a last part, for example, the checker would accept many wrong words.

The infinitive, the stem, and the participle of a verb are entries of their own. Write ĳ (one character)
for every ij in an entry, because the affix file turns every ij of a text into it: `dwergnĳlpaard/Zb`.

The original has about 7,900 entries with the flag `Fw`. It forbids these words, even if we add them. Only
`removed.dic` can allow one, see below.

Common flags for Polish. Each letter is a flag of its own, and a word needs all letters of its row:

| Flags               | Forms                                                            | Example                                     |
| ------------------- | ---------------------------------------------------------------- | ------------------------------------------- |
| `NQTs`              | a masculine thing with the genitive in -u                        | `backlog/NQTs`                              |
| `NOTs`              | the same with -a; `NOQTs` if people use both                     | `chromebook/NOTs`, `foodtruck/NOQTs`        |
| `D` in front        | for words in -l, -cz, -sz, -rz, and -ż                           | `esomeprazol/DNQTs`                         |
| `RSZz`              | the genitive in -u with a change in the stem                     | `superpodatek/RSZz` for "superpodatku"      |
| `NOTqs`, `NOToqs`   | a man, with the plural in -i or -y, or also in -owie             | `webdeweloper/NOTqs`, `limfolog/NOToqs`     |
| `NOTos`             | a last name                                                      | `Starmer/NOTos`                             |
| `X`                 | a name in -i                                                     | `Draghi/X` for "Draghiego"                  |
| `MNTq`              | a man in -a                                                      | `posthumanista/MNTq`                        |
| `PSZtz`, `COZtz`    | a man in -owiec, or in -anin                                     | `gravelowiec/PSZtz`, `Ochocianin/COZtz`     |
| `MNn`, `MNm`        | a feminine word in -a, or in -ka with -ek in the genitive plural | `ubikwityna/MNn`, `prompterka/MNm`          |
| `AMNn`, `ANnp`      | a feminine word in -cja, -sja, -zja, -la, or -ca, or in -ia      | `refaktoryzacja/AMNn`, `infodemia/ANnp`     |
| `AMNm`, `AMN`, `MN` | a feminine word in -rnia, in -wnia or -ea, or in -ość            | `sushiarnia/AMNm`, `mutowalność/MN`         |
| `UV`, `V`           | a neuter word in -o, -anie, or -enie, or in -um                  | `autoskalowanie/UV`, `kwarkonium/V`         |
| `XYbx`, `XYbxyc`    | an adjective, `b` with nie-; the second one for -ski with -sku   | `chatbotowy/XYbx`, `paralimpijski/XYbxyc`   |
| `BEGHJej`, `BGHJej` | an imperfective verb in -ować, with or without a passive         | `hodlować/BEGHJej`, `livestreamować/BGHJej` |
| `BEHJej`            | a perfective verb in -ować                                       | `zadeployować/BEHJej`                       |

The forms of a verb with nie- and those in -wszy are entries of their own: `niehodlowany/XYx`,
`niehodlowanie/UV`, `zadeployowawszy`. The affix file has no rule for an apostrophe, so every such form is an
entry: `George'a`, `George'owi`, `George'em`.

Common flags for Brazilian Portuguese:

| Flag     | Forms                                                     | Example                         |
| -------- | --------------------------------------------------------- | ------------------------------- |
| `p`      | the plural, also -ões for -ão, -ns for -m, and -is for -l | `burrata/p`, `conurbação/p`     |
| `a`      | the plural -s after a consonant, and -ãos for -ão         | `chatbot/a`, `guarda-mão/a`     |
| `f`      | the feminine and its plural                               | `cisgênero/fp`, `sojicultor/fp` |
| `b`      | the feminine -ã for -ão                                   | `octacampeão/pb`                |
| `H`, `m` | the adverb in -mente, `H` for words in -ico and -ário     | `antiemético/fpH`               |
| `XYPL`   | a regular verb with its participle and pronouns           | `gamificar/XYPL`                |
| `ZYPL`   | the same for -ear, -uzir, and -erir                       | `taguear/ZYPL`                  |
| `KPL`    | the same for -por, -air, and -uir                         | `superexpor/KPL`                |

Words in -s and -x, and borrowed words in -l such as "pitbull", get no flag. Their plural is an entry of
its own if it is different: "pitbulls". The apostrophe in an entry is ’, because the affix file turns
every ' into it: `queda-d’água`.

## Which words belong here

- Words that people use in ordinary texts and that dictionaries of the language accept, or would
  accept.
- No misspellings, even if they are common, and no spelling of another country: "colour" does not
  belong in `en_US`.
- No word that looks like a typo of a much more frequent one.
- Names only if they are known far beyond their field.
- Vulgar words, insults, and political catchwords follow the same rules as all others. Do not leave
  one out because of what it says. If it is strongly vulgar, add the flag for words that are never
  suggested: `n` in `de_DE`, `de_AT`, and `de_CH`, `!` in `en_GB`, `en_US`, and `pt_BR`, `--` in `fr_FR`, and `NS` in `nl_NL`. The
  affix files of `es_ES`, `it_IT`, and `pl_PL` have no such flag.

Do not copy words from a dictionary or website unless its content is in the public domain. By
contributing words or tests, you agree to the original word list’s terms in `language.json`
(`wordLicense` if present, otherwise `license`). Keep the original credits intact, update
`changed` and check the license header of `words.dic`.

## Change an original

The files in `original` are exact copies. If a word in there is wrong, tell its authors. To take a
newer version, replace the files and update `language.json`. `pnpm check` then reports the entries
of ours that the new version already has.

If a wrong entry stands in the way of one of our words, list it in `removed.dic`, exactly as it is in the
original. The build leaves it out. Keep this for words that many people write, and explain it in the
`README.md` of the language.

## Add a language

Copy the layout of an existing language. The license of the original must allow changes, and all of
its notices go to `original`. Add a `README.md` that explains what the original lacks, what you left out,
and why, with examples.

If a country has the same language as another one here, `include` in its `language.json` takes over the words
and tests of that one. Its own `words.dic` then only has the words of the country. `replace` changes the spelling of the
words that come from there:

```json
"include": { "from": "de_DE", "replace": { "ß": "ss" } }
```

A word that all countries use belongs in the language that the others include: add "Podcast" to `de_DE`, not to
`de_AT`. This only works if the affix files have the same flags.

## Pull requests

Titles follow [Conventional Commits](https://www.conventionalcommits.org), for example
`feat(de_DE): add words about energy`. Everything in this repository apart from the dictionaries
is in US English.

## Review a language

1. Look for gaps in recent writing and by topic. Check the original before adding a word.
   Write the entries yourself. Do not import third-party lists into our additions.
2. Put examples in backticks in the second column of the table under `## What was missing`.
   Run `pnpm check <locale>`. Each example must fail with the original and pass with our words.
3. Run `pnpm typos <locale>` and read each pair. The first spelling became acceptable,
   and the second is a frequent word someone might have meant. Keep genuine words unless
   they hide a common error. Add a regression to `tests/wrong.txt` for each error you fix.
4. Have two different AI models review every entry and its forms independently. Repeat
   both reviews for changed entries. Human review still matters.
5. Compare the built pair with Lucene. With Java 25 and the Rust toolchain installed,
   run these commands from a ferrolex checkout using the absolute path to this build.

   ```sh
   reference/lucene/run.sh target/words words=/path/to/ferrolex-words/dist/de_DE
   FERROLEX_LUCENE_PARITY="$PWD/target/words" cargo test --release -p ferrolex-hunspell --lib -- --ignored parity
   ```

The typo report reads wordfreq 3.1.1 from a checksum-verified source archive in `.cache` using curl and tar.
It tries single edits of the 5,000 most frequent words with at least three letters. A real word
can also be a typo, so CI does not reject these pairs. Keep frequency data and reports out of Git.
For a local JSON object mapping words to relative frequencies, run
`pnpm typos de_AT /path/to/frequencies.json 1000`. Nynorsk and Luxembourgish need local data.
Use `-` as the file name to change the limit with wordfreq.

For a partial review, run `pnpm forms <locale>` and record the first and last entries you
checked, the revision, and any questionable forms in a [bug report](https://github.com/sebastian-software/ferrolex-words/issues/new).
For [#19](https://github.com/sebastian-software/ferrolex-words/issues/19), include the language,
a short example sentence, the expected forms, and any alternative spelling. In Vietnamese,
distinguish tone placement from missing vocabulary. For Persian, preserve half-spaces.

## Build a release

Release Please opens one version PR on main, starting at 0.1.0. Enable PR creation for
GitHub Actions or configure `RELEASE_PLEASE_TOKEN` to trigger CI on those PRs.
After merge, the workflow checks the tagged dictionaries and uploads the contents of
`dist/release`. To retry an upload, run the Release workflow on the existing tag.

Run `pnpm package` locally with Node 24 and curl. The first run downloads three source
archives from ferrolex and checks their SHA-256 values. Later runs verify the cached files.
Run `node scripts/check-release.ts` to verify the complete set of packages with unzip.
