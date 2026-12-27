#!/usr/bin/env python3
"""Builds public/data/dictionary.js: words.tsv, plus what the site itself lacks.

words.tsv says which words the dictionary has, what they mean and how they
are built. Its second column is the kind of word: noun (with m1 m2 m3 f n),
verb ipf / pf / both, adj, num, prep; anything else (adv, conj, interj, part,
pred, and adj0 for adjectives like super) never changes its form.

The forms are not written by hand and not by a language model:
they come from Morfeusz 2 and its data, the Grammatical Dictionary of
Polish (SGJP, BSD licence).

    pip install morfeusz2 wordfreq        for this tool only, not for the site
    python3 tools/dictionary/build.py     needs node as well, for site.js

wordfreq orders the words (common ones first) and picks between variants.
Run it again after changing words.tsv, a word family or a verb table.
"""
import bisect
import collections
import json
import os
import re
import subprocess
import sys
import textwrap

import morfeusz2
import wordfreq

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'words.tsv')
OUT = os.path.join(HERE, '..', '..', 'public', 'data', 'dictionary.js')

morf = morfeusz2.Morfeusz(expand_tags=True)
freq = wordfreq.get_frequency_dict('pl', 'best')
CASES = ['nom', 'gen', 'dat', 'acc', 'inst', 'loc', 'voc']
UPPER = {'nom': 'NOM', 'gen': 'GEN', 'dat': 'DAT', 'acc': 'ACC', 'inst': 'INS', 'loc': 'LOC'}
# Marked in SGJP as characteristic of a region or style, rare, dated, incorrect …
# po_liczebniku: procent and not procentu, but only after a number, so only in the genitive plural.
MARKED = ('po_liczebniku', 'char', 'rzad', 'daw', 'przest', 'arch', 'niepopr', 'gwar', 'reg', 'książk', 'pot', 'pogard', 'poet')
MEN = ['m1', 'm2', 'm3']
VERB = ('inf', 'fin', 'praet', 'impt', 'imps', 'ger', 'pact', 'ppas', 'pcon', 'pant', 'bedzie')
# One word on the site, two in SGJP that decline differently: zamku of the castle, zamka of the lock.
BOTH = {'zamek', 'klon', 'czoło', 'pionek', 'tłok', 'bejsbol'}
# Places of which there are two: obie Ameryki, obie Koree.
TWO_OF = {'Ameryka', 'Korea', 'T-shirt'}
# And where only one of them is meant, its genitive (nominative plural for names): the lion, not the Bulgarian lew.
LIKE = {'lew': 'lwa', 'bal': 'balu', 'marsz': 'marszu', 'Małopolska': 'Małopolski', 'Gabriel': 'Gabrielowie', 'Grzegorz': 'Grzegorzowie',
        'Karol': 'Karolowie', 'Maciej': 'Maciejowie', 'kapuśniak': 'kapuśniaku', 'rzep': 'rzepu', 'bak': 'baku', 'odstać': 'odstoję'}
# SGJP's headword, where people use another form as the dictionary form.
UNDER = {p + 'przysiąc': p + 'przysięgnąć' for p in ('', 'za', 'po')}
TAGS = {'noun': 'subst', 'verb': VERB, 'adj': 'adj', 'adv': 'adv', 'num': 'num', 'prep': 'prep'}
# but these come second: moreli, pomarańczy; and nobody says these
SECOND = {'morel', 'pomarańcz'}
NEVER = {'susz', 'col', 'kol', 'czapel', 'niedol', 'niedól'}
# Forms SGJP allows that nobody uses, or that belong elsewhere: chmiela is the wedding song, not the hops.
WITHOUT = {('iloraz', 'pl:gen', 'ilorazy'), ('chmiel', 'sg:gen', 'chmiela'), ('małolat', 'pl:nom', 'małolatowie'), ('małolat', 'pl:voc', 'małolatowie')}
# Men with a second plural, the one things have, that people use as much or more: chłopaki next to chłopacy, anioły next to
# aniołowie. SGJP calls it "depreciative". With THINGS it is the accusative as well: urodziła bliźniaki.
AS_THINGS = {'chłopak', 'anioł', 'diabeł', 'ziom', 'ziomek', 'głupek', 'dupek', 'typek', 'gigant', 'mięczak', 'błazen', 'cham', 'dziad', 'chłop', 'nierób',
             'obibok', 'snob', 'świr', 'skurwysyn', 'nastolatek', 'bandzior', 'zbir', 'komuch', 'prawak', 'czarnuch', 'gnojek', 'sukinsyn', 'dzikus',
             'palant', 'prostak', 'oszołom', 'chojrak', 'cwaniaczek', 'kujon', 'smutas', 'prawiczek', 'żarłok', 'żółtodziób', 'klaun', 'sobowtór',
             'krasnolud', 'kopciuszek', 'wodnik', 'niejadek', 'maluszek', 'chłopczyk', 'małolat', 'urwis', 'niedowiarek', 'pięciolatek', 'trzylatek', 'człek', 'chwalipięta'}
