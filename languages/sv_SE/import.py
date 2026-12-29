"""Rebuild the checked-in Swedish word forms from the pinned SALDOM snapshot."""
import hashlib
import json
from pathlib import Path
import sys
import xml.etree.ElementTree as ET

directory = Path(__file__).resolve().parent
source = json.loads((directory / "language.json").read_text())["original"]
path = Path(sys.argv[1])
digest = hashlib.sha256()
with path.open("rb") as stream:
    for block in iter(lambda: stream.read(1024 * 1024), b""):
        digest.update(block)
if digest.hexdigest() != source["sha256"]:
    sys.exit("Unexpected SALDOM checksum")

words = set()
for _, entry in ET.iterparse(path):
    if entry.tag != "LexicalEntry":
        continue
    for form in entry.findall("WordForm"):
        fields = {f.get("att"): f.get("val") for f in form.findall("feat")}
        tag = fields["msd"]
        # Exclude parts of multiword expressions and compound-only stems.
        if ":" in tag or tag in {"c", "ci", "cm", "sms"}:
            continue
        word = fields["writtenForm"]
        if all(part.isalpha() for part in word.split("-")):
            words.add(word)
    entry.clear()

with (directory / "original" / source["dic"]).open("w", encoding="utf-8", newline="\n") as out:
    print(len(words), file=out)
    for word in sorted(words):
        print(word, file=out)
