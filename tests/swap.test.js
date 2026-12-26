// swap.js: the same word, and where possible the same sentence, with another prefix.
const test = require('node:test');
const assert = require('node:assert');
const { PL, ctx } = require('../tools/load').content({ extra: ['js/tutor.js'] });
const Tutor = require('node:vm').runInContext('Tutor', ctx);

const at = (text, w) => { const res = PL.analyze(text); return [res, res.tokens.find(x => x.t === w)]; };
const others = (text, w) => PL.swaps(...at(text, w));
// The sentence with another verb in the place of w, or null
function said(text, w, verb) {
  const [res, x] = at(text, w), s = PL.swaps(res, x).find(o => o.word === verb);
  assert.ok(s, `${verb} is not among the relatives of ${w}`);
  const n = PL.swapped(res, x, s);
  return n && n.said.map(p => p.t).join('');
}

test('with verbs of motion the prefix brings its own preposition', () => {
  const home = 'Wczoraj wyszedł z domu.';
  assert.equal(said(home, 'wyszedł', 'wejść'), 'Wczoraj wszedł do domu.');
  assert.equal(said(home, 'wyszedł', 'odejść'), 'Wczoraj odszedł od domu.');
  assert.equal(said(home, 'wyszedł', 'przejść'), 'Wczoraj przeszedł przez dom.');
  assert.equal(said(home, 'wyszedł', 'obejść'), 'Wczoraj obszedł dom.');
  assert.equal(said(home, 'wyszedł', 'iść'), 'Wczoraj szedł do domu.');
  assert.equal(said('Jadę jutro do Krakowa.', 'Jadę', 'odjechać'), 'Odjadę jutro z Krakowa.');
  assert.equal(said('Wyszedł z poczty.', 'Wyszedł', 'wejść'), 'Wszedł na pocztę.');
  assert.equal(said('Lecę na Maltę.', 'Lecę', 'wylecieć'), 'Wylecę z Malty.');
  assert.equal(said('Weszliśmy na wysoką górę.', 'Weszliśmy', 'zejść'), 'Zeszliśmy z wysokiej góry.');
  assert.equal(said('Podeszła do okna.', 'Podeszła', 'odejść'), 'Odeszła od okna.');
});

test('people are not places', () => {
  assert.equal(said('Poszłam do lekarza.', 'Poszłam', 'wyjść'), 'Wyszłam od lekarza.');
  assert.equal(said('Przyszła do mnie.', 'Przyszła', 'odejść'), 'Odeszła ode mnie.');
  assert.equal(said('Odszedł od niej wczoraj.', 'Odszedł', 'podejść'), 'Podszedł do niej wczoraj.');
  assert.ok(!others('Poszłam do lekarza.', 'Poszłam').some(s => s.word === 'zejść'), 'nobody climbs down from a doctor');
});

test('what is carried goes back, over or away', () => {
  const book = 'Przyniosła książkę do biblioteki.';
  assert.equal(said(book, 'Przyniosła', 'odnieść'), 'Odniosła książkę do biblioteki.');
  assert.equal(said(book, 'Przyniosła', 'wynieść'), 'Wyniosła książkę z biblioteki.');
  assert.ok(!others(book, 'Przyniosła').some(s => /^(znieść|ponieść|donieść)$/.test(s.word)), 'to bear, to suffer and to inform are something else');
});

test('what is not a place stays as it is', () => {
  assert.equal(said('Doszedł do wniosku, że to prawda.', 'Doszedł', 'wyjść'), null);
  assert.equal(said('Wychodzę z siostrą z domu.', 'Wychodzę', 'wchodzić'), 'Wchodzę z siostrą do domu.');
  assert.equal(said('Jadę do Polski na tydzień.', 'Jadę', 'wyjechać'), 'Wyjadę z Polski na tydzień.');
  assert.deepEqual([...others('Idziemy na spacer.', 'Idziemy')].map(s => s.word), ['pójść', 'wyjść', 'przyjść']);
  assert.ok(said('Goście już poszli.', 'poszli', 'przyjść'));
  assert.equal(said('W końcu nadeszła wiosna.', 'nadeszła', 'podejść'), null);
});

test('the aspect partner takes the same sentence, and needs no będę', () => {
  assert.equal(said('Czytam książkę.', 'Czytam', 'przeczytać'), 'Przeczytam książkę.');
  assert.equal(said('Będę czytać książkę.', 'czytać', 'przeczytać'), 'Przeczytam książkę.');
  assert.equal(said('Jutro będę pisał list.', 'pisał', 'napisać'), 'Jutro napiszę list.');
  assert.equal(said('Napisałem list.', 'Napisałem', 'pisać'), 'Pisałem list.');
  assert.equal(said('Zaczynam pisać list.', 'pisać', 'napisać'), null);
  assert.equal(said('Zawsze uczę się wieczorem.', 'uczę', 'nauczyć'), null);
  assert.equal(said('Robię obiad.', 'Robię', 'podrobić'), null, 'nobody forges a dinner');
});

