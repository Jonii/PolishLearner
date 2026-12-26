// A word that does not exist, and the one that was meant (js/nearly.js)
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { PL } = require('../tools/load').content();

const first = w => (PL.nearly(w)[0] || {}).t || '-';
const meant = list => assert.equal(Object.keys(list).map(w => `${w} → ${first(w)}`).join('\n'), Object.entries(list).map(([w, want]) => `${w} → ${want}`).join('\n'));

test('written as it sounds', () => {
  meant({ hleb: 'chleb', żeka: 'rzeka', kturyś: 'któryś', gurach: 'górach', wzioł: 'wziął', hcę: 'chcę', dzieńkuję: 'dziękuję', wjem: 'wiem', młotszy: 'młodszy' });
  // and a word that does exist is left as it is
  meant({ duży: '-', rower: '-', piekę: '-' });
});

test('an ending of another kind of word', () => {
  meant({ szefu: 'szefa', człowieków: 'ludzi', psowi: 'psu', idzę: 'idę', czytaję: 'czytam', umię: 'umiem', pójdłem: 'poszedłem', wziąść: 'wziąć' });
});

test('two words written as one', () => {
  meant({ napewno: 'na pewno', wogóle: 'w ogóle', niewiem: 'nie wiem', zdaleka: 'z daleka', poprostu: 'po prostu' });
});

test('it says why', () => {
  const why = w => PL.nearlyWhy(w, PL.nearly(w)[0]);
  assert.match(why('hleb'), /ch/);
  assert.match(why('niewiem'), /two words/);
  assert.ok(['umię', 'człowieków', 'żeka', 'wziąść'].every(w => /\*/.test(why(w)) && !/undefined|null/.test(why(w))));
});

test('a real word the dictionary lacks is no slip', () => {
  const read = w => PL.analyze(w).tokens[0].readings[0];
  ['kociarnia', 'piernikarz', 'grubasek'].forEach(w => assert.ok(!read(w).near, w));
  assert.equal(PL.proof(PL.analyze('Moja kuzynka prowadzi kociarnię.')).length, 0);
});

test('the reader reads what was meant, and says that it is not sure', () => {
  const [, x] = PL.analyze('Kupiłem hleb.').tokens.filter(y => y.readings);
  assert.equal(x.readings[0].word, 'chleb');
  assert.ok(x.readings[0].near && !x.readings[0].sure);
});

test('two words written as one are read as the two they are', () => {
  const read = w => { const x = PL.analyze(w).tokens[0], [r] = x.readings; return [r.split, r.m, PL.readingParts(x).map(p => p.t).join('|')].join(' / '); };
  assert.equal(read('niewiem'), 'nie wiem / not know / nie|wie|m');
  assert.equal(read('Napewno'), 'na pewno / certainly / Na|pewn|o');
  // and a word that begins like one of them is left whole
  assert.ok(!PL.analyze('niedawno').tokens[0].readings[0].split);
  assert.ok(!PL.analyze('nadzieja').tokens[0].readings[0].split);
  ['Mówił nieciekawie.', 'Popatrzył nieprzyjaźnie.', 'Niezamknięcie drzwi to błąd.'].forEach(s => assert.equal(PL.proof(PL.analyze(s)).length, 0, s));
});

test('numbers, and the comparatives people make up', () => {
  meant({ sztery: 'cztery', siedm: 'siedem', jedynaście: 'jedenaście', lepiejszy: 'lepszy', najdobrzejsze: 'najlepsze', złejszego: 'gorszego', drogsza: 'droższa', łatwszy: 'łatwiejszy', ładnieszy: 'ładniejszy', dobrzej: 'lepiej' });
  // those that do exist are left alone
  meant({ tutejszy: '-', młodszy: '-', dzisiejsza: '-' });
});

test('-om for -ą, and a stem without its vowel', () => {
  meant({ mojom: 'moją', piszom: 'piszą', cukr: 'cukier', książk: 'książek', włanczać: 'włączać', szkołe: 'szkołę', chodzim: 'chodzimy', niemoge: 'nie mogę' });
});

test('a slip of the finger: a letter missing, doubled, changed or in the wrong place', () => {
  Object.entries({ dizękuję: 'dziękuję', przyjacel: 'przyjaciel', czytatć: 'czytać', telewizr: 'telewizor' }).forEach(([w, want]) => assert.equal((PL.mistyped(w)[0] || {}).t, want));
  assert.ok(PL.mistyped('dizękuję').every(f => !/undefined/.test(PL.nearlyWhy('dizękuję', f))));
});

test('it says which mark is wrong, and what about it', () => {
  [
    ['ksiązka', 'książka', 'One of its letters still needs a mark: *książka*, with *ż*'],
    ['szczegółny', 'szczególny', 'One of its letters has a mark too many: *szczególny*, with a plain *l*'],
    ['żle', 'źle', 'It is written *źle*, with *ź* (a stroke), not *ż* (a dot)'],
    ['zóltą', 'żółtą', 'Some of its letters still need a mark: *żółtą*'],
    ['bral', 'brał', 'Its Polish letters are missing'],
  ].forEach(([w, right, says]) => assert.equal(PL.marksWhy(w, right), says));
});

test('it says how two letters sound: the same, nearly the same, or not at all', () => {
  const why = w => PL.nearlyWhy(w, PL.nearly(w)[0]);
  assert.match(why('mojom'), /Some people say it like \*-om\*/);
  assert.match(why('pienta'), /sounds the same/);
  assert.match(why('mienso'), /nearly the same/);
  assert.match(why('pżyjaciel'), /After \*p\* it sounds like \*sz\*/);
  assert.match(why('szkowa'), /English “w” is an \*ł\*/);
  assert.match(why('czciał'), /two different sounds/);
  assert.match(why('chlep'), /sounds the same with \*p\*/);          // at the end of a word
  assert.match(why('noka'), /two different sounds/);
});

test('one form that could be two verbs, and “we” without its last letter', () => {
  const best = w => PL.nearly(w)[0].t, all = w => [...PL.nearly(w).map(f => f.t)];
  assert.equal(best('jedą'), 'jadą');
  assert.ok(all('jedą').includes('jedzą'));
  meant({ idziem: 'idziemy', jedziem: 'jedziemy', chcem: 'chcę', pieniędze: 'pieniądze', pieniądzów: 'pieniędzy', jadziemy: 'jedziemy' });
  assert.equal(PL.mistyped('piętnaściecie')[0].t, 'piętnaście');
});
