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
  read('piernikarz listonoszka nieporównywalna widoczniej pracowniczka');
  assert.equal(pieces('piernikarz'), 'pier|-nik|-arz');
  assert.equal(glosses('piernikarz'), 'pepper + thing + one who');
  assert.match(glosses('listonoszka'), /female$/);
  assert.equal(pieces('nieporównywalny'), 'nie-|po-|równyw|-alny');
  assert.equal(pieces('widoczniej'), 'widoczn|-iej');
  assert.equal(glosses('pracowniczka'), 'work + the … one + female');
});

test('adverbs too', () => {
  const m = t => first(`Mówiła ${t}.`, t).m;
  assert.equal(m('interesująco'), 'in an interesting way');
  assert.equal(m('budująco'), 'in a building way');      // from a participle that is no word of its own here
  assert.equal(m('widoczniej'), 'in a more visible way');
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

// These are known words. PL.derive() does not notice that, so they can be asked for as if they were not.
const base = w => { const x = PL.derive(w)[0]; return x ? x.from : ''; };

test('the end of a stem may change, but only the way Polish changes it', () => {
  Object.entries({
    słoniowy: 'słoń', kostny: 'kość', dworcowy: 'dworzec', wiosenny: 'wiosna', kucharka: 'kucharz', maseczka: 'maska', paniczny: 'panika', radośnie: 'radosny', głośnie: 'głośny',
  }).forEach(([w, from]) => assert.equal(base(w), from, w));
  // What only sounds a little like it is no base: komin, grant, kura, lato, Słowianin …
  Object.entries({
    komiczny: /^komin/, granitowy: /^gran[ti]/, kuracja: /^kura/, latarnia: /^latar/, słowik: /^Słow/, terma: /^termin/, kosztny: /^kost/,
  }).forEach(([w, not]) => assert.doesNotMatch(base(w).replace(/^(granit|komik|kurować)$/, ''), not, w));
});

test('a suffix goes with the words it goes with, and better no guess than a far-fetched one', () => {
  ['bliski', 'afgański', 'desperacki'].forEach(w => assert.ok(!PL.derive(w).some(x => /^(ek|ka)$/.test(x.suffix)), `${w} is no *${w.slice(0, -2)}ek`));
  assert.ok(!PL.derive('autokar').some(x => x.front === 'auto'));
  assert.ok(!PL.derive('geologiczny').some(x => x.front === 'geo'));
  assert.ok(!PL.derive('popieprzony').some(x => x.front === 'po'), 'it comes from popieprzyć');
  ['pajęczyna', 'domator', 'godny', 'nadmierny'].forEach(w => PL.derive(w).forEach(x => assert.ok(x.cost < 0.4, `${w} ← ${x.from}`)));
});

test('what it says is English', () => {
  const m = w => PL.madeOf(w)[0].m;
  assert.equal(m('albumowy'), 'of an album');
  assert.equal(m('uniformowy'), 'of a uniform');
  assert.equal(m('godzinowy'), 'of an hour');
  assert.equal(m('rozrywalnie'), 'in a way that one can tear apart');
  assert.equal(m('zegarkowo'), 'in the way of a watch');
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