test('nothing that nobody would say', () => {
  const none = (text, w, verb) => { const [res, x] = at(text, w), s = PL.swaps(res, x).find(o => o.word === verb); assert.equal(s ? PL.swapped(res, x, s) : null, null, `${text} ${verb}`); };
  none('Nie złość się na mnie.', 'złość', 'rozzłościć');               // what must not be done is imperfective
  none('Możesz mi wytłumaczyć, dokąd idziesz?', 'wytłumaczyć', 'tłumaczyć');
  none('Mój syn już umie czytać.', 'czytać', 'przeczytać');             // to read what?
  none('Nie chce mi się gotować.', 'gotować', 'ugotować');
  none('Jego matka nadal pierze mu skarpetki.', 'pierze', 'wyprać');    // it goes on
  none('Jadę do Polski na tydzień.', 'Jadę', 'objechać');
  assert.ok(!others('Chodź szybko, mama cię woła!', 'Chodź').some(s => /^(do|pod)chodzić$/.test(s.word)), 'to where?');
  assert.ok(!others('Chciałbym kawę, proszę.', 'Chciałbym').some(s => s.word === 'zechcieć'));
  assert.equal(said('Czytam gazetę.', 'Czytam', 'przeczytać'), 'Przeczytam gazetę.');
});

test('the reason is given only where something had to change, and says who decides', () => {
  const why = (text, w, verb) => { const [res, x] = at(text, w); return PL.swapped(res, x, PL.swaps(res, x).find(s => s.word === verb)).why; };
  assert.equal(why('Codziennie chodzę na basen.', 'chodzę', 'wchodzić'), '');
  assert.equal(why('Codziennie chodzę na basen.', 'chodzę', 'wychodzić'), '*wy-*, out of something, goes with *z* and the genitive');
  assert.match(why('Zejdź z drzewa!', 'Zejdź', 'wejść'), /whichever the place wants: here \*na\* and the accusative$/);
  const m = (text, w, verb) => others(text, w).find(s => s.word === verb).m;
  assert.equal(m('Teraz idę do sklepu.', 'idę', 'przejść'), 'to go through');
  assert.equal(m('Idę przez ulicę.', 'Idę', 'przejść'), 'to cross');
});

test('the relatives stand in the same form and share the aspect', () => {
  const list = others('Ona przepisała list.', 'przepisała');
  assert.ok(list.length > 8 && list.some(s => s.t === 'podpisała' && s.does && /sign/.test(s.m)));
  assert.ok(list.every(s => s.t.endsWith('pisała')));
  assert.ok(list.filter(s => !s.bare).every(s => s.asp === 'pf') && list[list.length - 1].bare, 'the one without a prefix comes last');
  assert.ok(others('Powiedział prawdę.', 'Powiedział').some(s => s.t === 'opowiedział'), 'what is built on a prefixed verb');
  assert.equal(others('Mogę przyjść jutro.', 'Mogę').length, 0, 'pomóc takes no infinitive');
  assert.equal(others('Był w domu.', 'Był').length, 0);
  assert.equal(others('Nie stać nas na nowy samochód.', 'stać').length, 0, 'an expression stays as it is');
});

test('in the site’s own sentences nothing new looks wrong afterwards', () => {
  const texts = [...new Set(PL.ITEMS.filter(it => it.type === 'cloze' && it.tr && /^(MOT|PFX|PRES|PAST)/.test(it.rule)).map(it => (it.pre + it.a + it.post).replace(/\n/g, ' ')))].filter((_, i) => i % 3 === 0);
  let made = 0;
  texts.forEach(t => {
    const res = PL.analyze(t); res.odd = PL.proof(res);
    res.tokens.filter(x => x.readings && PL.is.verb(x.readings[0])).forEach(x => PL.swaps(res, x).forEach(s => {
      const n = PL.swapped(res, x, s);
      if (!n) return;
      made++;
      assert.equal(n.said.filter(p => p.verb).length, 1, t);
      assert.ok(n.x && PL.norm(n.x.t) === PL.norm(n.said.find(p => p.verb).t), `${t}: ${s.t}`);
      assert.ok(!/ {2}|^\s/.test(n.said.map(p => p.t).join('')), t);
    }));
  });
  assert.ok(made > 80, `${made} sentences`);
});

test('Claude’s sentences are kept only where the verb is in them', () => {
  const [res, x] = at('Robię obiad.', 'Robię'), list = PL.swaps(res, x), n = w => list.findIndex(s => s.word === w) + 1, q = Tutor.swap(res, x, list);
  assert.ok(q.user.includes('Robię obiad.') && q.user.includes('podrobić'));
  const made = q.clean({ verbs: [
    { n: n('zrobić'), pl: 'Zrobię obiad.', fits: true, en: 'I will make dinner.', does: 'It gets done.' },
    { n: n('podrobić'), pl: 'Podrobię jego podpis.', fits: false, en: 'I will forge his signature.', does: 'On the sly.' },
    { n: n('zarobić'), pl: 'Dostanę dużo pieniędzy.', fits: false, en: 'I will get a lot of money.', does: 'For keeps.' },
    { n: 99, pl: 'Nic.', fits: true, en: 'Nothing.', does: '' },
  ] });
  assert.deepEqual([...made].map(d => d.word), ['zrobić', 'podrobić']);
  assert.ok(made[1].said.some(p => p.verb && p.t === 'Podrobię') && !made[1].fits);
});
