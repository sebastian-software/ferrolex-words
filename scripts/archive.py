"""Store files in a stable order, independent of mtimes, permissions and zlib."""
from pathlib import Path
import sys
from zipfile import ZipFile, ZipInfo

with ZipFile(sys.argv[2], "w") as archive:
    for path in sorted(Path(sys.argv[1]).iterdir()):
        entry = ZipInfo(path.name)  # 1980-01-01, uncompressed
        entry.create_system = 3
        entry.external_attr = 0o100644 << 16
        archive.writestr(entry, path.read_bytes())
