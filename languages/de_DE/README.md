# German: what we add

The original is igerman98 with the additions of Franz Michael Baumann ("frami"), the dictionary of
LibreOffice. Its words are from 2017. The basic vocabulary is good, so most gaps are newer than
that. The others are mostly short forms from spoken German and words of special fields.

## What was missing

| Kind                           | Examples                                                               |
| ------------------------------ | ---------------------------------------------------------------------- |
| The years since 2017           | `Lockdown`, `Coronatest`, `Ukrainekrieg`, `Homeoffice`, `Airfryer`     |
| Internet and phones            | `Chatbot`, `Influencer`, `Deepfake`, `gestreamt`, `WhatsApp`, `TikTok` |
| Spoken German                  | `runtergeladen`, `rüberkommen`, `rausgefallen`, `sowas`, `gehypt`      |
| Kitchen and home               | `Hummus`, `Feta`, `Misosuppe`, `Kürbissuppe`, `Lavalampe`              |
| Society                        | `gendern`, `nichtbinär`, `transfeindlich`, `Queerfeminismus`           |
| Colloquial and vulgar words    | `Tussi`, `Klugscheißerei`, `verkacken`, `Scheißwetter`, `Dulli`        |
| Short forms with an apostrophe | `geht's`, `gibt's`, `wär's`, `wenn's`, `so'ne`                         |
| Political catchwords           | `Covidiot`, `Besserwessi`, `Umvolkung`, `Wokeismus`                    |
| Medicine                       | `Makuladegeneration`, `Anaphylaxie`, `Sklerodermie`                    |
| Abbreviations                  | `SUV`, `DSGVO`                                                         |
| Compounds with our new words   | `Cloudanbieter`, `Podcastfolge`                                        |

About 350 entries are short forms with "runter-", "rüber-", "raus-", "rein-", and the like. The original
has some of them, but with gaps: it knows "rausgehen" and "herunterladen", but not "rausfinden" and
"runterladen".

## Left out on purpose

| Reason                               | Examples                                                           |
| ------------------------------------ | ------------------------------------------------------------------ |
| Would hide a typo of a frequent word | `matchen` ("machen"), `Lyse` ("Lese"), `daten` as a verb ("Daten") |
| Prepositions with an apostrophe      | `auf's`, `für's`, because "aufs" and "fürs" have none              |
| Short forms without the apostrophe   | `gibts`, which would hide a typo of "gibst"                        |
| Only used in Austria or Switzerland  | `Jänner`, `Traktandum`                                             |

## Good to know

Strongly vulgar words have the flag `n`: the dictionary accepts them, but never suggests them. The
original does the same with its own.

The original also has this flag for "na", so nobody got "na gut" for "nagut" or "na ja" for "naja". `removed.dic` takes
this entry out, and `words.dic` has the word without the flag.

Some of our nouns have the flag `F`, which also makes forms such as "GamerIn". The official spelling
does not have them, but the original does the same for its own words.

The German, Austrian and Swiss dictionaries accept both "Whatsapp" and "WhatsApp" and suggest
only the brand spelling "WhatsApp". They also allow suggestions for "hochsensibel" and its
inflected forms. The upstream entry suppresses these suggestions with the flag `n`.
