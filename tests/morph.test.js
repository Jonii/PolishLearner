// Taking words apart: the pieces must add up, and known words must be cut in the right places.
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { PL } = require('../tools/load').content();

const cutOf = (form, ctx) => PL.parts(form, ctx).map(p => p.t || '∅').join('|');

test('the pieces of every form in the lexicon add up to the word', () => {
  let n = 0;
  Object.values(PL.LEX).forEach(L => Object.entries(L.forms).forEach(([key, forms]) => forms.forEach(form => {
    n++;
    assert.equal(PL.parts(form, { lemma: L.lemma, key }).map(p => p.t).join(''), form, `${L.lemma} ${key}`);
  })));
  assert.ok(n > 15000, `only ${n} forms checked`);
});

test('and so do the pieces shown with a card', () => {
  let n = 0;
  PL.ITEMS.forEach(it => {
    const parts = PL.cardParts(it);
    if (!parts) return;
    n++;
    assert.equal(parts.map(p => p.t).join(''), PL.wordOf(it), `${it.id} ${it.rule}`);
  });
  assert.ok(n > 10000, `only ${n} cards`);
});

test('what stands between the root and the suffix is not given the meaning of the suffix', () => {
  const pieces = w => PL.wordParts(PL.MEMBER[w][0]).filter(p => p.r === 'sfx').map(p => `${p.t}:${p.g}`).join(' ');
  assert.equal(pieces('zwyczajnie'), 'aj: n:(adjective) ie:-ly');
  assert.equal(pieces('zwykle'), 'l:(adjective) e:-ly');
  assert.equal(pieces('obowiązkowy'), 'k:thing ow:of …');
  PL.NESTS.forEach(nest => nest.members.forEach(m => {
    const g = PL.wordParts(m).filter(p => p.r === 'sfx' && p.g).map(p => p.g);
    assert.equal(new Set(g).size, g.length, `${m.w}: ${g.join(' + ')}`);
  }));
});

test('every family word is cut into parts that spell it', () => {
  PL.NESTS.forEach(nest => nest.members.forEach(m => {
    assert.equal(PL.wordParts(m).map(p => p.t).join(''), PL.unnumbered(m.w).replace(/ się$/, ''), `${nest.id}: ${m.w}`);
  }));
});

test('every prefix and root of a family word says what it means', () => {
  // Pieces nobody can gloss honestly in one word: the o- of zostać, the za- of zawody.
  const mute = ['zostać', 'zawody', 'zawodnik'];
  PL.NESTS.forEach(nest => nest.members.filter(m => !mute.includes(m.w)).forEach(m => {
    PL.wordParts(m).filter(p => p.r === 'pfx' || p.r === 'root').forEach(p => assert.ok(p.g, `${nest.id}: ${m.w}, piece ${p.t}`));
  }));
});

test('a prefix means the same in a word and in the words built on it', () => {
  const pre = w => PL.parts(w, { lemma: w }).filter(p => p.r === 'pfx').map(p => p.g).join(' + ');
  assert.equal(pre('odpowiedzieć'), 'back + done');
  assert.equal(pre('podpis'), pre('podpisać'));
  assert.notEqual(pre('przepis'), pre('przepisać'));   // written beforehand; write over again
  assert.equal(pre('nieunikniony'), 'not + ' + pre('uniknąć'));
});

test('no form is left without a root', () => {
  Object.values(PL.LEX).filter(L => !L.hidden).forEach(L => Object.entries(L.forms).forEach(([key, forms]) => forms.forEach(form => {
    const roots = PL.parts(form, { lemma: L.lemma, key }).filter(p => p.r === 'root');
    assert.ok(roots.length && roots[0].t.length, `${form} (${L.lemma} ${key})`);
  })));
});

