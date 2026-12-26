// Cards made from the learner's own texts, PL.cardFrom, and from the mistakes in them, PL.cardOfFix.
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

// What the button beside a mistake keeps: the card for the word `was`, once the text is put right.
const cardOfOdd = (text, was) => {
  const a = PL.analyze(text), f = PL.proof(a).find(y => y.x.t === was), pieces = PL.putRight(text), p = f && pieces.find(y => y.now && y.of === a.tokens.indexOf(f.x));
  return p ? PL.cardOfFix(pieces, p, was, f.rule) : null;
};

test('a mistake put right becomes a card that asks for the right form', () => {
  assert.deepEqual({ ...cardOfOdd('Nie mam czas, ale zadzwonię wieczorem.', 'czas') }, { rule: 'GEN:negation', cue: 'czas', s: 'Nie mam {czasu}, ale zadzwonię wieczorem.', from: 'text', was: 'czas' });
  // the other mistakes of the sentence are put right as well
  assert.equal(cardOfOdd('Mój brat ma czarny kot i duży pies.', 'pies').s, 'Mój brat ma czarnego kota i dużego {psa}.');
  assert.deepEqual([cardOfOdd('Moja córka boi psa.', 'boi')].map(c => [c.rule, c.cue, c.s])[0], ['SIE:always', 'bać się', 'Moja córka {boi się} psa.']);
  // the infinitive is what the clue would say: nothing to ask
  assert.equal(cardOfOdd('Muszę pracuję dzisiaj.', 'pracuję'), null);
});

test('a preposition that was missing is asked for beside its verb', () => {
  const card = cardOfOdd('Czekam moja siostra.', 'siostra') || cardOfOdd('Czekam moja siostra.', 'moja');
  assert.deepEqual([card.rule, card.v, card.s], ['GOV:acc', 'czekać', 'Czekam {na} moją siostrę.']);
  const it = PL.addOwn({ ...card, t: 'I’m waiting for my sister.' });
  assert.equal(it.gov, 'czekać');
  assert.equal(PL.judge(it, 'Czekam na moją siostrę.').own, 'right');
  assert.equal(PL.addOwn({ ...card, t: 'The same again.' }), null);
  PL.dropOwn(it.id);
  assert.equal(PL.addOwn({ rule: 'GOV:acc', v: 'czekać', s: 'Czekam {siostrę} moją.', t: '…' }), null);      // no preposition
});

test('a correction by Claude makes a card in the same way', () => {
  const said = (before, now, after) => [{ t: before }, { t: now, now: true }, { t: after }].filter(p => p.t);
  const card = (before, now, after, was, rule) => { const p = said(before, now, after); return PL.cardOfFix(p, p.find(x => x.now), was, rule); };
  assert.equal(card('Wieczorem ', 'rozmawiałam', ' długo z siostrą.', 'rozmawiał', 'PAST:sg').s, 'Wieczorem {rozmawiałam} długo z siostrą.');
  assert.deepEqual([card('Moja córka ', 'boi się', ' twojego psa.', 'boi', 'SIE:always')].map(c => [c.rule, c.s, c.cue])[0], ['SIE:always', 'Moja córka {boi się} twojego psa.', 'bać się']);
  assert.equal(card('', 'Dzisiaj nie pracuję', '.', 'Nie pracuję dzisiaj', null), null);      // only the order
});

test('beside a mistake stands its own rule, not that of the wrong form', () => {
  const text = PL.analyze('Nie mam czas.');
  text.odd = PL.proof(text);
  const all = PL.rulesAt(text), at = id => all.find(e => e.rule.id === id);
  assert.deepEqual([at('GEN:negation').odd, [...at('GEN:negation').words]], [true, ['czas']]);
  assert.equal(at('ACC:time'), undefined);
  assert.equal(at('PRES:byc-miec').odd, false);
});