THINGS = {'android', 'klasyk', 'osobnik', 'bliźniak', 'wnuk', 'wampir'}
warnings = []


def fr(form):
    return freq.get(form.lower(), 0)


def entries(word, kind):
    """All (form, tag, labels) of the entry of this word that fits the kind; of homonyms the commonest."""
    pos, *rest = kind.split()
    by = collections.OrderedDict()
    word = UNDER.get(word, word)
    for form, lemma, tag, names, labels in morf.generate(word):
        if not tag.startswith(TAGS[pos]) or tag.startswith(('adja', 'adjp', 'numcomp')):
            continue
        if lemma.split(':')[0] != word or tag.endswith(':neg') or (word, tag[6:12], form) in WITHOUT:
            continue
        by.setdefault(lemma, []).append((form, tag, labels))
    if pos == 'noun' and rest:
        # Berlin is a city (m3) and a surname (m1): the entry with the right gender. And podróż is listed as
        # feminine and, long ago, masculine, in one entry: the tables of the two must not mix.
        by = {k: v for k, v in by.items() if any(rest[0] in t.split(':') for _, t, _ in v)} or by
        same = MEN if rest[0] in MEN else [rest[0]]
        by = {k: [e for e in v if set(same) & set(e[1].split(':'))] or v for k, v in by.items()}
    if pos == 'verb' and rest and rest[0] in ('pf', 'ipf'):
        a = {'pf': 'perf', 'ipf': 'imperf'}[rest[0]]
        by = {k: v for k, v in by.items() if any(a in t.split(':') for _, t, _ in v)} or by
    if not by:
        return []
    if word in LIKE:
        cell = 'fin:sg:pri' if pos == 'verb' else 'subst:pl:nom' if LIKE[word].endswith('owie') else 'subst:sg:gen'
        has = {k: [e for e in v if e[1].startswith(cell)] for k, v in by.items()}
        by = {k: v for k, v in by.items() if pick(has[k], 1) == [LIKE[word]]} or {k: v for k, v in by.items() if LIKE[word] in [e[0] for e in has[k]]} \
            or warnings.append(f'{word}: no {LIKE[word]}') or by
    if word in BOTH:
        return [e for v in by.values() for e in v]
    return max(by.values(), key=lambda v: sum(fr(f) for f in {x[0] for x in v}))


def pick(forms, limit=2, word='', share=0.08, stem=''):
    """The usual form first, then a real alternative if there is one. Of forms nobody counted, one with this stem."""
    plain = [f for f, t, labels in forms if not any(m in l for l in labels for m in MARKED[t.startswith('subst:pl:gen'):])]
    # fal, not fali: "char." is the genitive plural that looks like no other form, and with feminine nouns the usual one
    own = [f for f, t, labels in forms if t.startswith('subst:pl:gen:f') and any('char' in l for l in labels) and f not in SECOND | NEVER]
    late = [f for f, _, _ in forms if f in SECOND]
    if late and plain:
        return list(dict.fromkeys(plain[:1] + late))
    if own and plain and re.search('^[^A-Z].*la$', word):
        return list(dict.fromkeys(own + plain))[:limit]
    # niań before niani: both are marked, but only one of them as rare
    cand = list(dict.fromkeys(plain or [f for f, _, labels in forms if not any('rzad' in l for l in labels)] or [f for f, _, _ in forms]))
    if not cand:
        return []
    cand.sort(key=lambda f: (-fr(f), not f.startswith(stem)))
    top = fr(cand[0])
    # kopalni or kopalń, sukni or sukien: the second is heard less only because the first is half the singular as well
    if own and re.search('^[^A-Z].*nia$', word) and fr(own[0]) > 0.02 * top:
        return list(dict.fromkeys(cand[:1] + own))[:limit]
    return [f for i, f in enumerate(cand) if i == 0 or (fr(f) > share * top and i < limit)]


def common_stem(word, cells):
    """The longest beginning shared by the word and all its forms."""
    return os.path.commonprefix([word] + [f for c in cells if c for f in c])


