// What a word means where it stands, and expressions of several words (sense.js, data/idioms.js).
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { PL } = require('../tools/load').content();

const read = text => PL.analyze(text).tokens.filter(x => x.readings);
const told = text => PL.analyze(text).phrases.map(p => p.phrase.en);
const gloss = (text, word) => { const x = read(text).find(y => y.t === word), r = x.readings[0]; return r.link || PL.gloss1(r.m || PL.glossOf(r.word)); };
const same = cases => assert.equal(cases.map(([text, w]) => `${text} ${w}: ${gloss(text, w)}`).join('\n'), cases.map(([text, w, m]) => `${text} ${w}: ${m}`).join('\n'));

test('small words mean what their neighbours let them mean', () => same([
  ['Tak, chętnie.', 'Tak', 'yes'], ['To jest tak proste.', 'tak', 'so'], ['Zrób to tak.', 'tak', 'like this'],
  ['Czy masz czas?', 'Czy', 'yes or no?'], ['Kawa czy herbata?', 'czy', 'or'], ['Nie wiem, czy przyjdzie.', 'czy', 'whether'],
  ['Jak się masz?', 'Jak', 'how'], ['Śpiewa jak ptak.', 'jak', 'like'], ['Jest tak wysoki jak ojciec.', 'jak', 'as'], ['Jak masz na imię?', 'Jak', 'what'],
  ['Nie wiem, jak to zrobić.', 'jak', 'how'], ['Jak byłem mały, mieszkałem na wsi.', 'Jak', 'when'],
  ['Poczekaj, aż wrócę.', 'aż', 'until'], ['Już nie pada.', 'Już', 'any more'], ['Już wróciłem.', 'Już', 'already'],
  ['Jeszcze śpi.', 'Jeszcze', 'still'], ['Jeszcze nie śpi.', 'Jeszcze', 'yet'], ['Kto jeszcze przyjdzie?', 'jeszcze', 'else'], ['Poproszę jeszcze jedną kawę.', 'jeszcze', 'more'],
  ['Właśnie wróciłem.', 'Właśnie', 'just'], ['To właśnie on.', 'właśnie', 'exactly'],
  ['Uczę się polskiego, żeby rozmawiać z babcią.', 'żeby', 'in order to'], ['Chcę, żebyś przyszedł.', 'żebyś', 'that'], ['Mów głośniej, żebym cię słyszał.', 'żebym', 'so that'],
  ['Ale piękny widok!', 'Ale', 'how'], ['Pada, ale idziemy.', 'ale', 'but'],
]));

test('to is “this”, “is”, “then” or nothing but a link', () => same([
  ['Motyl to owad.', 'to', 'is'], ['Jeśli pada, to zostaję w domu.', 'to', 'then'], ['To ja.', 'To', 'it is'], ['Kto to kupił?', 'to', 'this'],
]));

test('prepositions mean what the word after them makes of them', () => same([
  ['Stół jest z drewna.', 'z', 'of'], ['Wracam z pracy.', 'z', 'from'], ['Idę z bratem.', 'z', 'with'],
  ['Jestem na lotnisku.', 'na', 'at'], ['Na zdjęciu jest mój brat.', 'Na', 'in'], ['Książka leży na stole.', 'na', 'on'],
  ['Rok przed wojną.', 'przed', 'before'], ['Wyjechał przed rokiem.', 'przed', 'ago'], ['Dom został zbudowany przez mojego dziadka.', 'przez', 'by'],
]));

test('words with several lives: pan, zostać, mieć', () => same([
  ['Czy ma pan chwilę?', 'pan', 'you'], ['Pan Nowak już wyszedł.', 'Pan', 'Mr'], ['Został lekarzem.', 'Został', 'become'], ['Został w domu.', 'Został', 'stay'],
  ['Mam to zrobić jutro.', 'Mam', 'be supposed to'], ['Mam psa.', 'Mam', 'have'],
]));

