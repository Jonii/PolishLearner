#!/usr/bin/env python3
"""Which common Polish words does the site not know? The next ones for words.tsv.

    pip install morfeusz2 wordfreq
    python3 tools/dictionary/missing.py           among the 30,000 commonest forms
    python3 tools/dictionary/missing.py 60000     among more of them

Prints how much of ordinary running text the site can read, then what it
lacks: the dictionary forms Morfeusz gives, commonest first, with the forms
met. Much at the top is English, names and foreign scraps from the web:
wordfreq counts whatever people write. Words that are only common because
they are how others look without their Polish letters (gore, glos, wiec) are
better left out: the reader takes them for the word that was meant.
"""
import collections
import json
import os
import subprocess
import sys

import morfeusz2
import wordfreq

HERE = os.path.dirname(os.path.abspath(__file__))
UNREAD = """
const { PL } = require(process.argv[1]).content();
const words = JSON.parse(require('fs').readFileSync(0, 'utf8'));
console.log(JSON.stringify(words.filter(w => { const x = PL.analyze(w).tokens.find(y => y.readings); return !x || !x.readings[0].sure; })));
"""

count = int(sys.argv[1]) if len(sys.argv) > 1 else 30000
top = [w for w in wordfreq.top_n_list('pl', count) if any(c.isalpha() for c in w)]
often = {w: wordfreq.word_frequency(w, 'pl') for w in top}
unread = json.loads(subprocess.run(['node', '-e', UNREAD, os.path.join(HERE, '..', 'load.js')], input=json.dumps(top),
                                   capture_output=True, text=True, check=True).stdout)
lost = set(unread)
total = got = 0
for i, w in enumerate(top, 1):
    total += often[w]
    got += 0 if w in lost else often[w]
    if i in (1000, 5000, 10000, 20000) or i == len(top):
        print(f'of the {i} commonest forms: {100 * got / total:.1f}% of running text can be read')

morf = morfeusz2.Morfeusz(expand_tags=True)
words = collections.OrderedDict()
for w in unread:
    lemmas = {lemma.split(':')[0] for a, b, (_, lemma, tag, *_r) in morf.analyse(w) if a == 0 and b == 1 and tag not in ('ign', 'brev')}
    for lemma in lemmas:
        words.setdefault(lemma, []).append(w)
ranked = sorted(words.items(), key=lambda p: -sum(often[f] for f in p[1]))
print(f'\n{len(unread)} forms not known, of {len(ranked)} words Morfeusz knows:')
for lemma, forms in ranked:
    print(f'{lemma}\t{" ".join(forms)}')
