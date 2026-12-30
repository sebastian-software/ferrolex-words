# Swedish dictionary sources

For [#15](https://github.com/sebastian-software/ferrolex-words/issues/15) we chose
[Språkbanken’s SALDOM](https://sprakbanken.se/en/resources/saldom) on 2026-12-29.
The university publishes the morphology data under CC BY 4.0. We convert the
[2017 snapshot](https://doi.org/10.23695/agcm-ny22) directly and include the
attribution, changes and license in the ZIP. See the [import instructions](../languages/sv_SE/README.md).

The following notes from 2026-12-28 explain why we excluded DSSO and the merged
hunspell-sv dictionary. The outstanding questions apply to those sources only.

## DSSO 2.42

[LibreOffice imported DSSO 2.42](https://github.com/LibreOffice/dictionaries/commit/44f958e5773b8701b64af9aaba0c728d2418542b)
from [Göran Andersson's extension](https://extensions.libreoffice.org/assets/downloads/z/ooo-swedish-dict-2-42.oxt).
The archive I checked has SHA-256
`6f8c62461eb4c2cfe81628094c74ab6511918520047742f14e23dd440b99f45f`.
It contains editable Hunspell pairs for Sweden and Finland, two license notices
and extension metadata. I found no generator or intermediate word lists inside.

The notices credit Göran Andersson (2003–2019) and specify LGPL version 3.
[LGPL 3](https://spdx.org/licenses/LGPL-3.0-only.html) incorporates
[GPL 3](https://spdx.org/licenses/GPL-3.0-only.html). Section 1 of GPL 3 defines
source in terms of what the author uses to make changes. The remaining question
for Andersson is whether he maintained the Swedish pair directly. If he generated
it, request the matching inputs, build scripts and their terms. Check the source
offer against section 6 before distribution.

## Why switching mirrors does not resolve the question

[LibreOffice subsequently imported the yeager dictionary](https://github.com/LibreOffice/dictionaries/commit/4f1df64b2e8e14751aa7c2205d170ca016071315).
Its [2.42 version field](https://github.com/LibreOffice/dictionaries/blob/79195b017e6d70151337856c59e7d13d311d6630/sv_SE/description.xml)
alone cannot identify the original. The [yeager copyright inventory](https://github.com/yeager/hunspell-sv/blob/be3019cda05ae52822f6554e6e368cfb09979147/debian/copyright)
acknowledges missing provenance. Its [build script](https://github.com/yeager/hunspell-sv/blob/be3019cda05ae52822f6554e6e368cfb09979147/build.py)
starts with the merged dictionary.

- [KTH](https://folkets-lexikon.csc.kth.se/folkets/om.html) distributes Folkets
  Lexikon under [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/legalcode.en).
  The [combined import](https://github.com/yeager/hunspell-sv/commit/198fdf5dc5cf697ab75ed20deced443b82c0b989)
  added 18,052 entries from Folkets and SALDO without a per-entry source map.
  If protected material was adapted, section 4(b) requires ShareAlike terms.
  The blanket LGPL notice does not establish permission to relicense those adaptations.
- The [SALDO](https://spraakbanken.gu.se/en/resources/saldo) and
  [SALDOM](https://spraakbanken.gu.se/en/resources/saldom) download tables identify
  CC BY 4.0. The import commits cite CC BY 3.0, including the
  [morphology import](https://github.com/yeager/hunspell-sv/commit/4fbc7c0b5199ad44e060e7e2bebeadd6c127e560).
  Identify the actual snapshots and preserve their attribution and change notices.
- [Svenska Akademien](https://svenska.se/om/om-webbplatsen/) requires written
  permission for reuse of its website material in other products. The
  [import commit](https://github.com/yeager/hunspell-sv/commit/6bab3b3171ec8a466551ab4658c6088971ef4831)
  reports 43 SAOL additions. Its [candidate file](https://github.com/yeager/hunspell-sv/blob/6bab3b3171ec8a466551ab4658c6088971ef4831/saol15-words.txt)
  has 62 distinct non-comment lines including guesses. Neither a word match nor
  a count establishes copying. Request the actual provenance or permission before
  using this import. Deleting the candidate file leaves the merged data intact.
- The same commit also mentions translation memories and Datatermgruppen.
  Ask which entries were independently written, which were imported and under
  what terms. The [earliest revision](https://github.com/yeager/hunspell-sv/commit/91e1df6e746c09347b9f9b2622ed99850e88e3dd)
  already includes translation memory additions.

## Reproduce the overlap check

Use full local Git clones of yeager/hunspell-sv and LibreOffice/dictionaries.
Run the following from the yeager checkout. It compares exact dictionary lines,
including flags, and discards the Hunspell count header.

```bash
node --input-type=module <<'JS'
import { execFileSync } from "node:child_process";
function entries(repo, revision, path) {
  const data = execFileSync("git", ["-C", repo, "show", revision + ":" + path],
    { encoding: "utf8", maxBuffer: 64 * 1024 ** 2 });
  return new Set(data.trimEnd().split(/\r?\n/).slice(1));
}
const swedish = revision => entries(".", revision, "sv_SE.dic");
const added = swedish("198fdf5").difference(swedish("198fdf5^"));
const current = swedish("be3019cda05ae52822f6554e6e368cfb09979147");
const office = entries("../dictionaries", "79195b017e6d70151337856c59e7d13d311d6630",
  "sv_SE/dictionaries/sv_SE.dic");
console.log(added.size, added.intersection(current).size, added.intersection(office).size);
JS
```

Of 18,052 added lines, 18,050 remain in each snapshot. That count measures
overlap with the combined import. It cannot isolate the KTH subset.
