"""Prepare the first 5,000 distinct spelling candidates for a locale."""
import json
import sys
import unicodedata as ud
from itertools import islice


def tokens(code, words):
    seen = set()
    for word in words:
        word = ud.normalize("NFC", word)
        if code == "el" and word.endswith("σ"):
            word = word[:-1] + "ς"
        if len(word) < 3 or not word[0].isalpha() or word in seen:
            continue
        if all(c.isalpha() or ud.category(c).startswith("M") for c in word):
            seen.add(word)
            yield word


if __name__ == "__main__":
    from wordfreq import available_languages, iter_wordlist

    code = sys.argv[1]
    words = iter_wordlist(code) if code in available_languages() else []
    print(json.dumps(list(islice(tokens(code, words), 5000))))
