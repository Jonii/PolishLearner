// The scheduler, driven by a clock we control.
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { content } = require('../tools/load');

const DAY = 86400000;
const T0 = new Date(2026, 0, 10, 12).getTime();      // a local noon

function learner(store = {}) {
  const { PL, SRS } = content({ extra: ['js/srs.js'], store });
  const time = { now: T0 };
  SRS.clock = () => time.now;
  SRS.load();
  return { PL, SRS, time, store };
}
// Answer `n` cards; `how` decides the result from the card.
function play(L, n, how = () => 'clean') {
  const seen = [];
  for (let i = 0; i < n; i++) {
    const c = L.SRS.next();
    const result = how(c, i);
    seen.push({ ...c, result });
    L.SRS.record(c.item, result);
  }
  return seen;
}
const some = (PL, rule) => PL.BY_RULE[rule][0];

test('a new rule is never introduced by a question its own introduction answers', () => {
  for (let k = 0; k < 6; k++) {
    play(learner(), 120).filter(c => c.isNew).forEach(c => assert.ok(c.item.type !== 'why' && c.item.type !== 'stamp', c.rule.id));
  }
});

test('one sitting can make a rule familiar, never mastered', () => {
  const L = learner();
  const it = some(L.PL, 'GEN:negation');
  for (let i = 0; i < 12; i++) L.SRS.record(it, 'clean');
  assert.equal(L.SRS.level('GEN:negation'), 2);
  L.time.now += DAY; L.SRS.record(it, 'clean');
  assert.equal(L.SRS.level('GEN:negation'), 2);
  L.time.now += DAY; L.SRS.record(it, 'clean');
  assert.equal(L.SRS.level('GEN:negation'), 3);
});

test('a slip costs one level, not everything', () => {
  const L = learner();
  const it = some(L.PL, 'GEN:negation');
  for (let d = 0; d < 7; d++) { L.SRS.record(it, 'clean'); L.time.now += DAY; }
  assert.equal(L.SRS.level('GEN:negation'), 3);
  L.SRS.record(it, 'wrong');
  assert.equal(L.SRS.level('GEN:negation'), 2);
  L.SRS.record(it, 'wrong');
  assert.equal(L.SRS.level('GEN:negation'), 1);
});

test('time away is noticed: after two months, well-known rules are due again', () => {
  const L = learner();
  const it = some(L.PL, 'GEN:negation');
  for (let d = 0; d < 8; d++) { L.SRS.record(it, 'clean'); L.time.now += DAY; }
  L.SRS.state.skills['GEN:negation'].due = L.SRS.state.pos + 300;    // far away, counted in cards
  assert.equal(L.SRS.isDue('GEN:negation'), false);
  L.time.now += 62 * DAY;
  assert.equal(L.SRS.isDue('GEN:negation'), true);
});

test('a missed exercise comes back soon, and stays until it is answered cleanly', () => {
  const L = learner();
  let missed = null;
  const seen = play(L, 40, (c, i) => {
    if (i === 10) { missed = c.item.id; return 'wrong'; }
    return missed === c.item.id && i < 20 ? 'choice' : 'clean';
  });
  const at = seen.map((c, i) => (c.item.id === missed && c.again ? i : -1)).filter(i => i >= 0);
  assert.ok(at.length >= 2, `came back at ${at}`);
  assert.ok(at[0] - 10 >= 5 && at[0] - 10 <= 9, `first return after ${at[0] - 10} cards`);
  assert.equal(L.SRS.state.redo.length, 0);
});

test('practice mixes: every section shows up, and no rule follows itself', () => {
  const L = learner();
  const seen = play(L, 300, () => (Math.random() < 0.8 ? 'clean' : 'wrong'));
  assert.equal(new Set(seen.map(c => c.rule.module)).size, 5);
  let repeats = 0;
  seen.forEach((c, i) => { if (i && !c.again && !seen[i - 1].again && c.rule.id === seen[i - 1].rule.id) repeats++; });
  assert.ok(repeats <= 3, `${repeats} immediate repeats`);
  assert.ok(new Set(seen.map(c => c.rule.id)).size >= 32, 'too few different rules');
});

