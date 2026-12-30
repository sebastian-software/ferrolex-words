"""Check the manifest and contents after running pnpm package."""
import hashlib
import json
from pathlib import Path
from zipfile import ZipFile

output = Path("dist/release")
files = json.loads((output / "manifest.json").read_text())["files"]
languages = sorted(path.parent for path in Path("languages").glob("*/language.json"))
assert [item["name"] for item in files] == [path.name + ".zip" for path in languages]
for item, language in zip(files, languages):
    path = output / item["name"]
    assert item["size"] == path.stat().st_size, path
    assert item["sha256"] == hashlib.sha256(path.read_bytes()).hexdigest(), path
    with ZipFile(path) as archive:
        assert archive.testzip() is None, path
        settings = json.loads(archive.read("language.json"))
        assert settings == json.loads((language / "language.json").read_text()), path
        assert settings["license"] == item["license"], path
        original = settings["original"]
        for file in (language / "original").iterdir():
            if file.name not in (original["aff"], original["dic"]):
                assert file.read_bytes() == archive.read(file.name), file
        notice = archive.read("NOTICE.txt").decode()
        assert original["origin"] in notice and settings["changed"] in notice, path
        assert "Authors of the changes: Sebastian Software GmbH and contributors" in notice, path
        assert f'Copyright {settings["changed"][:4]} Sebastian Software GmbH' in notice, path
        word_license = settings.get("wordLicense", settings["license"])
        assert f"License of the word additions (words.dic) and tests: {word_license}\n" in notice, path
        assert f"# License: {word_license}\n" in (language / "words.dic").read_text(), path
        if language.name == "fi_FI":
            assert settings["license"] == "CC0-1.0"
            assert archive.read("CC0-1.0.txt") == Path("LICENSES/CC0-1.0.txt").read_bytes()
            aff = archive.read("fi_FI.aff")
            assert b"LANG fi_FI\n" in aff and b"LANG sk_SK" not in aff and b"\nREP " not in aff
            upstream = (language / "original/fi_FI.aff").read_bytes()
            assert aff.endswith(upstream.split(b"LANG sk_SK\n", 1)[1])
        else:
            assert "CC0-1.0.txt" not in archive.namelist(), path
        assert archive.read(language.name + ".aff")
        if language.name == "bn_BD":
            upstream = (language / "original" / original["aff"]).read_text()
            expected = upstream.replace("ICONV 1\nICONV য় য়", "ICONV 3\nICONV য় য়\nICONV ড় ড়\nICONV ঢ় ঢ়")
            assert expected != upstream and archive.read("bn_BD.aff").decode().endswith(expected)
        if original.get("preserveAffix"):
            assert archive.read(language.name + ".aff") == (language / "original" / original["aff"]).read_bytes()
        if language.name == "ko_KR":
            name = "hunspell-dict-ko-0.7.94.tar.gz"
            assert archive.read(name) == (Path(".cache") / name).read_bytes()
            assert original["source"] in notice
        words = archive.read("words.dic")
        assert words and archive.read(language.name + ".dic").endswith(words), path
        if language.name == "sv_SE":
            assert original["attribution"] in notice, path
            assert original["origin"] in archive.read("SALDOM.txt").decode(), path
            assert archive.read("CC-BY-4.0.txt") == Path("LICENSES/CC-BY-4.0.txt").read_bytes()
            lines = archive.read("sv_SE.dic").splitlines()
            assert int(lines[0]) == len(lines) - 1, path
        if language.name.startswith("de_"):
            for name in ("igerman98-20161207.tar.bz2", "frami-20170108.tar.bz2"):
                assert archive.read(name) == (Path(".cache") / name).read_bytes()

codes = sorted({language.name[:2] for language in languages})
tables = json.loads((output / "manifest.json").read_text())["frequencies"]
assert [item["name"] for item in tables] == [f"{code}.freq.tsv" for code in codes]
for item in tables:
    path = output / item["name"]
    data = path.read_bytes()
    assert data == (Path("frequencies") / path.name).read_bytes()
    assert item["size"] == len(data)
    assert item["sha256"] == hashlib.sha256(data).hexdigest()
    assert item["license"] == "CC-BY-2.0-FR"
    lines = data.decode().splitlines()
    assert lines[0] == "# ferrolex-frequency-v1 " + path.name[:2]
    assert "Tatoeba" in lines[1] and "creativecommons.org/licenses/by/2.0/fr/" in lines[2]
    previous = ""
    for line in lines:
        if line.startswith("#"):
            continue
        word, count = line.split("\t")
        assert previous < word and word == word.lower() and int(count) >= 2, line
        previous = word
    assert previous

pairs = json.loads((output / "manifest.json").read_text())["pairs"]
assert [item["name"] for item in pairs] == [f"{code}.pairs.tsv" for code in codes]
for item in pairs:
    name = item["name"]
    data = (output / name).read_bytes()
    assert data == (Path("frequencies") / name).read_bytes()
    assert item["size"] == len(data) and item["sha256"] == hashlib.sha256(data).hexdigest()
    assert item["license"] == "CC-BY-2.0-FR"
    lines = data.decode().splitlines()
    assert lines[0] == "# ferrolex-pairs-v1 " + name[:2]
    previous = ("", "")
    for row in lines[1:]:
        if row.startswith("#"):
            continue
        left, right, count = row.split("\t")
        assert left and right and (left, right) > previous and 3 <= int(count) <= 2**32 - 1
        previous = left, right
    assert previous != ("", "")

assert json.loads((output / "manifest.json").read_text())["models"] == []
assert not list(output.glob("*.errors*.tsv"))
contextual = {"en_US", "de_DE", "de_AT"}
ranked = contextual | {"es_ES", "fr_FR", "pl_PL", "ru_RU", "tr_TR"}
for item in files:
    locale = item["name"][:-4]
    code = locale[:2]
    with ZipFile(output / item["name"]) as archive:
        actual = [name for name in archive.namelist()
                  if name == "RANKING.md" or name.endswith((".freq.tsv", ".pairs.tsv"))
                  or ".errors" in name]
        if locale not in ranked:
            assert item["ranking"] is None and not actual, locale
            continue
        model = code + ".errors-v2.tsv"
        context = locale in contextual
        assert item["ranking"] == dict(model=model, context=context,
                                       license="CC-BY-SA-4.0" if context else "CC-BY-2.0-FR")
        expected = {model: Path("models") / model, "RANKING.md": Path("models/NOTICE.md"),
                    code + ".freq.tsv": output / (code + ".freq.tsv")}
        if context:
            expected[code + ".pairs.tsv"] = output / (code + ".pairs.tsv")
        assert sorted(actual) == sorted(expected), locale
        for name, source in expected.items():
            assert archive.read(name) == source.read_bytes(), name
        header, weights, *edits = archive.read(model).decode().splitlines()
        assert header == f"ferrolex-errors-v2\t{code}"
        assert len(weights.split("\t")) == 13 and edits
        assert all(abs(float(v)) <= 1e6 for v in weights.split("\t"))
        seen = set()
        for row in edits:
            source, typed, value = row.split("\t")
            assert source != typed and (source, typed) not in seen and abs(float(value)) <= 1e6
            seen.add((source, typed))
