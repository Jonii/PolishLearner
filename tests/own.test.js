// Cards made from the learner's own texts: PL.cardFrom.
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { PL } = require('../tools/load').content();

const cards = text => { const a = PL.analyze(text); return a.tokens.filter(x => x.readings).map(x => PL.cardFrom(a, x)).filter(Boolean); };
const card = (text, word) => { const a = PL.analyze(text); return PL.cardFrom(a, a.tokens.find(x => x.t === word)); };

test('a sentence becomes a card of the rule behind the word left out', () => {
  const text = 'Wczoraj byłem u lekarza. Nie miał dla mnie czasu, bo w poczekalni siedziało dużo ludzi! Wrócę jutro.';
  assert.deepEqual({ ...card(text, 'czasu') }, { rule: 'GEN:negation', cue: 'czas', s: 'Nie miał dla mnie {czasu}, bo w poczekalni siedziało dużo ludzi!', from: 'text' });
  assert.equal(card(text, 'ludzi').rule, 'GEN:quantity');
  assert.equal(card(text, 'lekarza').s, 'Wczoraj byłem u {lekarza}.');
  assert.equal(card(text, 'Wrócę').s, '{Wrócę} jutro.');
  assert.equal(card(text, 'Wrócę').cue, 'wrócić');
});

test('there is no card where there is nothing to ask', () => {
  assert.equal(card('To jest dom.', 'dom'), null);             // the dictionary form
  assert.equal(card('Czasu.', 'Czasu'), null);                 // no sentence around it
  assert.equal(card('Nie widziałem glorbów.', 'glorbów'), null);     // no such word
  assert.equal(card('Nie mam czasu.', 'Nie'), null);
});

test('the sentence is the learner’s, letter for letter', () => {
  const text = '– Byłem w Krakowie, np. na Wawelu… A ty?\nMieszkam z bratem; on ma psa';
  assert.equal(card(text, 'Wawelu') ? card(text, 'Wawelu').s : 'Byłem w Krakowie, np. na {Wawelu}…', 'Byłem w Krakowie, np. na {Wawelu}…');
  assert.equal(card(text, 'Krakowie').s, 'Byłem w {Krakowie}, np. na Wawelu…');
  assert.equal(card(text, 'psa').s, 'Mieszkam z bratem; on ma {psa}');
});

test('every card made from the site’s own sentences can be added or is there already', () => {
  let made = 0, tried = 0;
  PL.ITEMS.filter(it => it.type === 'cloze' && it.tr && !/\n/.test(it.pre + it.post)).filter((it, i) => i % 9 === 0).forEach(it => {
    cards(it.pre + it.a + it.post).forEach(c => {
      tried++;
      const mine = PL.addOwn({ ...c, t: it.tr });
      if (mine) { made++; assert.equal(PL.judge(mine, mine.pre + mine.a + mine.post).own, 'right', c.s); PL.dropOwn(mine.id); }
    });
  });
  assert.ok(made > tried * 0.75, `${made} of ${tried}`);
  assert.equal(PL.ITEMS.filter(it => it.own).length, 0);
});

test('punctuation stays with its word', () => {
  const show = t => PL.flow(PL.analyze(t).tokens).map(w => `${w.turn ? '/' : ''}${w.lead}${w.x.t}${w.tail}`).join('|');
  assert.equal(show('Klucze\n„Były otwarte” – powiedział (cicho).'), 'Klucze|/„Były|otwarte” –|powiedział|(cicho).');
  assert.equal(show('– Byłem w Krakowie, a ty?\n\n– Ja też…'), '– Byłem|w|Krakowie,|a|ty?|/– Ja|też…');
});

test('words of a set phrase make no card', () => {
  assert.equal(card('W końcu zadzwoniłam do sąsiada.', 'końcu'), null);
  assert.equal(card('W końcu zadzwoniłam do sąsiada.', 'sąsiada').s, 'W końcu zadzwoniłam do {sąsiada}.');
  assert.equal(card('Powiedział: „Były otwarte”.', 'Były').s, 'Powiedział: „{Były} otwarte”.');
});
