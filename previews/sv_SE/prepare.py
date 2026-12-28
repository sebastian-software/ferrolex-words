"""Fetch DSSO 2.42 locally. Only extract the Swedish files and original notices."""
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import subprocess
from zipfile import ZipFile

here = Path(__file__).resolve().parent
original = json.loads((here / "language.json").read_text())["original"]
cache = here.parents[1] / ".cache"
cache.mkdir(exist_ok=True)
archive = cache / "sv242.oxt"
data = archive.read_bytes() if archive.exists() else subprocess.check_output(
    ["curl", "-fsSL", "--retry", "3", original["origin"]]
)
if sha256(data).hexdigest() != original["sha256"]:
    raise SystemExit(f"Unexpected DSSO 2.42 checksum. Check {archive} and its source.")
if not archive.exists():
    archive.write_bytes(data)
directory = here / "original"
directory.mkdir(exist_ok=True)
with ZipFile(BytesIO(data)) as package:
    for name in ("dictionaries/sv_SE.aff", "dictionaries/sv_SE.dic",
                 "LICENSE_sv_SE.txt", "LICENSE_en_US.txt"):
        (directory / Path(name).name).write_bytes(package.read(name))
