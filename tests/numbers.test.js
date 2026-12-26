// Numbers: what the cards say has to be what the figures say, and the reader has to see what a number does to its neighbours.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { PL } = require('../tools/load').content();

/* A speller of its own, fed by the table of numbers the learner sees. */
const grid = PL.PATTERNS.numbers.rows.map(r => r.map(c => c.split(', ')[0]));
const [one, , teen, ten, hundred, nth] = [0, 1, 2, 3, 4, 5].map(i => grid.map(r => r[i]));
const spell = n => {
  if (n >= 1000) { const t = Math.floor(n / 1000); return [t === 1 ? 'tysiąc' : `${spell(t)} ${t % 10 >= 2 && t % 10 <= 4 && (t < 10 || t > 20) ? 'tysiące' : 'tysięcy'}`, spell(n % 1000)].join(' ').trim(); }
  if (n >= 100) return `${hundred[Math.floor(n / 100) - 1]} ${spell(n % 100)}`.trim();
  if (n > 10 && n < 20) return teen[n - 11];
  return [n >= 10 ? ten[Math.floor(n / 10) - 1] : '', n % 10 ? one[n % 10 - 1] : ''].join(' ').trim();
};
const TENTH = { 10: 'dziesiąty', 11: 'jedenasty', 12: 'dwunasty', 13: 'trzynasty', 14: 'czternasty', 15: 'piętnasty', 16: 'szesnasty', 17: 'siedemnasty', 18: 'osiemnasty', 19: 'dziewiętnasty', 20: 'dwudziesty', 30: 'trzydziesty', 40: 'czterdziesty' };
const order = n => TENTH[n] || [TENTH[n - n % 10], nth[n % 10 - 1]].filter(Boolean).join(' ');
const ends = (w, y, i) => w.split(' ').map(x => x.replace(/y$/, y).replace(/i$/, i)).join(' ');      // \b does not know Polish letters
const of = n => ends(order(n), 'ego', 'iego');
const at = n => ends(order(n), 'ej', 'iej');
const she = n => ends(order(n), 'a', 'ia').replace('drugia', 'druga');
const MONTHS = { March: 'marca', May: 'maja', October: 'października', November: 'listopada' };

// Every way to say it that a card may use.
function ways(en) {
  let m;
  if ((m = /^(\d+)( zł)?$/.exec(en))) return [spell(+m[1])];
  if ((m = /^(\d+)\.(\d)$/.exec(en))) return [`${spell(+m[1])} i ${spell(+m[2])} dziesiątych`];
  if ((m = /^on (\d+) (\w+)$/.exec(en))) return [`${of(+m[1])} ${MONTHS[m[2]]}`];
  if ((m = /^in (\d+)$/.exec(en))) { const y = +m[1], r = y % 100; return [`w ${spell(y - r)} ${ends(order(r), 'ym', 'im')} roku`]; }
  if ((m = /^(?:at )?(\d+):(\d+)( in the afternoon)?$/.exec(en))) {
    const h = +m[1], min = +m[2], on = h % 12 + 1, h24 = m[3] ? h + 12 : h;
    const said = k => (k === 1 ? ['minuta'] : k === 2 ? ['dwie'] : k === 15 ? ['piętnaście', 'kwadrans'] : [spell(k)]);
    return [...(min ? [`o ${at(h24)} ${spell(min)}`] : [`o ${at(h24)}`]), ...(min === 30 ? [`wpół do ${at(on)}`] : []), ...said(min || 60).map(x => `${x} po ${at(h)}`), ...said(60 - min).map(x => `za ${x} ${she(on)}`)];
  }
  return null;
}

test('every number, hour and date on a card is what the figures say, and so are the wrong ones', () => {
  let n = 0;
  PL.ITEMS.filter(it => it.type === 'read' && ways(it.a)).forEach(it => {
    const said = PL.norm(it.word);
    assert.ok(ways(it.a).some(w => said.includes(PL.norm(w))), `${it.word}: not ${it.a} (${ways(it.a)})`);
    it.opts.forEach(o => {
      const pl = /\*(.+)\*/.exec(it.whyNot[o])[1];
      assert.ok(ways(o).some(w => PL.norm(pl) === PL.norm(w)), `${pl}: not ${o} (${ways(o)})`);
      n++;
    });
  });
  assert.ok(n > 40);
});

test('the reader sees who counts whom', () => {
  const read = (s, w) => { const x = PL.analyze(s).tokens.find(t => t.t === w), r = x.readings[0]; return [r.word, r.key].join(' '); };
  assert.equal(read('Dwóch studentów czeka.', 'studentów'), 'student pl.GEN');
  assert.equal(read('Dwie siostry czekają.', 'siostry'), 'siostra pl.NOM');
  assert.equal(read('Pięć kobiet czeka.', 'kobiet'), 'kobieta pl.GEN');
  assert.equal(read('Rozmawiam z trzema psami.', 'psami'), 'pies pl.INS');
});

test('before a word of time a preposition speaks of time', () => {
  const says = (s, p) => PL.gloss1(PL.analyze(s).tokens.find(t => PL.norm(t.t) === p).readings[0].m);
  const cases = {
    'Wstaję o ósmej.': 'o at', 'Myślę o drugiej żonie.': 'o about', 'Idę tam w piątek.': 'w on', 'Pracuję w biurze.': 'w in', 'Zrobił to w godzinę.': 'w in',
    'Wracam za dwa dni.': 'za in', 'Wracam za 10 minut.': 'za in', 'Płacę za kawę.': 'za for', 'Czekałem przez godzinę.': 'przez for', 'Idę przez park.': 'przez through',
    'Zostaję do piątku.': 'do until', 'Idę do sklepu.': 'do to', 'Jestem tu od roku.': 'od since', 'Pracuję od środy do piątku.': 'od from', 'Jadę na tydzień.': 'na for',
  };
  Object.entries(cases).forEach(([s, want]) => { const [p, en] = want.split(' '); assert.equal(says(s, p), en, s); });
});

test('a number form says what it goes with', () => {
  PL.openWord('dwa');
  const L = PL.LEX.dwa;
  assert.equal(PL.goesWith(L, 'NOM', 'dwie'), 'feminine words');
  assert.equal(PL.goesWith(L, 'NOM', 'dwóch'), 'men');
  assert.equal(PL.goesWith(L, 'GEN', 'dwóch'), '');
  assert.equal(PL.parts('dwunastu', { lemma: 'dwanaście', key: 'GEN' }).map(p => p.t).join('|'), 'dwu|na|st|u');
});
