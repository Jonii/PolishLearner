// Words that are in no list, worked out from the ones that are (derive.js).
// A word used here has to stay out of the dictionary. If one is added, take another of the same kind.
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { PL } = require('../tools/load').content();

const read = text => PL.analyze(text).tokens.filter(x => x.readings);
const first = (text, t) => read(text).find(x => x.t === t).readings[0];
const pieces = w => PL.wordRow(w).seg;
const glosses = w => PL.wordRow(w).gl.join(' + ');

test('an unknown word is worked out from a known one: its dictionary form, its form here, what it must mean', () => {
  [
    ['Piernikarzom z Torunia zabrakło miodu.', 'Piernikarzom', 'piernikarz', 'pl.DAT', /^gingerbread person/, 'piernik'],
    ['Szukam trzyosobowego pokoju.', 'trzyosobowego', 'trzyosobowy', 'm.GEN', /^three-person$/, 'osobowy'],
    ['Pojechaliśmy na czterodniową wycieczkę.', 'czterodniową', 'czterodniowy', 'f.ACC', /^four days long$/, ''],
    ['Mieliśmy bezśnieżną zimę.', 'bezśnieżną', 'bezśnieżny', 'f.ACC', /^without snow$/, 'śnieżny'],
    ['Opowiadała o swojej kociarni.', 'kociarni', 'kociarnia', 'sg.LOC', /^cat place$/, 'kot'],
    ['Druciarz naprawił garnek.', 'Druciarz', 'druciarz', 'sg.NOM', /^wire person/, 'drut'],
    ['Jasnowłosa kobieta czeka na schodach.', 'Jasnowłosa', 'jasnowłosy', 'f.NOM', /-haired$/, 'jasny'],
    ['Żaba jest zwierzęciem owadożernym.', 'owadożernym', 'owadożerny', 'n.INS', /^insect-eating$/, 'owad'],
    ['To była nieopłacona faktura.', 'nieopłacona', 'nieopłacony', 'f.NOM', /^not paid$/, 'opłacony'],
    ['Nasza prababcia miała dziewięcioro dzieci.', 'prababcia', 'prababcia', 'sg.NOM', /^great-grandma$/, 'babcia'],
  ].forEach(([text, t, word, key, m, from]) => {
    const r = first(text, t);
    assert.ok(r.made, `${t} is not worked out`);
    assert.equal(r.word, word);
    assert.equal(r.slot || r.key, key, `${t}: ${r.key}`);
    assert.match(r.m, m);
    assert.equal(r.made.from, from);
  });
});

test('its pieces say what they say in the word it comes from, and the suffix what it says here', () => {
  read('piernikarz listonoszka nieporównywalna smutniej pracowniczka');
  assert.equal(pieces('piernikarz'), 'pier|-nik|-arz');
  assert.equal(glosses('piernikarz'), 'pepper + thing + one who');
  assert.match(glosses('listonoszka'), /female$/);
  assert.equal(pieces('nieporównywalny'), 'nie-|po-|równyw|-alny');
  assert.equal(pieces('smutniej'), 'smutn|-iej');
  assert.equal(glosses('pracowniczka'), 'work + the … one + female');
});

test('adverbs too', () => {
  const m = t => first(`Mówiła ${t}.`, t).m;
  assert.equal(m('interesująco'), 'in an interesting way');
  assert.equal(m('budująco'), 'in a building way');      // from a participle that is no word of its own here
  assert.equal(m('smutniej'), 'in a sadder way');
  assert.equal(m('niebogato'), 'not richly');
  assert.equal(first('Zadzwoniła czterokrotnie.', 'czterokrotnie').m, 'four times');
});

test('the sentence decides between two ways to take it', () => {
  assert.equal(first('Spotkałam znowu tego grubaska.', 'grubaska').word, 'grubasek');
  assert.equal(first('Ta grubaska znowu śpi.', 'grubaska').word, 'grubaska');
});

test('-alny goes with the verb: what one can do, or cannot', () => {
  const m = t => first(`To jest ${t}.`, t).m;
  assert.equal(m('składalne'), 'foldable');      // składać, not skład
  assert.equal(m('ściągalne'), 'that one can pull off');
  assert.equal(m('nieściągalne'), 'that one cannot pull off');
});

test('it stays a guess, however often it is met, and does not depend on what was read before', () => {
  const twice = [1, 2].map(() => first('Rozmawialiśmy z frytkarzem.', 'frytkarzem'));
  twice.forEach(r => { assert.equal(r.sure, false); assert.equal(r.word, 'frytkarz'); assert.equal(r.key, 'sg.INS'); });
  assert.ok(!PL.FORM_INDEX.frytkarzem);
  assert.equal(PL.openWord('frytkarz').made.from, 'frytka');
  assert.equal(first('Rozmawialiśmy z frytkarzem.', 'frytkarzem').sure, false);
});

test('names and slips of the pen are left alone', () => {
  assert.ok(!first('Wczoraj Kowalski kupił chleb.', 'Kowalski').made);
  assert.ok(!first('To jest dobra ksiązka.', 'ksiązka').made);
  assert.ok(PL.marked('ksiązka').includes('książka'));
});

test('a verb with a prefix it is not known with gets its table', () => {
  const r = first('Krety podkopały trawnik.', 'podkopały');
  assert.equal(r.kind, 'prefixed');
  const L = PL.prefixedVerb(r);
  assert.equal(L.forms['pres.1sg'][0], 'podkopię');
  assert.equal(L.asp, 'pf');
  assert.ok(!L.forms.pa, 'perfective verbs have no -ąc');
  assert.equal(pieces('podkopać').split('|')[0], 'pod-');
  assert.equal(first('Krety podkopały trawnik.', 'podkopały').kind, 'prefixed');
});

test('what it works out has a whole table that spells what the pieces spell', () => {
  ['piernikarz', 'trzyosobowy', 'bezśnieżny', 'kociarnia', 'nieopłacony', 'prababcia', 'jasnowłosy', 'owadożerny'].forEach(w => {
    PL.madeOf(w);
    const L = PL.LEX[w];
    Object.entries(L.forms).forEach(([key, list]) => list.forEach(f => assert.equal(PL.parts(f, { lemma: w, key }).map(p => p.t).join(''), f)));
    assert.ok(Object.keys(L.forms).length > 6, `${w}: ${Object.keys(L.forms).length} cells`);
  });
});