const NOUNS = [
  ['kawę', 'kawa', 'sg.ACC', 'kaw|ę'], ['kaw', 'kawa', 'pl.GEN', 'kaw|∅'], ['kobiecie', 'kobieta', 'sg.LOC', 'kobieci|e'],
  ['ręce', 'ręka', 'sg.LOC', 'ręc|e'], ['rąk', 'ręka', 'pl.GEN', 'rąk|∅'], ['rękoma', 'ręka', 'pl.INS', 'ręk|oma'],
  ['domu', 'dom', 'sg.GEN', 'dom|u'], ['stole', 'stół', 'sg.LOC', 'stol|e'], ['rokiem', 'rok', 'sg.INS', 'roki|em'],
  ['lat', 'rok', 'pl.GEN', 'lat|∅'], ['tygodnie', 'tydzień', 'pl.NOM', 'tygodni|e'], ['mieście', 'miasto', 'sg.LOC', 'mieści|e'],
  ['ludzie', 'człowiek', 'pl.NOM', 'ludzi|e'], ['ludzi', 'człowiek', 'pl.GEN', 'ludz|i'], ['ludźmi', 'człowiek', 'pl.INS', 'ludź|mi'],
  ['dziećmi', 'dziecko', 'pl.INS', 'dzieć|mi'], ['oczu', 'oko', 'pl.GEN', 'ocz|u'], ['Niemczech', 'Niemcy', 'pl.LOC', 'Niemcz|ech'],
  ['imienia', 'imię', 'sg.GEN', 'imieni|a'], ['książki', 'książka', 'sg.GEN', 'książ|k|i'], ['lodówce', 'lodówka', 'sg.LOC', 'lod|ówc|e'],
];
const VERBS = [
  // one set of person endings for every verb
  ['czytam', 'czytać', 'pres.1sg', 'czyta|m'], ['czytasz', 'czytać', 'pres.2sg', 'czyta|sz'], ['czyta', 'czytać', 'pres.3sg', 'czyta|∅'],
  ['czytają', 'czytać', 'pres.3pl', 'czytaj|ą'], ['mówię', 'mówić', 'pres.1sg', 'mówi|ę'], ['piszesz', 'pisać', 'pres.2sg', 'pisze|sz'],
  ['wiedzą', 'wiedzieć', 'pres.3pl', 'wiedz|ą'], ['jestem', 'być', 'pres.1sg', 'jeste|m'], ['są', 'być', 'pres.3pl', 's|ą'],
  ['pracuję', 'pracować', 'pres.1sg', 'prac|uj|ę'], ['pracowałam', 'pracować', 'past.1sg.f', 'prac|owa|ł|a|m'], ['daję', 'dawać', 'pres.1sg', 'daj|ę'],
  // the past tense, layer by layer
  ['czytałam', 'czytać', 'past.1sg.f', 'czyta|ł|a|m'], ['czytałem', 'czytać', 'past.1sg.m', 'czyta|ł|e|m'], ['czytaliście', 'czytać', 'past.2pl.v', 'czyta|l|i|ście'],
  ['chciałbym', 'chcieć', 'cond.1sg.m', 'chcia|ł|by|m'], ['chciałabym', 'chcieć', 'cond.1sg.f', 'chcia|ł|a|by|m'],
  // prefixes, in whatever shape they take
  ['wszedł', 'wejść', 'past.3sg.m', 'w|szed|ł'], ['weszła', 'wejść', 'past.3sg.f', 'we|sz|ł|a'], ['zszedł', 'zejść', 'past.3sg.m', 'z|szed|ł'],
  ['zbiorę', 'zebrać', 'pres.1sg', 'z|bior|ę'], ['rozebrał', 'rozebrać', 'past.3sg.m', 'roze|bra|ł'], ['poszłam', 'pójść', 'past.1sg.f', 'po|sz|ł|a|m'],
  ['sprzedaję', 'sprzedawać', 'pres.1sg', 's|prze|daj|ę'], ['odpowiedzieliśmy', 'odpowiedzieć', 'past.1pl.v', 'od|po|wiedzie|l|i|śmy'],
  ['przepisywałabym', 'przepisywać', 'cond.1sg.f', 'prze|pis|ywa|ł|a|by|m'], ['przepisuję', 'przepisywać', 'pres.1sg', 'prze|pis|uj|ę'],
  // -yw- that is not a suffix
  ['pływam', 'pływać', 'pres.1sg', 'pływa|m'],
  ['zamknijcie', 'zamknąć', 'imp.2pl', 'za|mknij|cie'], ['chodź', 'chodzić', 'imp.2sg', 'chodź|∅'], ['czytający', 'czytać', 'pa', 'czytaj|ąc|y'],
];
const ADJ = [['nowego', 'nowy', 'm.GEN', 'now|ego'], ['dobrzy', 'dobry', 'v.NOM', 'dobrz|y'], ['polskiej', 'polski', 'f.GEN', 'pol|ski|ej'], ['mojego', 'mój', 'm.GEN', 'moj|ego']];

