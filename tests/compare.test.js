// Whole sentences compared with ours: right answers must pass, and what is wrong has to be named without giving it away.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { PL } = require('../tools/load').content();

const cards = PL.ITEMS.filter(PL.canWrite);
const full = it => it.pre + it.a + it.post;
const compare = (mine, ours, said) => PL.compare(PL.analyze(mine), PL.analyze(ours), said);
const told = ds => ds.map(d => `${d.kind}${d.wrong ? '!' : d.wrong === null ? '?' : ''} ${d.x ? PL.norm(d.x.t) : '-'}`).join(', ');

test('the right answer to every card passes, and so does each of its alternatives', () => {
  assert.ok(cards.length > 1000);
  const refused = cards.flatMap(it => [it.a, ...it.alt].map(a => ({ it, text: it.pre + a + it.post })))
    .filter(({ it, text }) => { const j = PL.judge(it, text.replace(/[.!?,]/g, '').toLowerCase()); return j.own !== 'right' || j.diffs.some(d => d.wrong !== false); });
  assert.equal(refused.map(r => r.text).join('\n'), '');
});

test('no nudge contains the form it is about', () => {
  const leaks = [];
  cards.forEach(it => {
    const L = PL.LEX[(it.lemma || '').replace(/ się$/, '')], wrong = L && Object.values(L.forms).flat().find(f => PL.norm(f) !== PL.norm(it.a));
    if (!wrong || !PL.LEX[L.lemma]) return;
    PL.judge(it, it.pre + wrong + it.post).diffs.forEach(d => { if (d.y && d.wrong && [...d.hint.matchAll(/\*([^*]+)\*/g)].some(m => PL.norm(m[1]) === PL.norm(d.y.t) && PL.norm(d.y.t) !== PL.norm(d.x ? d.x.t : ''))) leaks.push(`${full(it)}: ${d.hint}`); });
  });
  assert.equal(leaks.join('\n'), '');
});

test('each kind of difference is told apart', () => {
  const cases = [
    ['Nie mam czas', 'Nie mam czasu.', 'form! czas'],
    ['Nie mam casu', 'Nie mam czasu.', 'slip! casu'],
    ['Zolty dom', 'Żółty dom.', 'letters! zolty'],
    ['Mam wielka dom', 'Mam wielki dom.', 'form! wielka'],
    ['Czytam tę książkę ja', 'Czytam tę książkę.', 'extra ja'],
    ['Ja czytam tę książkę', 'Czytam tę książkę.', 'extra ja'],
    ['Czytam książkę', 'Czytam tę książkę.', 'missing! -'],
    ['Tę książkę czytam', 'Czytam tę książkę.', 'order -'],
    ['Jak nazywasz się', 'Jak się nazywasz?', 'order! się'],
    ['Kawa skończyła się', 'Kawa się skończyła.', 'order się'],
    ['Usiadł i uśmiechnął się', 'Usiadł i się uśmiechnął.', 'order -'],
    ['Idę w domu', 'Idę do domu.', 'word! w'],
    ['Czytam nową gazetę', 'Czytam tę gazetę.', 'word? nową'],
    ['Pisałem list', 'Napisałem list.', 'partner? pisałem'],
    ['Kupię chleba', 'Kupię chleb.', 'some chleba'],
    ['Myję mnie', 'Myję się.', 'self! mnie'],
    ['Ten dom jest wysoki', 'Ten dom jest wyższy.', 'grade! wysoki'],
    ['Mieszkam z we Wrocławiu', 'Mieszkam we Wrocławiu.', 'extra? z'],
    ['Się myję', 'Myję się.', 'order! się'],
  ];
  assert.equal(cases.map(([mine, ours]) => `${mine}: ${told(compare(mine, ours))}`).join('\n'), cases.map(([mine, , kinds]) => `${mine}: ${kinds}`).join('\n'));
});

test('who is speaking counts only where the English says it', () => {
  assert.equal(told(compare('Byłam w domu', 'Byłem w domu.', 'I was at home.')), 'who byłam');
  assert.equal(told(compare('Byłam w domu', 'Byłem w domu.', 'I (m.) was at home.')), 'who! byłam');
});

test('a card is judged by its own word', () => {
  const it = cards.find(i => full(i) === 'Mój dziadek założył tę firmę.');
  const own = text => PL.judge(it, text).own;
  assert.equal(own('Mój dziadek założył ta firma'), 'right');         // the rest is told, but does not count against the rule
  assert.equal(own('Moj dziadek zalozyl te firme'), 'near');
  assert.equal(own('Mój dziadek założyła tę firmę'), 'wrong');
  assert.equal(own('Mój dziadek przełożył tę firmę'), 'wrong');       // another word of the family that was asked about
  assert.equal(own('Mój dziadek otworzył tę firmę'), null);           // other words: no telling
  assert.equal(own('Tę firmę założył mój dziadek'), 'right');
});

test('a missing word is put where it belongs', () => {
  const d = compare('Idę kina', 'Idę do kina.').find(e => e.kind === 'missing');
  assert.equal(d.at, 1);
  assert.equal(d.hint, 'A preposition is missing before *kina*.');
});

test('a translation chooses among the meanings of a word', () => {
  assert.equal(PL.glossIn('to put on; to set up, found; to assume', 'My grandad founded this company.'), 'found');
  assert.equal(PL.glossIn('firm, company', 'Two companies went under.'), 'company');
  assert.equal(PL.glossIn('to put on; to assume', 'He did it.'), 'put on');
});

test('przepraszam is a small word, but the wrong person of it is still told', () => {
  const d = compare('Przepraszamy, gdzie jest poczta?', 'Przepraszam, gdzie jest poczta?');
  assert.equal(d.length, 1);
  assert.equal(d[0].hint, 'Yours says ‘we’re doing it’. Here it is ‘I’m doing it’.');
});