def cell(stem, forms):
    return '/'.join(f[len(stem):] or '0' for f in forms) if forms else '-'


def ending(word, stem):
    return word[len(stem):] or '0'


# ── One word → (stem, pattern) ──

def noun(word, es, want=None):
    if not es:    # listed in SGJP under a singular: obchody, zarobki
        lemma = next((le for _, _, (o, le, t, *_r) in morf.analyse(word) if t.startswith('subst:pl:nom')), None)
        es = [(f, t, l) for f, le, t, n, l in morf.generate(lemma.split(':')[0]) if le == lemma and t.startswith('subst:pl')] if lemma else []
    if not es:    # listed only as the -nie noun of its verb: naśladowanie
        verb = next((le for _, _, (o, le, t, *_r) in morf.analyse(word) if t.startswith('ger:sg:nom')), None)
        es = [(f, t.replace('ger:', 'subst:'), l) for f, le, t, n, l in morf.generate(verb.split(':')[0]) if le == verb and re.match('ger:.*:aff', t)] if verb else []
    # żółtodzioba is what people write, so it is żółtodziobem as well, not żółtodzióbem, though SGJP allows both
    met = max((e[0] for e in es if e[0] != word), key=fr, default='')
    stem = re.sub('(owi|owie|ami|ach|em|om|ów|ie|[aeiouyąęó])$', '', met) if fr(met) else ''

    def forms(num, case):
        here = [e for e in es if e[1].startswith(f'subst:{num}:{case}')]
        # ogórek: the usual ogórka first, then ogórek, which people also say. By frequency alone the
        # second would win, because it is the dictionary form too.
        mine = pick([e for e in here if want in e[1].split(':')], stem=stem) if want in ('m2', 'm3') else []
        return list(dict.fromkeys(mine + pick(here, stem=stem)))[:2] if mine else pick(here, word=word, stem=stem)

    rows = [[forms(num, c) for c in CASES] for num in ('sg', 'pl')]
    if word in AS_THINGS | THINGS:
        other = [f for f, _, t, _, _ in morf.generate(word) if t.startswith('depr:pl:nom')]
        for i, c in enumerate(CASES):
            if c == CASES[0] or c.startswith('voc') or (c.startswith('acc') and word in THINGS):
                rows[1][i] = sorted(dict.fromkeys(rows[1][i] + other), key=lambda f: (-fr(f) * (3 if f in other else 1), f not in other))[:2]      # but not the diabli of the expressions
    if want == 'm1' and rows[1][0][:1] == [word]:      # two foresters are leśniczowie, though leśniczy is allowed as well
        owie = [f for f, t, labels in es if t.startswith('subst:pl:nom') and f.endswith('owie') and not labels]
        for i in (0, 6) if owie else ():
            rows[1][i] = owie[:1] + [word]
    cells = rows[0] + rows[1]
    if not any(cells):
        return None
    stem = common_stem(word, cells)
    side = [' '.join(cell(stem, c) for c in row) if any(row) else '' for row in rows]
    tags = [e[1].split(':') for e in es]
    gender = 'pt' if not any(rows[0]) else next((g for g in (want, 'm1', 'm2', 'm3', 'f', 'n') if any(g in t for t in tags)), 'n')
    return 'n' + gender, stem, f'{ending(word, stem)}|{side[0]}|{side[1]}'


def passive(es):
    return any(e[1].startswith('ppas') for e in es)


