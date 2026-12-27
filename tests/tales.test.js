// tales.js and tale.js: stories with their prefixes missing.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { PL, SRS } = require('../tools/load').content({ extra: ['js/srs.js'] });
SRS.load();

const stories = PL.TALES.map(t => PL.tale(t.id));
const gap = (id, word) => PL.tale(id).gaps.find(g => g.word === word);
const plain = x => JSON.parse(JSON.stringify(x));

test('a story is its lines, whole, with a gap for each prefix', () => {
  const { lines, gaps, paras } = PL.tale('kot');
  assert.equal(lines[0].text, 'Rano kot wyszedł z domu, bo w kuchni nie było nic do jedzenia.');
  assert.deepEqual([gaps[0].word, gaps[0].a, gaps[0].rest, gaps[0].stamp, gaps[0].lemma], ['wyszedł', 'wy', 'szedł', 'wy', 'wyjść']);
  assert.equal(gaps[0].line, lines[0]);
  assert.equal(paras.flat().length, lines.length);
  assert.equal(PL.tale('kota'), null);
});

test('who speaks begins a paragraph, and so does what follows', () => {
  stories.forEach(T => T.paras.forEach(p => assert.ok(p.length === 1 || p.every(l => !l.says), `${T.id}: ${p.map(l => l.text).join(' ')}`)));
});

test('the prefix of a gap is right in every spelling', () => {
  stories.forEach(T => T.gaps.filter(g => g.stamp).forEach(g => {
    assert.ok(PL.withStamp(g, g.stamp).right, `${T.id}: ${g.word}`);
    g.also.forEach(p => assert.equal((PL.withStamp(g, PL.stampOf(`${p}-`)) || {}).also, p, `${T.id}: ${p} for ${g.word}`));
  }));
  assert.equal(gap('kot', 'rozeszli').stamp, 'roz');
  assert.equal(gap('sukienka', 'zdjął').stamp, 'z');
});

test('another prefix says what it would have made of the word', () => {
  const word = (id, w, key) => { const x = PL.withStamp(gap(id, w), key); return x && [x.w, PL.brief(x.m)]; };
  assert.deepEqual(plain(word('kot', 'wyszedł', 'od')), ['odejść', 'to walk away']);
  assert.deepEqual(plain(word('slub', 'pobrać', 'u')), ['ubrać się', 'to get dressed'], 'the verb has się in this line');
  assert.equal(PL.withStamp(gap('kot', 'wyszedł'), 'wz').w, 'wzejść');
  assert.equal(PL.withStamp(gap('mecz', 'zabiję') || gap('mecz', 'Zabiję'), 'nad'), null, 'there is no such word');
});

test('a prefix that fits as well stays in the story', () => {
  const g = gap('kot', 'nadszedł'), mine = PL.wordWith(g, 'przy');
  assert.deepEqual([mine.word, mine.lemma, mine.x.t], ['przyszedł', 'przyjść', 'przyszedł']);
  assert.match(mine.res.tokens.map(x => x.t).join(''), /przyszedł/);
  assert.equal(g.word, 'nadszedł', 'and the story itself is as it was');
  assert.equal(PL.wordWith(g, ''), g);
});

test('a word is shown with the meaning it has in its line', () => {
  const [here, more] = PL.sensesOf(gap('buty', 'obchodzi'));
  assert.equal(here, 'to concern');
  assert.match(more, /walk around.*celebrate/);
  assert.equal(PL.sensesOf(gap('buty', 'obchodził'))[0], 'to celebrate');
  assert.equal(PL.sensesOf(gap('kot', 'wyszedł'))[0], 'to go out, leave');
});

test('the gaps that have a card are that card', () => {
  const cards = stories.flatMap(T => T.gaps.filter(g => g.card));
  assert.ok(cards.length > 150);
  cards.forEach(g => {
    assert.equal(g.card.type, 'stamp');
    assert.equal(g.card.stamp, g.stamp, g.word);
  });
});

test('done or going on: both verbs are there, and why it is this one', () => {
  const g = gap('alibi', 'robił');
  assert.deepEqual([g.other, g.why, g.stamp], ['zrobił', 'going', undefined]);
  assert.ok(PL.tale('alibi').aspect && !PL.tale('kot').aspect);
  Object.values(PL.ASPECT_WHY).forEach(([hint, why]) => assert.ok(/\?$/.test(hint) && /[.!*]$/.test(why), hint));
});

test('a story is remembered, gap by gap, and how often it was told', () => {
  assert.deepEqual(plain(SRS.told('kot')), { got: [], n: 0 });
  SRS.tell('kot', ['c', undefined, 'w:przy'], false);
  assert.deepEqual(plain(SRS.told('kot')), { got: ['c', null, 'w:przy'], n: 0 });
  SRS.tell('kot', ['c', 'h', 'w:przy'], true);
  SRS.tell('kot', []);
  assert.deepEqual(plain(SRS.told('kot')), { got: [], n: 1 });
});