test('choosing one section practises that section only', () => {
  const L = learner();
  L.SRS.setScope('module', 'prefixes');
  play(L, 40).forEach(c => assert.equal(c.rule.module, 'prefixes'));
  L.SRS.setScope('rule', 'PFX:wy');
  play(L, 15).forEach(c => assert.equal(c.rule.id, 'PFX:wy'));
  L.SRS.setScope('all');
  assert.ok(new Set(play(L, 60).map(c => c.rule.module)).size > 2);
});

test('the last section cannot be switched off', () => {
  const L = learner();
  ['cases', 'verbs', 'prefixes', 'building'].forEach(m => assert.equal(L.SRS.setModule(m, false), false));
  assert.equal(L.SRS.setModule('small', false), true);
  play(L, 10).forEach(c => assert.equal(c.rule.module, 'small'));
});

test('days are the learner’s own, not UTC', () => {
  const L = learner();
  L.time.now = new Date(2026, 0, 10, 23, 50).getTime();
  play(L, 3);
  assert.equal(L.SRS.today().n, 3);
  L.time.now = new Date(2026, 0, 11, 0, 10).getTime();
  assert.equal(L.SRS.today().n, 0);
});

test('progress survives a reload, an export and an import', () => {
  const L = learner();
  play(L, 25, (c, i) => (i % 5 ? 'clean' : 'wrong'));
  const again = learner(L.store);
  assert.equal(again.SRS.state.pos, 25);
  const other = learner();
  other.SRS.importJSON(L.SRS.exportJSON());
  assert.equal(other.SRS.state.stats.total, 25);
  assert.throws(() => other.SRS.importJSON('{"hello":1}'), /not a Polski/);
  assert.equal(other.SRS.state.stats.total, 25, 'a bad file must not wipe progress');
});

test('progress from the previous version is carried over', () => {
  const v4 = { v: 4, pos: 90, skills: { 'PFX:wy': { n: 8, ok: 7, bad: 1, st: 4, ease: 2.6, ivl: 30, due: 110, last: 80 } }, items: {}, off: { modules: { small: true }, groups: {} }, newRate: 'more', stats: { total: 90, ok: 80 } };
  const L = learner({ polski_v4: JSON.stringify(v4) });
  assert.equal(L.SRS.level('PFX:wy'), 2);
  assert.equal(L.SRS.state.prefs.pace, 'brisk');
  assert.equal(L.SRS.state.off.small, true);
  assert.equal(L.SRS.state.stats.total, 90);
});

test('rules that went wrong in free writing are brought forward', () => {
  const L = learner();
  const it = some(L.PL, 'GEN:negation');
  for (let i = 0; i < 4; i++) L.SRS.record(it, 'clean');
  assert.equal(L.SRS.isDue('GEN:negation'), false);
  L.SRS.nudge(['GEN:negation', 'no-such-rule']);
  assert.equal(L.SRS.isDue('GEN:negation'), true);
});

test('whole sentences: known rules come with a sentence to write, new ones introduce themselves as always', () => {
  const L = learner();
  L.SRS.setPref('whole', true);
  const seen = play(L, 200);
  assert.ok(seen.filter(c => c.isNew).every(c => !c.whole));
  assert.ok(seen.filter(c => !c.isNew && !c.again).every(c => c.whole && L.PL.canWrite(c.item)));
  assert.ok(seen.filter(c => c.whole).length > 100);
});

test('a sentence in other words counts as a card, but the rule keeps its place', () => {
  const L = learner(), it = some(L.PL, 'GEN:negation');
  L.SRS.record(it, 'clean');
  const before = JSON.stringify(L.SRS.state.skills['GEN:negation']);
  L.SRS.record(it, 'other');
  assert.equal(JSON.stringify(L.SRS.state.skills['GEN:negation']), before);
  assert.equal(L.SRS.today().n, 2);
});