def verb_cells(es):
    def g(*starts):
        return pick([e for e in es if e[1].startswith(starts)])

    # znikł next to zniknął, zanikła next to zaniknęła: SGJP calls the short one rare, but people write it. Nobody writes błysł.
    was = {(e[0], any('rzad' in l for l in e[2])) for e in es if e[1].startswith('praet')}
    rare, usual = (sum(fr(f) for f, r in was if r == which) for which in (True, False))

    def praet(num, gender, agl=False):
        here = [e for e in es if e[1].startswith(f'praet:{num}:{gender}') and e[1].endswith(':agl') == agl]
        return pick([(f, t, [l for l in labels if 'rzad' not in l]) for f, t, labels in here] if rare > 0.05 * usual else here, share=0.005)

    def orders():
        """Nie przezięb się! Many orders are in no list of frequent words. Where SGJP has several and none is counted, two: przezięb and przeziębij."""
        one = g('impt:sg:sec')
        if one and not fr(one[0]):
            every = [e for e in es if e[1].startswith('impt:sg:sec')]
            one = sorted(dict.fromkeys(e[0] for e in every if not e[2]) or one, key=lambda f: ('ą' in f[-3:], len(f)))[:2]
        if now[0] and now[0][0].endswith('uję'):        # ofiarowuję, so ofiarowuj and not ofiarowywaj
            one = [f for f in dict.fromkeys(e[0] for e in es if e[1].startswith('impt:sg:sec')) if f.endswith('uj')] or one
        return [one] + [list(dict.fromkeys(one_ + end for one_ in one if any(e[0] == one_ + end and e[1].startswith(tag) for e in es)))
                        for tag, end in (('impt:pl:pri', 'my'), ('impt:pl:sec', 'cie'))]

    def present():
        """SGJP has chichoczę, chichoczesz … and chichocę, chichocesz … in one entry. Whichever is taken, all six must belong together."""
        persons = [(n, p) for n in ('sg', 'pl') for p in ('pri', 'sec', 'ter')]
        every = [[e for e in es if e[1].startswith((f'fin:{n}:{p}', f'bedzie:{n}:{p}'))] for n, p in persons]
        cells = [pick(some) for some in every]
        theme = {1: lambda f: f[:-2], 2: lambda f: f, 3: lambda f: f[:-2], 4: lambda f: f[:-3]}      # chichocze-sz, -, -my, -cie
        count = collections.Counter()
        for i in theme:
            for f, _, labels in every[i]:
                poor = min([1] + [w for mark, w in (('rzad', 0.05), ('niezal', 0.01)) if any(mark in x for x in labels)])     # oram, żebram
                shared = len({le.split(':')[0] for _, _, (_, le, *_r) in morf.analyse(f)}) > 1      # żebra: ribs
                count[theme[i](f)] += fr(f) * poor * (0.1 if shared else 1) + (1e-10 if poor == 1 else 0) + (1e-11 if 'cze' in f else 0)
        if not all(cells) or len(count) == 1:
            return cells
        main = count.most_common(1)[0][0]
        own = {0: (main[:-1] + 'ę', main + 'm'), 5: (main[:-1] + 'ą', main + 'ją')}
        for i, some in enumerate(every):
            mine = [f for f, _, _ in some if (f in own[i] if i in own else theme[i](f) == main)]
            also = [f for f in cells[i] if fr(f)] if len(cells[i]) > 1 or i == 5 else []       # wrzą, wrą
            cells[i] = list(dict.fromkeys(mine[:1] + also))[:2] or cells[i]
        return cells

    now = present()

    def used(form, tag):
        """SGJP has a passive participle for nearly every verb (czekany); keep those people write."""
        return form if any(fr(e[0]) for e in es if e[1].startswith(tag)) else []

    past, past1 = praet('sg', 'm1'), praet('sg', 'm1', True)
    pp = used(g('ppas:sg:nom:m1'), 'ppas')
    return {
        'pres': now,
        'imp': orders(),
        'past': [past, praet('sg', 'f'), praet('sg', 'n'), praet('pl', 'm1'), praet('pl', 'f')],
        'vn': used(g('ger:sg:nom'), 'ger'), 'pp': pp,
        'pa': used(g('pact:sg:nom:m1'), 'pact'), 'ap': used(g('pcon'), 'pcon'),
        'past1': past1 if past1 != past else [],
        # czekano: the site makes it from the participle (robiony, robiono) where there is one
        'imps': [] if pp else used(g('imps'), 'imps'),
    }


def verb(word, es):
    v = verb_cells(es)
    if not any(v['pres']) and not any(v['past']):
        return None
    groups = [v['pres'], v['imp'], v['past'], [v['vn']], [v['pp']], [v['pa']], [v['ap']], [v['past1']], [v['imps']]]
    stem = common_stem(word, [c for gr in groups for c in gr])
    text = '|'.join(' '.join(cell(stem, c) for c in gr) for gr in groups)
    pf = any('perf' in e[1].split(':') for e in es) and not any('imperf' in e[1].split(':') for e in es)
    return 'v' + ('pf' if pf else 'ipf'), stem, f'{ending(word, stem)}|{re.sub(r"([|]-)+$", "", text)}'


