// A deliberately frequency-biased sample for the frequency_rank example.
import { execFileSync } from 'node:child_process';
import { SpellChecker } from '@ferrolex/node';
import { readLanguage, buildLanguage } from './languages.mjs';

const sample = `
import json, sys
from itertools import islice
from wordfreq import iter_wordlist
words = (w for w in iter_wordlist(sys.argv[1]) if w.isalpha() and 6 <= len(w) <= 12)
print(json.dumps(list(islice(words, 3000))))
`;

for (const locale of ['es_ES', 'fr_FR', 'it_IT']) {
  const language = readLanguage(locale);
  const { aff, dic } = buildLanguage(language);
  const checker = SpellChecker.fromHunspell(aff, dic, { tolerant: !!language.original.tolerant });
  const used = new Set([...language.tests.typos.flat(), ...language.tests.wrong]);
  const segmenter = new Intl.Segmenter(locale.replace('_', '-'));
  const words = JSON.parse(execFileSync('uv', [
    'run', '--no-project', '--with', 'wordfreq==3.1.1', 'python', '-c', sample, locale.slice(0, 2),
  ], { encoding: 'utf8' }));
  let count = 0;
  for (const word of words) {
    if (used.has(word) || !checker.check(word)) continue;
    const letters = [...segmenter.segment(word)].map(part => part.segment);
    if (letters.length < 3 || /[^\p{L}\p{M}]/u.test(word)) continue;
    const i = 1 + count % (letters.length - 2);
    switch (count % 3) {
      case 0: [letters[i], letters[i + 1]] = [letters[i + 1], letters[i]]; break;
      case 1: letters.splice(i, 1); break;
      default: letters.splice(i, 0, letters[i]);
    }
    const typo = letters.join('');
    if (used.has(typo) || checker.check(typo)) continue;
    used.add(typo);
    used.add(word);
    console.log([locale, typo, word].join('\t'));
    if (++count === 100) break;
  }
  if (count !== 100) throw new Error('Insufficient cases for ' + locale);
}
