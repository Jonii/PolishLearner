#!/usr/bin/env python3
"""Checks every form in the site's own tables against the dictionary (SGJP).

    pip install morfeusz2
    python3 tools/dictionary/check.py     needs node as well, for site.js

For each form: does the Grammatical Dictionary of Polish know it as this
cell of this word? What it does not confirm is listed. That is not always
a mistake (SGJP leaves out a few forms people use), but each new line
deserves a look.
"""
import collections
import json
import os
import subprocess
import sys

import morfeusz2

HERE = os.path.dirname(os.path.abspath(__file__))
morf = morfeusz2.Morfeusz(expand_tags=True)
CASE = {'NOM': 'nom', 'GEN': 'gen', 'DAT': 'dat', 'ACC': 'acc', 'INS': 'inst', 'LOC': 'loc', 'VOC': 'voc'}
PERSON = {'1': 'pri', '2': 'sec', '3': 'ter'}
# slot of an adjective or a past tense → number, genders
SLOT = {'m': ('sg', ('m1', 'm2', 'm3')), 'f': ('sg', ('f',)), 'n': ('sg', ('n',)), 'v': ('pl', ('m1',)), 'p': ('pl', ('m2', 'm3', 'f', 'n'))}
TAG = {'vn': 'ger:sg:nom', 'pp': 'ppas:sg:nom:m', 'pa': 'pact:sg:nom:m', 'ap': 'pcon', 'inf': 'inf', 'imps': 'imps'}
# SGJP has these under another word …
UNDER = {
    'wszyscy': ['wszystek'], 'pieniądze': ['pieniądz'], 'pełen': ['pełny'], 'ona': ['on'], 'ono': ['on'], 'oni': ['on'], 'one': ['on'],
    'patrzeć': ['patrzeć', 'patrzyć'], 'popatrzeć': ['popatrzeć', 'popatrzyć'],
}
# … and these not at all, though they are right.
FINE = {('siebie', 'ACC', 'się'), ('wkupić', 'pp', 'wkupiony')}


def paths(word):
    """Every way to read the whole word as a chain of (lemma, tag)."""
    graph = collections.defaultdict(list)
    for a, b, (form, lemma, tag, *_r) in morf.analyse(word):
        graph[a].append((b, (lemma.split(':')[0].lower(), tag.split(':'))))
    last = max(b for edges in graph.values() for b, _ in edges)

    def walk(node, chain):
        if node == last:
            yield chain
        for b, reading in graph[node]:
            yield from walk(b, chain + [reading])
    return list(walk(min(graph), []))


def confirmed(entry, key, form):
    name = entry.get('compOf') or entry['lemma'].replace(' się', '')
    lemmas = [w.lower() for w in UNDER.get(name, [name])]
    pos, cell = entry['pos'], key.split('.')
    for chain in paths(form.replace(' się', '')):
        (le, tag), rest = chain[0], [t for _, t in chain[1:]]
        if le not in lemmas or (entry.get('compOf') and tag[-1] != 'com'):
            continue
        if pos == 'verb' and cell[0] in ('past', 'cond'):
            number, genders = SLOT[cell[2]]
            if tag[0] != 'praet' or tag[1] != number or tag[2] not in genders:
                continue
            if cell[0] == 'cond':
                if not rest or chain[1][0] != 'by':
                    continue
                rest = rest[1:]
            person, num = cell[1][0], cell[1][1:]
            if (not rest) if person == '3' else (len(rest) == 1 and rest[0][:3] == ['aglt', num, PERSON[person]]):
                return True
            continue
        if rest:
            continue
        if pos == 'noun' and tag[0] in ('subst', 'depr', 'ger') and tag[1:3] == [cell[0], CASE[cell[1]]]:
            return True
        if pos == 'pron' and CASE[cell[0]] in tag:
            return True
        if pos == 'adj' and tag[0] in ('adj', 'ppas', 'pact') and tag[1:3] == [SLOT[cell[0]][0], CASE[cell[1]]] and tag[3] in SLOT[cell[0]][1]:
            return True
        if pos == 'verb':
            if cell[0] in ('pres', 'fut') and tag[0] in ('fin', 'bedzie') and tag[1:3] == [cell[1][1:], PERSON[cell[1][0]]]:
                return True
            if cell[0] == 'imp' and tag[:3] == ['impt', cell[1][1:], PERSON[cell[1][0]]]:
                return True
            if cell[0] in TAG and ':'.join(tag).startswith(TAG[cell[0]]):
                return True
    return False


def main():
    site = json.loads(subprocess.run(['node', os.path.join(HERE, 'site.js'), '--forms'], capture_output=True, text=True, check=True).stdout)
    missing, count = collections.OrderedDict(), 0
    for entry in site:
        for key, forms in entry['forms'].items():
            for form in forms:
                count += 1
                if (entry['lemma'], key, form) not in FINE and not confirmed(entry, key, form):
                    missing.setdefault(entry['lemma'], []).append(f'{key} {form}')
    print(f'{count} forms of {len(site)} words, {sum(map(len, missing.values()))} not confirmed by SGJP')
    for lemma, cells in missing.items():
        print(f'  {lemma}: {", ".join(cells[:8])}{" …" if len(cells) > 8 else ""}')
    return 1 if missing else 0


if __name__ == '__main__':
    sys.exit(main())