# SGJP compares nearly every adjective. Nobody says "more Sunday", and hardly anybody niechętniejszy for bardziej niechętny.
NO_MORE = set('''calszy czynniejszy dostateczniejszy górniejszy karniejszy obronniejszy plastyczniejszy przeciwniejszy
    przedniejszy ranniejszy rasowszy różniejszy stalszy starożytniejszy szaleńszy szanowniejszy tajniejszy wewnętrzniejszy
    winniejszy względniejszy zbędniejszy
    optymalniejszy przedziwniejszy przepyszniejszy przeróżniejszy odwieczniejszy elementarniejszy perfekcyjniejszy ostateczniejszy konieczniejszy
    cholerniejszy piekielniejszy kapitalniejszy opłakańszy kochańszy możliwszy rzeczywistszy dowolniejszy sporniejszy umyślniejszy prawowitszy
    rdzenniejszy walniejszy zasadniejszy pośpieszniejszy pochopniejszy lotniejszy brunatniejszy solidarniejszy słowniejszy prywatniejszy
    współcześniejszy osobistszy'''.split())


def adj(word, es):
    vir = pick([e for e in es if e[1].startswith('adj:pl:nom:m1:pos')])
    comps = [(f, t, l) for f, le, t, n, l in morf.generate(word) if t.startswith('adj:sg:nom:m1:com')]
    comp = pick(comps, 1)
    # kreatywniejszy, chwiejniejszy: rare or dated in SGJP, and nobody counted one. People say bardziej kreatywny.
    if comp and fr(comp[0]) < 1e-8 and all(any(m in x for x in l for m in ('rzad', 'daw', 'przest', 'fraz')) for f, _, l in comps if f == comp[0]):
        comp = []
    if not vir:   # not an adjective of its own in SGJP but a participle: otwarty, śpiący
        for _, _, (form, lemma, tag, *_r) in morf.analyse(word):
            if re.match(r'(ppas|pact):sg:nom:m1.*:aff', tag):
                same = tag.split(':')[0]
                vir = pick([(f, t, l) for f, le, t, n, l in morf.generate(lemma.split(':')[0]) if le == lemma and re.match(same + r':pl:nom:m1.*:aff', t)], 1)
                break
    if not vir and re.match('naj.*szy$', word):
        vir = [word[:-3] + 'si']
    if not vir:
        return None
    stem = common_stem(word[:-1], [vir])     # the last vowel says which kind of adjective it is
    more = ''
    if comp and comp[0] not in NO_MORE and not (word.startswith('nie') and fr(comp[0]) < 1e-8):
        more = ' ' + (comp[0][len(stem):] if comp[0].startswith(stem) else f'={comp[0]}')
    return 'a', stem, f'{ending(word, stem)} {cell(stem, vir)}{more}'


def num(word, es):
    """dwa: one row of cases; dwoje, troje (for children, mixed company) are words of their own.
    A form that not everything can be counted with says so: dwa;t (masculine and neuter), dwie;f, dwaj;v (men),
    trzy;x (all but men)."""
    together = not es       # SGJP has them among the forms of dwa, trzy
    if together:
        lemma = next((le for _, _, (o, le, t, *_r) in morf.analyse(word) if t.startswith('num:') and t.endswith(':col')), None)
        es = [(f, t, l) for f, le, t, n, l in morf.generate(lemma.split(':')[0]) if le == lemma] if lemma else []
    row, marks = [], []
    for c in CASES:
        here = [e for e in es if (t := e[1].split(':'))[0] == 'num' and c in t[2].split('.') and (t[-1] == 'col') == together]
        by = {k: usual([e for e in here if set(g) & set(e[1].split(':')[3].split('.'))]) for k, g in (('t', ('m2', 'm3', 'n')), ('f', ('f',)), ('v', ('m1',)))}
        row.append(list(dict.fromkeys(by['t'] + by['f'] + by['v'])))
        marks.append({f: {'t': ';t', 'f': ';f', 'v': ';v', 'tf': ';x'}.get(''.join(k for k in 'tfv' if f in by[k]), '') for f in row[-1]})
    if not any(row):
        return None
    stem = common_stem(word, row)
    return 'q', stem, f'{ending(word, stem)}|{" ".join("/".join(ending(f, stem) + m[f] for f in r) or "-" for r, m in zip(row, marks))}'


def usual(es):
    """Of a number all current forms: dwoma, dwiema, dwu; pięciu, pięcioma."""
    plain = [f for f, _, labels in es if not any(m in l for l in labels for m in MARKED)]
    return sorted(dict.fromkeys(plain or [f for f, _, _ in es]), key=lambda f: -fr(f))[:3]


TABLE = {'noun': noun, 'verb': verb, 'adj': adj, 'num': num}


# ── Everything ──

patterns = {}


