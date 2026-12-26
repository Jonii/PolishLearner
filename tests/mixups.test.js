// What a wrong answer was, and what the scheduler makes of it (public/js/mixups.js, srs.js).
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { PL, SRS } = require('../tools/load').content({ extra: ['js/srs.js'] });

const card = (rule, start, type = 'cloze') => {
  const it = PL.BY_RULE[rule].find(x => x.type === type && `${x.pre || ''}${x.a}${x.post || ''}`.startsWith(start));
  assert.ok(it, `a ${type} card of ${rule} that starts with “${start}”`);
  return it;
};
const was = (it, given) => { const x = PL.slipOf(it, given); return x && `${x.key} ${x.want}<${x.got}`; };

test('a wrong form is named by the two things that were taken for each other', () => {
  assert.equal(was(card('ACC:object', 'Poproszę kawę'), 'kawą'), 'case:ACC+INS ACC<INS');
  assert.equal(was(card('GEN:negation', 'Nie piję kawy'), 'kawę'), 'case:GEN+ACC GEN<ACC');
  assert.equal(was(card('ACC:object', 'Poproszę kawę'), 'kawy'), 'case:GEN+ACC ACC<GEN', 'the same pair the other way round; of the five cells of kawy the nearest counts');
  assert.equal(was(card('PRES:uje', 'Dziękuję'), 'dziękuje'), 'person:1sg+3sg 1sg<3sg');
  assert.equal(was(card('SIE:self', 'Uczę się'), 'uczę'), 'sie Uczę się<uczę');
  assert.equal(was(PL.BY_RULE['GEN:negation'].find(x => x.type === 'why'), PL.RULES['NOM:subject'].why), 'case:NOM+GEN GEN<NOM', 'a reason stands for its case');
});

test('the dictionary form, a right answer and nonsense are no mix-up', () => {
  const kawa = card('ACC:object', 'Poproszę kawę');
  ['kawa', 'kawę', 'Kawę', '', 'xyz', 'pies'].forEach(g => assert.equal(PL.slipOf(kawa, g), null, g));
});

test('prefixes: typed, stamped, or in another form', () => {
  const it = card('PFX:przy', 'Kto przyniósł');
  assert.equal(was(it, 'wyniósł'), 'rule:PFX:wy+PFX:przy PFX:przy<PFX:wy');
  const stamp = PL.BY_RULE['PFX:wy'].find(x => x.type === 'stamp');
  assert.equal(was(stamp, 'przy'), 'rule:PFX:wy+PFX:przy PFX:wy<PFX:przy');
  assert.equal(was(stamp, 'przy-'), was(stamp, 'przy'));
});

test('a stem left as it was, and an ending from other words', () => {
  const fridge = card('LOC:w-na', 'Mleko jest');
  assert.equal(PL.slipOf(fridge, 'lodówke').key, 'sound');
  assert.equal(PL.slipOf(card('LOC:w-na', 'Jestem w domu'), 'domie').key, 'ending:sg.LOC');
});

test('every wrong choice the site offers leads to a pair with cards on both sides, or to nothing', () => {
  const keys = new Set();
  PL.ITEMS.filter((it, i) => i % 3 === 0).forEach(it => (PL.optionsFor(it) || []).forEach(o => { const x = PL.slipOf(it, o); if (x) keys.add(x.key); }));
  assert.ok(keys.size > 100, `${keys.size} kinds`);
  keys.forEach(key => {
    const m = PL.mixup(key);
    assert.ok(m && m.t, key);
    m.sides.forEach(s => assert.ok(PL.ITEMS.some(s.fits), `${key}: no card for ${s.id}`));
  });
  ['case:ACC', 'case:ACC+XYZ', 'rule:NO:such+PFX:wy', 'whatever', ''].forEach(key => assert.equal(PL.mixup(key), null, key));
});

test('two mistakes of a kind are told, eight clean answers settle them, and a relapse starts anew', () => {
  SRS.load(); SRS.reset();
  const coffee = card('ACC:object', 'Poproszę kawę'), tea = card('ACC:object', 'Pijesz herbatę');
  assert.equal(SRS.slip(coffee, 'kawą').n, 1);
  assert.equal(SRS.mixups().length, 0, 'once is a slip');
  assert.equal(SRS.slip(tea, 'herbatą').n, 2);
  const [m] = SRS.mixups();
  assert.equal(m.key, 'case:ACC+INS');
  assert.equal(m.eg.map(e => e.given).join(' '), 'herbatą kawą', 'the newest first');
  for (let i = 0; i < 7; i++) SRS.record(coffee, 'clean');
  assert.equal(SRS.mixups()[0].settled, false);
  SRS.record(tea, 'hint');
  assert.equal(SRS.mixups()[0].settled, false, 'only clean answers count');
  SRS.record(tea, 'clean');
  assert.equal(SRS.mixups()[0].settled, true);
  assert.equal(SRS.slip(coffee, 'kawą').n, 1);
  assert.equal(SRS.mixups().length, 0);
});

test('a pair is practised by itself: cards of either side, both of them, and nothing else', () => {
  SRS.reset();
  SRS.setScope('mix', 'case:ACC+INS');
  const m = PL.mixup('case:ACC+INS'), seen = { ACC: 0, INS: 0 };
  for (let i = 0; i < 60; i++) {
    const { item } = SRS.next();
    const side = m.sides.find(s => s.fits(item));
    assert.ok(side, `${item.rule} ${item.a}`);
    seen[side.id]++;
    SRS.record(item, i % 5 ? 'clean' : 'wrong');
  }
  assert.ok(seen.ACC > 15 && seen.INS > 15, JSON.stringify(seen));
  SRS.setScope('mix', 'case:NO+SUCH');
  assert.equal(SRS.state.scope, null, 'an unknown pair is no scope');
});

test('mistakes travel with the progress file, and a strange one does no harm', () => {
  SRS.reset();
  SRS.slip(card('ACC:object', 'Poproszę kawę'), 'kawą'); SRS.slip(card('ACC:object', 'Pijesz herbatę'), 'herbatą');
  const file = JSON.parse(SRS.exportJSON());
  file.slips.push({ i: 'gone', g: 'x', d: '2026-01-01' }); file.mix['case:OLD+KEY'] = { n: 5, calm: 0, d: '2026-01-01' };
  SRS.reset();
  assert.equal(SRS.mixups().length, 0);
  SRS.importJSON(JSON.stringify(file));
  assert.equal(SRS.mixups().map(m => m.key).join(), 'case:ACC+INS');
  assert.equal(SRS.lastSlips().length, 2);
  const old = JSON.parse(SRS.exportJSON()); delete old.slips; delete old.mix;
  SRS.importJSON(JSON.stringify(old));
  assert.equal(SRS.mixups().length, 0, 'progress saved before there were any');
});
