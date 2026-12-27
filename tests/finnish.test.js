// How Finnish does it: the notes under the rules, the words both languages have, and the switch for them.
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { content } = require('../tools/load');

const { PL, SRS } = content({ extra: ['js/srs.js'] });
SRS.load();
const NOTES = PL.RULE_LIST.filter(r => r.fi).map(r => [r.id, [r.fi.x, ...(r.fi.rows || []).flat()].join(' ')]);
const CARDS = PL.BY_RULE['STORY:finnish'], NEST = PL.NEST.finnish;

test('the notes are well formed, and their Polish can be read', () => {
  assert.ok(NOTES.length > 150);
  // named as endings or as history, not as words
  const pieces = new Set(['ł', 'em', 'jeśm', 'arz', 'arius', 'nik', 'ka']);
  NOTES.forEach(([id, text]) => {
    assert.equal((text.match(/\*/g) || []).length % 2, 0, id);
    assert.equal((text.match(/_/g) || []).length % 2, 0, id);
    assert.ok(!/['"]/.test(text), `${id}: typographic quotes, please`);
    (text.match(/\*[^*]+\*/g) || []).forEach(p => PL.analyze(p.slice(1, -1)).tokens.filter(x => x.readings && !x.readings[0].sure && !pieces.has(x.t))
      .forEach(x => assert.fail(`${id}: ${x.t}`)));
  });
  PL.RULE_LIST.filter(r => r.fi && r.fi.rows).forEach(r => r.fi.rows.forEach(row => assert.equal(row.length, r.fi.head.length, r.id)));
});

test('a note that says the answer is not for this card', () => {
  const nieMa = PL.BY_RULE['GEN:nie-ma'].find(it => it.a === 'chleba'), other = PL.BY_RULE['GEN:nie-ma'].find(it => it.type === 'cloze' && it.a !== 'chleba' && it.a !== 'Marka');
  const note = PL.RULES['GEN:nie-ma'].fi.x;
  if (nieMa) assert.ok(PL.tells(note, nieMa));
  assert.ok(!PL.tells(note, other), other.a);
  assert.ok(PL.tells('_leipuri_ is *piekarz*.', { type: 'build', a: 'piekarz' }));
  assert.ok(!PL.tells('_leipuri_ is *piekarz*.', { type: 'build', a: 'piekarze' }));
  // The question is which verb, so its infinitive is the answer, too. But not where the infinitive is the clue.
  const deaf = PL.BY_RULE['TWIST:mark'].find(it => it.type === 'cloze' && it.lemma === 'przesłyszeć' && it.a !== 'przesłyszeć');
  assert.ok(PL.tells('_kuulla väärin_ *przesłyszeć się*', deaf));
  assert.ok(!PL.tells('_puhua_ *mówić*', { type: 'cloze', a: 'mówię', cue: 'mówić', lemma: 'mówić' }));
  assert.ok(PL.tells('*Trudno* is _Minkäs teet_.', { type: 'meaning', word: 'Trudno.', a: 'Tough luck.' }), 'the word it asks about');
});

test('the words that Finnish has too: a clue under the gap, and which one is its relative', () => {
  assert.equal(CARDS.filter(it => it.kin).length, NEST.members.length);
  assert.equal(CARDS.filter(it => it.type === 'cloze').length, NEST.members.length);
  assert.equal(new Set(NEST.members.map(m => m.fi)).size, NEST.members.length, 'no Finnish word twice');
  CARDS.forEach(it => {
    const m = NEST.members[it.member];
    if (it.kin) {
      const opts = PL.optionsFor(it);
      assert.equal(new Set(opts).size, 4, it.word);
      assert.ok(opts.includes(`_${m.fi}_`), it.word);
    } else {
      assert.ok(it.like.includes(`_${m.fi}_`), it.a);
      // another word that fits is right as well, but the card goes on until it has the relative
      it.also.forEach(a => assert.equal(PL.filled(it, a).is, 'also', a));
    }
  });
  assert.equal(PL.filled(CARDS.find(it => it.a === 'śledzie'), 'śledzia').is, 'right', 'another form of the same word');
});

test('they are cards and nothing more: no family, and a table for each that changes', () => {
  assert.ok(!PL.NESTS.includes(NEST));
  assert.equal(PL.MEMBER.okno, undefined);
  assert.equal(PL.MEMBER['lekarz'][0].nest, 'lek');
  NEST.members.filter(m => m.pos !== 'adv').forEach(m => assert.ok(PL.openWord(m.w), m.w));
  // piec is to bake, piec² a stove: the relative is the stove
  const stove = CARDS.filter(it => /^piec²$/.test(NEST.members[it.member].w));
  assert.equal(stove.map(it => PL.wordOf(it)).join(), 'piec,piec');
  assert.equal(PL.cellOf(stove.find(it => it.type === 'cloze')), 'sg.NOM');
});

test('who does not speak Finnish never sees any of it', () => {
  const has = () => SRS.rulesIn({ kind: 'group', id: 'building:STORY' }).some(r => r.id === 'STORY:finnish');
  assert.ok(has());
  const all = SRS.counts(PL.RULE_LIST.filter(SRS.shown).map(r => r.id)).total, its = PL.RULE_LIST.filter(r => r.only === 'finnish').length;
  assert.ok(its >= 4, 'words from Germanic and Baltic, the same parts, the same thought, two words for one in English');
  SRS.setScope('rule', 'STORY:finnish');
  SRS.setPref('finnish', false);
  assert.ok(!has());
  assert.equal(SRS.state.scope, null, 'no longer practising it alone');
  assert.equal(SRS.counts(PL.RULE_LIST.filter(SRS.shown).map(r => r.id)).total, all - its);
  for (let i = 0; i < 150; i++) { const c = SRS.next(); assert.notEqual(c.rule.only, 'finnish'); SRS.record(c.item, 'clean'); }
  SRS.setPref('finnish', true);
  assert.ok(has());
});