def number(p):
    """The pattern's number, counting how often it is used."""
    kind, _, text = p
    slot = patterns.setdefault(f'{kind}|{text}', [len(patterns), 0])
    slot[1] += 1
    return slot[0]


def commonness(words):
    """How common each word is: [(kind, [(form, tag)])] → [frequency].
    Adding up its forms is not enough, for many a form belongs to several words: światła is “of light” or “enlightened”.
    So its count is shared out, by how often words of that kind turn up in that form (złość as a noun, or as an order to
    annoy somebody) and by how common the words are. That is what we are after, so it goes round until it settles."""
    cells = []                          # for each word: form → its cells
    owners = collections.defaultdict(list)
    for i, (kind, es) in enumerate(words):
        mine = collections.defaultdict(set)
        for f, tag in es:
            mine[f.lower()].add(':'.join(tag.split(':')[:3]) if tag.startswith('subst') else tag)
        cells.append(mine)
        for f in mine:
            owners[f].append(i)
    # danie is a dish, although dać has all its forms as well (the giving), and zmęczony next to zmęczyć an adjective:
    # a word with a line of its own keeps what it has, and the bigger one goes without. (Pewien is no smaller pewny.)
    for (kind, _), mine in zip(words, list(cells)):
        met = [f for f in mine if fr(f)]
        bigger = set.intersection(*(set(owners[f]) for f in met)) if met else ()
        for i in bigger:
            if len(cells[i]) > len(mine) and not kind == words[i][0] == 'adj':
                for f in mine:
                    if cells[i].pop(f, None):
                        owners[f].remove(i)

    # How words of a kind spread over their forms, seen on those that share none of them.
    clear = collections.defaultdict(list)
    for i, (kind, _) in enumerate(words):
        if sum(fr(f) for f in cells[i]) > 2e-6 and all(len(owners[f]) == 1 for f in cells[i]):
            clear[kind].append(i)
    usual = {}
    for kind, some in clear.items():
        share = collections.defaultdict(lambda: 1.0)
        for _ in range(4):
            new = collections.Counter()
            for i in some:
                total = sum(fr(f) for f in cells[i])
                for f, cs in cells[i].items():
                    of = sum(share[c] for c in cs)
                    for c in cs:
                        new[c] += fr(f) / total * share[c] / of
            share = collections.defaultdict(lambda: 1e-6, {c: n / len(some) + 1e-6 for c, n in new.items()})
        usual[kind] = share

    chance = []                         # for each word: form → how likely this one is
    for i, (kind, _) in enumerate(words):
        variants = collections.Counter(c for cs in cells[i].values() for c in cs)
        share = usual.get(kind) or collections.defaultdict(lambda: 1.0)
        p = {f: sum(share[c] / variants[c] for c in cs) for f, cs in cells[i].items()}
        total = sum(p.values())
        chance.append({f: x / total for f, x in p.items()})

    sure = [sum(fr(f) for f in p if len(owners[f]) == 1) + 1e-12 for p in chance]
    common = [n + sum(fr(f) / len(owners[f]) for f in p if len(owners[f]) > 1) for n, p in zip(sure, chance)]
    shared = [(fr(f), [(i, chance[i][f]) for i in own]) for f, own in owners.items() if len(own) > 1 and fr(f)]
    # What a word has to itself says best how common it is: nobody writes śmiecił, so śmieci is rubbish, not “he litters”.
    alone = [sum(x for f, x in p.items() if len(owners[f]) == 1) for p in chance]
    known = [n / a if a > 0.3 else None for n, a in zip(sure, alone)]
    for _ in range(40):
        new = sure[:]
        weight = [k or c for k, c in zip(known, common)]
        for n, own in shared:
            of = sum(weight[i] * x for i, x in own)
            for i, x in own:
                new[i] += n * weight[i] * x / of
        common = new
    return common


def participle(word):
    """The forms of an adjective that SGJP only knows as a participle: zatłoczony, from zatłoczyć."""
    verbs = {(le, t.split(':')[0]) for _, _, (_, le, t, *_r) in morf.analyse(word) if t.startswith(('ppas', 'pact')) and 'aff' in t}
    return [(f, ':'.join(['adj', *t.split(':')[1:4], 'pos'])) for le, sort in verbs for f, l, t, *_r in morf.generate(le)
            if l == le and t.startswith(sort) and 'aff' in t]


