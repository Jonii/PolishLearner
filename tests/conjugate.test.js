// Verb tables the site makes itself: prefixed verbs from their base, imperfective partners by their class.
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { PL } = require('../tools/load').content();

const forms = (w, key) => ((PL.LEX[w] || {}).forms || {})[key] || [];
const has = (w, key, form) => assert.ok(forms(w, key).includes(form), `${w} ${key}: ${form}, not ${forms(w, key).join('/') || 'nothing'}`);

test('a prefix takes or loses its e before a present stem that begins with two consonants', () => {
  [['zebrać', 'pres.1sg', 'zbiorę'], ['zebrać', 'past.3sg.m', 'zebrał'], ['odebrać', 'imp.2sg', 'odbierz'], ['zdjąć', 'pres.1sg', 'zdejmę'], ['zdjąć', 'past.3sg.f', 'zdjęła'],
    ['odjąć', 'pres.3sg', 'odejmie'], ['ściąć', 'pres.1sg', 'zetnę'], ['rozciąć', 'imp.2sg', 'rozetnij'], ['spiąć', 'pres.1sg', 'zepnę'], ['spiąć', 'past.3sg.m', 'spiął'],
    ['wspiąć', 'pres.1sg', 'wespnę'], ['rozpiąć', 'imp.2sg', 'rozepnij'], ['odpiąć', 'pres.3pl', 'odepną'], ['zapiąć', 'pres.1sg', 'zapnę'], ['przypiąć', 'imp.2sg', 'przypnij'],
  ].forEach(([w, key, form]) => has(w, key, form));
});

test('a prefixed verb is conjugated like its base', () => {
  [['przykleić', 'pres.1sg', 'przykleję'], ['przykleić', 'imp.2sg', 'przyklej'], ['ukroić', 'imp.2sg', 'ukrój'], ['odsunąć', 'imp.2sg', 'odsuń'], ['usunąć', 'imps', 'usunięto'],
    ['dosypać', 'imp.2sg', 'dosyp'], ['nakręcić', 'imps', 'nakręcono'], ['przywyknąć', 'past.3sg.m', 'przywykł'], ['przyzwyczaić', 'pres.1sg', 'przyzwyczaję'], ['przyzwyczaić', 'pp', 'przyzwyczajony'],
  ].forEach(([w, key, form]) => has(w, key, form));
});

test('what only the prefixed verbs have is not said of their base', () => {
  assert.deepEqual([...forms('piąć', 'pp')], []);
  assert.deepEqual([...PL.formsAt(PL.LEX['piąć'], 'vn')], []);
  has('zapiąć', 'pp', 'zapięty');
  has('zapiąć', 'vn', 'zapięcie');
  assert.ok(!(PL.FORM_INDEX['pięty'] || []).some(x => x.lemma === 'piąć'), 'pięty is what your shoes rub');
});

test('an imperfective partner keeps the prefix of its perfective', () => {
  assert.notEqual(PL.LEX['wspinać'].base, 'spinać');      // ws- on -pinać, not w- on spinać
  assert.equal(PL.LEX['wspinać'].ipfOf, 'wspiąć się');
  has('wspinać', 'pres.1sg', 'wspinam');
  has('wykrawać', 'pres.1sg', 'wykrawam');
  has('dosypywać', 'pres.1sg', 'dosypuję');
  has('przywykać', 'pres.1sg', 'przywykam');
});

test('a family tells one half of the meaning, the word has both', () => {
  const m = w => PL.LEX[w].m;
  assert.match(m('rozgadać'), /^to blab, tell everybody; \(się\) to get talking/);
  assert.match(m('objeść'), /^to eat .*; \(się\) to eat too much/);
  assert.match(m('najeść'), /^\(się\) to eat/);
  // The imperfective partner says the same, unless it has a meaning of its own.
  assert.match(m('rozgadywać'), /\(się\)/);
  assert.equal(PL.bySie(m('zdawać')).sie.split(/[,;]/)[0], 'to seem');
});

test('the clue of a family card stops at a word nobody could build', () => {
  const cues = id => Object.fromEntries(PL.ITEMS.filter(it => it.nest === id && it.type === 'cloze').map(it => [PL.NEST[id].members[it.member].w, it.cue]));
  assert.equal(cues('kroic').krajowy, 'kraj');
  assert.equal(cues('piac').wspinaczka, 'wspinać się');
});

test('a partner that has moved on from its perfective has a meaning of its own', () => {
  assert.match(PL.LEX['poganiać'].m, /^to hurry/);
  assert.match(PL.bySie(PL.LEX['uwijać'].m).sie, /bustle/);
  assert.match(PL.LEX['przerywać'].m, /^to interrupt/);      // and one that has not says the same
});

test('zrywam and zrywasz, not zruję; and a perfective out of the dictionary keeps its table', () => {
  [['zrywać', 'pres.1sg', 'zrywam'], ['podrywać', 'pres.3pl', 'podrywają'], ['zerwać', 'pres.1sg', 'zerwę'], ['zerwać', 'imp.2sg', 'zerwij'], ['skoczyć', 'pres.1sg', 'skoczę'],
    ['zaskoczyć', 'imp.2sg', 'zaskocz'], ['dotrzeć', 'pres.1sg', 'dotrę'], ['dotrzeć', 'past.3sg.m', 'dotarł'], ['wywieźć', 'past.3sg.m', 'wywiózł'],
  ].forEach(([w, key, form]) => has(w, key, form));
});
