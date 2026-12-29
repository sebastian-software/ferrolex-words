"""Rebuild standalone unigram counts from Tatoeba's detailed sentence exports."""
import bz2
from collections import Counter
import hashlib
from pathlib import Path
import re
import sys
import unicodedata

TOKEN = re.compile(r"[^\W\d_]+(?:'[^\W\d_]+)*")


def generate(path, language, code):
    counts = Counter()
    authors = set()
    with bz2.open(path, "rt", encoding="utf-8") as source:
        for line in source:
            _, lang, sentence, owner, _, _ = line.rstrip("\n").split("\t")
            if lang != code:
                raise ValueError(f"Unexpected language {lang}")
            if owner and owner != r"\N":
                authors.add(owner)
            text = unicodedata.normalize("NFC", sentence.replace("’", "'")).lower()
            counts.update(TOKEN.findall(text))
    with Path(f"frequencies/{language}.freq.tsv").open("w", encoding="utf-8", newline="\n") as out:
        print(f"# ferrolex-frequency-v1 {language}", file=out)
        print("# Derived token counts from Tatoeba contributors (CC BY 2.0 FR)", file=out)
        print("# https://tatoeba.org/en/downloads https://creativecommons.org/licenses/by/2.0/fr/", file=out)
        print(f"# https://downloads.tatoeba.org/exports/per_language/{code}/{code}_sentences_detailed.tsv.bz2", file=out)
        print("# Source SHA-256:", hashlib.sha256(path.read_bytes()).hexdigest(), file=out)
        print("# Unicode version:", unicodedata.unidata_version, file=out)
        print("# Sentence owners where recorded:", file=out)
        for author in sorted(authors):
            print("#", author, file=out)
        for word, count in sorted(counts.items()):
            if count >= 2:
                print(word, count, sep="\t", file=out)


LANGUAGES = {"de": "deu", "en": "eng", "es": "spa", "fr": "fra", "it": "ita"}


if __name__ == "__main__":
    directory = Path(sys.argv[1])
    for language in sys.argv[2:] or LANGUAGES:
        code = LANGUAGES[language]
        generate(directory / f"{code}.bz2", language, code)