def compare(adverb, little):
    """szybko → szybciej, najszybciej. The site finds the English (PL.graded)."""
    if 'adv' not in {t.split(':')[0] for _, le, t, _, _ in morf.generate(adverb)} or adverb == 'podle':      # podlej: water the flowers
        return
    common = False
    for grade in ('com', 'sup'):
        f = pick([(f, t, l) for f, le, t, n, l in morf.generate(adverb) if t == f'adv:{grade}'], 1)
        common = bool(f) and (common or fr(f[0]) > 5e-8)      # not niedalej; but najzimniej, since zimniej is common
        if common:
            little.setdefault(f[0], f'={grade} {adverb}')


def main():
    site = json.loads(subprocess.run(['node', os.path.join(HERE, 'site.js')], capture_output=True, text=True, check=True).stdout)
    known = set(site['tables']) | set(site['lines'])
    cuts = json.loads(subprocess.run(['node', os.path.join(HERE, 'cut.js')], capture_output=True, text=True, check=True).stdout)

    def line(word, middle, base, pair):
        """roz-|wiąza|-nie 12 solution <rozwiązać ~NOM:vn #what the pieces mean"""
        pieces, rule, meanings = cuts.get(word, (word, None, None))
        extra = ''.join(f' {mark}{x}' for mark, x in (('<', base), ('=', pair), ('~', rule), ('#', meanings)) if x and x != '-')
        return f'{pieces} {middle}{extra}'

    rows = [l.rstrip('\n').split('\t') for l in open(SRC, encoding='utf-8') if l.strip() and not l.startswith('#')]
    words, families, fills, little, about, preps = [], [], [], {}, {}, {}
    counted, relatives = [], []         # the same words, those of the families, then those of the site, with their forms: for commonness()

    for word, kind, gloss, base, pair, _ in rows:
        pos = kind.split()[0]
        # koło is on the site as "near"; the wheel still gets its table.
        if word in (site['tables'] if pos in TABLE else known):
            warnings.append(f'{word}: the site has this word already')
            continue
        if pos in TABLE:
            # Londyńczyk: a capital since the spelling reform of 2026; SGJP may still have the old spelling.
            as_listed = next((w for w in (word, word.lower()) if entries(w, kind)), word)
            es = entries(as_listed, kind)
            # There is one Gaza, and gauze is not counted. Their plurals would only be in the way: gaz is gas.
            if 'singular only' in kind or (re.match('noun (m2|m3|f|n)$', kind) and word[0].isupper() and not re.search('woman|name', gloss) and word not in TWO_OF):
                es = [e for e in es if not e[1].startswith('subst:pl')]
            p = TABLE[pos](as_listed, es, *(kind.split()[1:2] if pos == 'noun' else []))
            if not p:
                warnings.append(f'{word}: no forms found for "{kind}"')
                continue
            words.append((es, word, number(p), (gloss, base, pair)))
            counted.append((kind, [(f, t) for f, t, _ in es] or participle(word) or [(word, 'word')]))
        elif pos == 'prep':
            tags = [t for _, _, (o, le, t, *_r) in morf.analyse(word) if t.startswith('prep:')]
            for c in dict.fromkeys(c for t in tags for c in t.split(':')[1].split('.')):
                preps.setdefault(word, {})[UPPER[c]] = gloss
        else:
            little[word] = gloss
            about[word] = (gloss, base)
            if pos == 'adv':
                compare(word, little)

    alone = set()       # verbs that are never done to anything: SGJP knows no passive participle of them
    have = {w for _, w, _, _ in words}
    for word, pos in site['members']:
        pos, *sex = pos.split()
        if word in have or pos not in ('n', 'adj', 'v'):
            continue
        kinds = {'n': ['noun', 'adj'], 'adj': ['adj', 'noun'], 'v': ['verb']}[pos]
        if sex:
            es = entries(word, f'noun {sex[0]}')
            p = noun(word, es, sex[0])
            if p:
                families.append((word, number(p)))
                relatives.append((f'noun {sex[0]}', [(f, t) for f, t, _ in es]))
                continue
        # Warszawiak, like Londyńczyk
        es, k, p = next((found for w in dict.fromkeys([word, word.lower()]) for k in kinds for es in [entries(w, k)] for found in [(es, k, TABLE[k](w, es))] if found[2]), (None,) * 3)
        if p:
            families.append((word, number(p)))
            relatives.append((k, [(f, t) for f, t, _ in es] or participle(word)))
            if k == 'verb' and not passive(es):
                alone.add(word)
        else:
            warnings.append(f'{word}: family word without a table')

    alone |= {word for word, kind, *_ in rows if kind.startswith('verb') and not passive(entries(word.replace(' się', ''), kind))}

    # Participles the site's own verb tables leave out: mieć → mając, mający
    for word, (asp, *cells) in site['verbs'].items():
        es = entries(word.replace(' się', ''), f'verb {"pf" if asp == "pf" else "ipf"}')
        if es and not passive(es):
            alone.add(word)
        v = verb_cells(es) if es else {}
        extra = [f'{k}={"/".join(v[k])}' for k in ('vn', 'pp', 'pa', 'ap', 'imps') if v.get(k) and k not in cells]
        if extra:
            fills.append(f'{word.replace(" ", "_")} {" ".join(extra)}')

    for adverb in site['adverbs']:
        compare(adverb, little)
    for w in known:
        little.pop(w, None)

    # Often used patterns get the short numbers.
    order = sorted(patterns, key=lambda k: -patterns[k][1])
    renum = {patterns[k][0]: i for i, k in enumerate(order)}
    own = [(word, kind) for word, kind in site['own'] if kind.split()[0] in TABLE]
    for word, kind in own:
        counted.append((kind, [(f, t) for f, t, _ in entries(word, kind)] or [(word, 'word')]))
    counted += [('line', [(w, 'line')]) for w in {*site['lines'], *little} if ' ' not in w]
    counted[len(words):len(words)] = relatives
    common = commonness(counted)
    words = [x for _, x in sorted(zip(common, words), key=lambda x: -x[0])]
    # How rare a word is, is its place in the order of all words, whether they stand here or in a family. Those the site has
    # written out by hand are common ones; for the few that are not, the place is given too.
    order_of = sorted(-n for n in common[:len(words) + len(families)])
    places = [round(bisect.bisect_left(order_of, -n) / 100) for n in common]       # in hundreds, that is close enough
    families = [(w, n, k) for (w, n), k in zip(families, places[len(words):])]
    rare = sorted((k, w) for (w, _), k in zip(own, places[len(words) + len(families):]) if k > 10 and w.islower())

    def block(lines):
        text = '\n'.join(lines)
        assert '`' not in text and '${' not in text
        return f'`\n{text}\n`'

    alone = textwrap.fill(' '.join(sorted({w.replace(' się', '') for w in alone})), 150)
    prep_lines = [f'  {w}: {{ {", ".join(f"{c}: {json.dumps(g, ensure_ascii=False)}" for c, g in cs.items())} }},' for w, cs in sorted(preps.items())]
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write(f'''/* ═══════════════════════════════════════════════════════════════
   data/dictionary.js — {len(words)} more common words, and tables for
   the {len(families)} family words that had none

   Written by tools/dictionary/build.py. Do not change it by hand:
   change tools/dictionary/words.tsv and build again.

   Forms: Grammatical Dictionary of Polish (SGJP) through Morfeusz 2,
   © Zygmunt Saloni, Włodzimierz Gruszczyński, Marcin Woliński,
   Robert Wołosz, Danuta Skowrońska, Zbigniew Bronk; BSD licence.

   patterns   what each kind of word adds to its stem
              (0 nothing, - no such form, / variants)
   words      word in pieces, pattern number, meaning, <built from
              =aspect partner ~rule of the site #what each piece means
              here (empty: as elsewhere); the commonest first
   families   word, pattern number, place in the order of all words, in
              hundreds; the meaning is in the family
   rare       the site's own words that are not common, and their place
   verbs      participles for the site's own verbs
   alone      verbs without a passive participle: nothing is done to anything
   little     words that never change, written the same way
   ═══════════════════════════════════════════════════════════════ */

PL.dictionary({{
patterns: {block(order)},
words: {block(line(w, f'{renum[n]} {gloss}', base, pair) for _, w, n, (gloss, base, pair) in words)},
families: {block(f"{w} {renum[n]} {k}" for w, n, k in families)},
rare: {block(f"{w} {k}" for k, w in rare)},
verbs: {block(fills)},
alone: {block([alone])},
little: {block(line(w, g, about.get(w, (g, None))[1], None) for w, g in sorted(little.items()))},
prepositions: {{
{chr(10).join(prep_lines)}
}},
}});
''')
    print(f'{len(words)} words, {len(families)} family tables, {len(fills)} verbs completed, {len(order)} patterns, '
          f'{len(little)} unchanging words, {len(preps)} prepositions, {os.path.getsize(OUT) // 1024} KB')
    for w in warnings:
        print('  !', w)


if __name__ == '__main__':
    sys.exit(main())
