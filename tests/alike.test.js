// alike.js: words that Finnish builds the same way. Shown and asked only where the learner wants the comparison.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { PL, SRS, ctx } = require('../tools/load').content({ extra: ['js/srs.js', 'js/stamps.js', 'js/ui.js'], globals: { window: {} } });
const UI = require('node:vm').runInContext('UI', ctx);
SRS.load();

const NESTS = ['alike', 'thought', 'guide'].map(id => PL.NEST[id]);
const member = (nest, w) => PL.NEST[nest].members.find(m => m.w === w);
const said = (w, sie) => UI.cousins(w, sie).map(x => x.text);

test('a Finnish word stands with the meaning it has itself', () => {
  NESTS.forEach(n => n.members.forEach(m => assert.ok(m.m && m.fi && m.title && n.title === undefined, `${n.id}: ${m.w}`)));
  // zatrzymać and zatrzymać się are two verbs in Finnish, pidättää and pysähtyä
  assert.match(member('thought', 'zatrzymać').m, /detain/);
  assert.equal(member('guide', 'zatrzymać się').fi, 'pysähtyä');
  assert.match(member('guide', 'zatrzymać się').m, /^to stop/);
  assert.match(member('guide', 'jeszcze').m, /^still/, 'a small word, from little.js');
  assert.equal(member('alike', 'równowaga').pieces, 'tasa·paino');
  assert.deepEqual([member('thought', 'przystanek').fi, member('thought', 'przystanek').made], ['pysäkki', 'pysähtyä']);
});

test('no word of the lists counts as a family', () => {
  assert.equal((PL.MEMBER['równowaga'] || []).some(m => m.nest === 'alike'), false);
  assert.ok(PL.KIN['równowaga'].some(m => m.nest === 'alike'));
  assert.ok(!PL.NESTS.some(n => n.only));
});

// Otherwise the rule, which stands above its first card, would answer it.
test('the rules name no word that their cards ask for', () => {
  ['STORY:parts', 'STORY:thought', 'STORY:guide'].forEach(id => {
    const r = PL.RULES[id], asked = new Set(PL.BY_RULE[id].map(it => PL.norm(it.lemma || it.a)));
    const named = [...`${r.t} ${r.x}`.matchAll(/\*([^*]+)\*/g)].map(x => x[1]);
    assert.deepEqual(named.filter(w => asked.has(PL.norm(w))), [], id);
  });
});

test('znać: the wrong answers are the words that English does not keep apart from it', () => {
  const cards = PL.ITEMS.filter(it => it.nest === 'guide');
  cards.forEach(it => {
    const { members } = PL.NEST.guide, me = members[it.member], opts = PL.optionsFor(it), name = `${it.pre || ''}{${it.a}}${it.post || ''} ${opts.join(' / ')}`;
    assert.equal(opts.length, 4, name);
    const others = members.filter(m => m !== me && me.set && m.set === me.set && !(me.not || '').split(' ').includes(m.fi));
    if (it.type === 'decode') {
      others.slice(0, 3).forEach(m => assert.ok(others.length > 3 || opts.includes(`_${m.fi}_`), `${name}: without ${m.fi}`));
      assert.equal(opts.filter(o => o === it.a).length, 1, name);
    }
  });
  const card = a => cards.find(it => it.type === 'cloze' && it.a === a);
  assert.deepEqual([...PL.optionsFor(card('znam'))].sort(), ['mogę', 'umiem', 'wiem', 'znam']);
  assert.ok([...PL.optionsFor(card('zbyt'))].includes('też'), 'small words have choices as well');
  assert.ok([...PL.optionsFor(card('Kto'))].includes('Który'));
});

// A Finn can osata a language as well, and stracić czas is hukata aikaa.
test('a Finnish word that fits too is no wrong answer', () => {
  const kinOf = it => PL.NEST[it.nest].members[it.member], cards = PL.ITEMS.filter(it => it.fmt === 'choice' || it.type === 'build').filter(it => it.nest != null && kinOf(it).not);
  assert.ok(cards.some(it => kinOf(it).w === 'znać') && cards.length > 10);
  cards.forEach(it => {
    const never = kinOf(it).not.split(' ');
    for (let i = 0; i < 12; i++) PL.optionsFor(it).forEach(o => assert.ok(!never.includes(o.replace(/_/g, '')), `${kinOf(it).w}: ${o}`));
  });
});

// się is part of the answer there, so it must not stand in one choice alone, and it stands where it stands in the answer.
test('zatrzymał się is not the only choice with się', () => {
  const cards = PL.ITEMS.filter(it => it.nest === 'guide' && it.type === 'cloze' && /się/i.test(it.a));
  assert.ok(cards.length >= 4);
  cards.forEach(it => {
    const opts = PL.optionsFor(it).filter(o => /się/i.test(o)), first = /^się /i.test(it.a);
    assert.ok(opts.length > 1, `${it.pre}{${it.a}}${it.post}`);
    opts.forEach(o => assert.equal(/^się /i.test(o), first, `${it.a} / ${o}`));
  });
});

test('build it from the same parts: the clue is the Finnish word', () => {
  const it = PL.ITEMS.find(x => x.nest === 'alike' && x.type === 'build' && x.a === 'równowaga');
  assert.equal(it.like, '_tasa·paino_');
  assert.ok(!it.cue);
  // none of the other three may be built from the same parts
  PL.ITEMS.filter(x => x.nest === 'alike' && x.type === 'build').forEach(x => {
    const { members } = PL.NEST.alike, me = members[x.member];
    PL.optionsFor(x).filter(o => o !== x.a).forEach(o => { const m = members.find(y => y.w === o); assert.ok(!m || m.pieces !== me.pieces, `${x.a} / ${o}`); });
  });
});

test('the word page and the margin say it, in one line, with or without się', () => {
  assert.deepEqual([...said('równowaga')], ['_tasa·paino_, from the same parts']);
  assert.deepEqual([...said('okno')], ['_ikkuna_, the same word']);
  assert.deepEqual([...said('przystanek')], ['_pysäkki_, from _pysähtyä_']);
  assert.equal(said('zatrzymać', true).length, 1);
  assert.match(said('zatrzymać', true)[0], /_pysähtyä_/);
  assert.match(said('zatrzymać', false)[0], /_pidättää_/);
  assert.equal(said('zatrzymać').length, 2);
  assert.deepEqual([...said('kobieta')], []);
});

test('who does not want the comparison does not see it', () => {
  SRS.setPref('finnish', false);
  assert.deepEqual([...said('równowaga')], []);
  assert.equal(UI.inFinnish('równowaga'), '');
  ['STORY:parts', 'STORY:thought', 'STORY:guide'].forEach(id => assert.ok(!SRS.shown(PL.RULES[id]), id));
  SRS.setPref('finnish', true);
  assert.equal(said('równowaga').length, 1);
});