test('the -ł form is no past beside będzie and after żeby', () => {
  const moved = text => read(text).filter(x => x.moved).map(x => `${x.t} ${PL.whyOf(x).form}`).join();
  assert.match(moved('Jutro będziemy grali w karty.'), /^grali FUT:bede$/);
  assert.match(moved('Chcę, żebyś to przeczytał.'), /^przeczytał/);
  assert.equal(moved('Wczoraj graliśmy w karty.'), '');
  assert.equal(moved('Powiedział, że to przeczytał.'), '');
  const parts = PL.readingParts(read('Jutro będziemy grali w karty.')[2]);
  assert.ok(!parts.some(p => /past/.test(p.g || '')), parts.map(p => p.g).join());
});

test('small traps of reading: a number’s ending, his film, we have', () => {
  const word = (text, w) => { const r = read(text).find(x => x.t === w).readings[0]; return `${r.word} ${r.slot || r.key || r.kind}`; };
  assert.equal(read('Spotkajmy się 25go grudnia.').map(x => x.t).join(' '), 'Spotkajmy się grudnia');
  assert.equal(word('Poszliśmy na jego film.', 'jego'), 'jego little');
  assert.equal(word('Nie mamy czasu.', 'mamy'), 'mieć pres.1pl');
  assert.equal(word('Nie zwróciłem na to uwagi.', 'uwagi'), 'uwaga sg.GEN');
  assert.equal(word('Mam na to ochotę.', 'ochotę'), 'ochota sg.ACC');
  assert.equal(read('Czekam na to miasto.').pop().had.gov.word, 'na');
  assert.equal(word('To było za komuny.', 'komuny'), 'komuna sg.GEN');
});

test('an expression is found whatever stands between its words, and in every form of its verb', () => {
  [
    ['Nie zwróciłem na to uwagi.', 'to pay attention to, notice; (komuś) to tell off'],
    ['Czy zwracasz na to uwagę?', 'to pay attention to, notice; (komuś) to tell off'],
    ['Mam na to wielką ochotę.', 'to feel like (something)'],
    ['Wyszła za mąż za Marka.', 'to marry (said of a woman)'],
    ['Nie jestem w stanie tego zrobić.', 'to be able to'],
    ['Jakie masz plany? Nie mam pojęcia.', 'to have no idea'],
    ['Zadzwoniłem po straż pożarną.', 'fire brigade'],
    ['To dla niego bułka z masłem.', 'something very easy'],
    ['Znowu kupiłeś kota w worku.', 'to buy something without having seen it'],
  ].forEach(([text, en]) => assert.ok(told(text).includes(en), `${text} → ${told(text)}`));
});

test('and it is not found where the words mean what they say', () => {
  ['Mam dość dużo pracy.', 'Jest w złym stanie.', 'Mam dobre pojęcie o tym.', 'Uwaga, zwrócił pieniądze.', 'W worku jest kot.'].forEach(text => assert.equal(told(text).join(), '', text));
});

test('the site can read every word of the expressions it knows', () => {
  const keys = [...fs.readFileSync(path.join(__dirname, '../public/data/idioms.js'), 'utf8').matchAll(/^  '([^']+)': ['[]/gm)].map(m => m[1]);
  assert.ok(keys.length > 400, `${keys.length} expressions`);
  const unread = keys.flatMap(k => k.replace(/[(),]/g, ' ').split(/[\s/_]+/).filter(Boolean)).filter(w => read(w).some(x => !x.readings[0].sure));
  assert.equal([...new Set(unread)].join(), '');
});

test('a card with a picture says what it is good for among other pictures', () => {
  const cards = PL.BY_RULE['SW:idiom'], pictures = new Set(PL.PHRASES.filter(p => p.rule === 'SW:idiom').map(p => p.en));
  assert.ok(cards.length > 50);
  cards.forEach(it => { assert.ok(it.lit, it.word); PL.optionsFor(it).forEach(o => assert.ok(pictures.has(o), o)); });
  const others = PL.ITEMS.filter(it => it.type === 'meaning' && it.rule !== 'SW:idiom');
  others.forEach(it => assert.ok(!PL.optionsFor(it).some(o => pictures.has(o)), it.word));
});