[['nouns', NOUNS], ['verbs', VERBS], ['adjectives', ADJ]].forEach(([name, list]) => test(`${name} are cut where a grammarian would cut them`, () => {
  list.forEach(([form, lemma, key, want]) => assert.equal(cutOf(form, { lemma, key }), want));
}));

test('the showpiece reads as a sentence', () => {
  const g = PL.parts('przepisywałabym', { lemma: 'przepisywać', key: 'cond.1sg.f' }).map(p => p.g);
  assert.equal(g.slice(1).join(' · '), 'write · keep …ing · past · she · would · I');
});

test('person endings are the same for every verb', () => {
  const allowed = { '1sg': ['m', 'ę'], '2sg': ['sz', 'ś'], '3sg': [''], '1pl': ['my', 'śmy'], '2pl': ['cie', 'ście'], '3pl': ['ą'] };
  Object.values(PL.LEX).filter(L => L.pos === 'verb').forEach(L => Object.entries(allowed).forEach(([p, ends]) => (L.forms[`pres.${p}`] || []).forEach(f => {
    const last = PL.parts(f, { lemma: L.lemma, key: `pres.${p}` }).at(-1);
    assert.equal(last.r, 'end', f);
    assert.ok(ends.includes(last.t), `${f}: ending "${last.t}"`);
  })));
});

test('a prefix says something else in each meaning of its word', () => {
  const mem = PL.MEMBER['zajść'][0], first = m => PL.wordParts(m)[0].g;
  assert.equal(first(mem), 'behind');
  assert.equal(first(PL.inSense(mem, 'to drop in')), 'to a place');
  assert.equal(first(PL.inSense(mem, 'to occur (a change, a mistake)')), '(faded)');
  assert.deepEqual([...PL.inSense(mem, 'to drop in').way], [], 'the literal way belongs to the first meaning');
  // … and once for each thing it says: what the page of a word and the page of a prefix show
  const rows = PL.bySense(mem);
  assert.deepEqual([...rows].map(r => r.p), ['behind', 'to a place', '(faded)']);
  assert.match(rows[1].m, /drop in; .*far/);
  // In a text, the meaning that fits brings its label with it.
  const said = (text, w) => { const res = PL.analyze(text), x = res.tokens.find(y => y.t === w); return PL.readingParts(x)[0].g; };
  assert.equal(said('Słońce zaszło.', 'zaszło'), 'behind');
  assert.equal(said('Zaszła do sąsiadki.', 'Zaszła'), 'to a place');
  // An imperfective follows its perfective.
  assert.equal(said('Po drodze zachodzimy do piekarni.', 'zachodzimy'), 'to a place');
});

test('a card about a word shows the prefix as its sentence means it', () => {
  const cards = PL.ITEMS.filter(it => it.nest != null && it.type === 'cloze' && PL.NESTS.some(n => n.id === it.nest) && PL.memberIn(it) && PL.memberIn(it).other);
  assert.ok(cards.length > 30, String(cards.length));
  const other = cards.filter(it => PL.memberIn(it).p !== PL.NEST[it.nest].members[it.member].p);
  assert.ok(other.length > 5, String(other.length));
  other.forEach(it => assert.ok(PL.LABELS[it.lemma] || Object.keys(PL.LABELS).some(w => (PL.MEMBER[w] || PL.MEMBER[`${w} się`] || []).includes(PL.NEST[it.nest].members[it.member])), it.id));
});
