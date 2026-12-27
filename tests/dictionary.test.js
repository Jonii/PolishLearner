// The dictionary behind "Take apart", and the reader that picks a meaning for every word of a text.
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { PL } = require('../tools/load').content();

const ROWS = fs.readFileSync(path.join(__dirname, '../tools/dictionary/words.tsv'), 'utf8').split('\n').filter(Boolean).map(l => l.split('\t'));
const WORDS = ROWS.map(r => r[0]);
const read = text => PL.analyze(text).tokens.filter(x => x.readings);
const cutOf = w => { const m = PL.wordRow(w); return m && PL.wordParts(m).map(p => p.t).join('|'); };
const sensesOf = w => PL.wordRow(w).gl.filter(Boolean).join(' + ');
const bare = w => (w || '').replace(/ się$/, '');

test('dictionary words in pieces spell the word, and every prefix and root says what it means', () => {
  let n = 0;
  WORDS.forEach(w => {
    const m = PL.wordRow(w);
    if (!m) return;
    n++;
    assert.equal(PL.wordParts(m).map(p => p.t).join(''), w);
    m.seg.split('|').forEach((p, i) => { if (!/^-/.test(p)) assert.ok(m.gl[i], `${w}: ${p} has no meaning`); });
    m.rules.forEach(id => assert.ok(PL.RULES[id], `${w}: no rule ${id}`));
  });
  assert.ok(n > 3500, `only ${n} words come in pieces`);
});

test('two adjectives in one: each says what it means beside another', () => {
  const m = w => PL.analyze(w).tokens[0].readings[0].m;
  assert.equal(m('polsko-angielski'), 'Polish-English');
  assert.equal(m('społeczno-kulturalne'), 'social and cultural');
  assert.match(m('jasno-zielony'), /^light green \(properly one word: jasnozielony\)$/);
  assert.equal(m('jasnozielony'), 'light green');
});

test('dictionary words are cut where they were put together', () => {
  assert.equal(cutOf('unieważnić'), 'u|nie|waż|n|i|ć');
  assert.equal(sensesOf('unieważnić'), 'make + not + weigh + of … + make');
  assert.equal(cutOf('rekonstrukcja'), 'rekonstruk|cj|a');
  assert.equal(cutOf('szczególnie'), 'szczegól|n|ie');
  // not a small sailor, not a place
  assert.ok(!PL.wordRow('marynarka').rules.includes('DIM:fn'));
  assert.ok(!PL.wordRow('kłótnia').rules.includes('SFX:place'));
});

// The rule of a word speaks for its last piece, but the rule of schudnąć is about its s-.
test('behind a prefix a word ends as it did before', () => {
  const says = w => PL.wordParts(PL.wordRow(w)).filter(p => p.g).map(p => `${p.t} ${p.g}`).join(', ');
  assert.equal(says('schudnąć'), 's done, chud thin, ną become, ć to');
  assert.equal(says('wysuszyć'), 'wy done, susz dry, y make, ć to');
  assert.equal(says('nieżonaty'), 'nie not, żon wife, at having …');
  assert.equal(says('niezadowolony'), 'nie not, zadowol satisfy, on …-ed');
  assert.equal(says('zblednąć'), 'z done, bled pale, ną become, ć to');
});

test('every word of the dictionary that changes has a table', () => {
  const least = { noun: 6, verb: 4, adj: 12, num: 3 }, before = PL.WARNINGS.length;
  const without = ROWS.filter(([w, kind]) => {
    const need = least[kind.split(' ')[0]], L = need && PL.openWord(w);
    return need && Object.keys((L && L.forms) || {}).length < need;
  });
  assert.equal(without.map(r => r[0]).join(', '), '');
  assert.equal(PL.WARNINGS.slice(before).join(', '), '');
});

test('the persons of a verb belong to one present tense, and where one can be told to, all of you can', () => {
  let n = 0;
  const family = PL.NESTS.flatMap(nest => nest.members.filter(m => m.pos === 'v').map(m => m.w));
  [...PL.rows().filter(r => r.p.kind === 'v').map(r => r.w), ...family].forEach(w => {
    const L = PL.openWord(w) && PL.lexOf(w), first = k => L.forms[k] && [].concat(L.forms[k])[0];
    if (!L) return;
    if (first('pres.2sg')) {        // chichoczę, chichoczesz, chichocze: not chichocesz with chichoczę
      n++;
      const stems = [first('pres.2sg').slice(0, -2), first('pres.3sg'), first('pres.1pl').slice(0, -2), first('pres.2pl').slice(0, -3)];
      assert.equal(new Set(stems).size, 1, `${w}: ${stems.join(', ')}`);
    }
    if (first('imp.2sg')) assert.ok(first('imp.1pl') && first('imp.2pl'), `${w} lacks an order for several`);
  });
  assert.ok(n > 4000, `only ${n} verbs looked at`);
  const form = (w, k) => (PL.openWord(w), [].concat(PL.lexOf(w).forms[k])[0]);
  assert.equal(form('mamrotać', 'pres.2sg'), 'mamroczesz');
  assert.equal(form('uciec', 'imp.2pl'), 'ucieknijcie');
  assert.equal(form('odstać', 'pres.1sg'), 'odstoję');
});

test('the plural of men is the one people use', () => {
  const plural = w => (PL.openWord(w), [].concat(PL.LEX[w].forms['pl.NOM'])[0]);
  assert.equal(plural('bandzior'), 'bandziory');
  assert.equal(plural('leśniczy'), 'leśniczowie');
  assert.equal(plural('chłopczyk'), 'chłopczyki');
  assert.equal(plural('robotnik'), 'robotnicy');
});

test('every word in the site’s own sentences can be read', () => {
  const unread = new Set();
  PL.ITEMS.filter(it => it.type === 'cloze').forEach(it => read(it.pre + it.a + it.post).forEach(x => { if (!x.readings[0].sure) unread.add(x.t); }));
  assert.deepEqual([...unread], []);
});

test('the reader takes the blanks of our cards the way the cards mean them', () => {
  let n = 0, word = 0, cells = 0, cell = 0;
  PL.ITEMS.filter(it => it.type === 'cloze' && it.lemma && it.hand && !/ /.test(bare(it.a))).forEach(it => {
    let at = 0, here = null;
    for (const t of PL.analyze(it.pre + it.a + it.post).tokens) { if (at >= it.pre.length && t.readings) { here = t; break; } at += t.t.length + (t.dot || '').length; }
    if (!here) return;
    const lemma = PL.ownerOf(it.cue, it.a) || it.lemma;      // załatwiać / załatwić, duży → większy
    const r = here.readings[0], right = bare(r.word) === bare(lemma), L = PL.LEX[bare(lemma)], want = PL.cellOf(it);
    n++;
    if (right) word++;
    if (!want || !L || L.pos === 'verb') return;
    const of = k => { const p = (k || '').split('.'); return `${L.pos === 'noun' ? p[0] : ''} ${p.pop()}`; };
    cells++;
    if (right && of(r.key) === of(want)) cell++;
  });
  assert.ok(word / n > 0.99, `right word in ${word} of ${n}`);
  assert.ok(cell / cells > 0.992, `right case and number in ${cell} of ${cells}`);
});

test('every rule the reader names exists', () => {
  PL.ITEMS.filter(it => it.type === 'cloze').forEach(it => read(it.pre + it.a + it.post).forEach(x => {
    Object.values(PL.whyOf(x)).filter(Boolean).forEach(id => assert.ok(PL.RULES[id], `${x.t}: ${id}`));
  }));
});

// [sentence, the word asked about, its dictionary word, its form]
const READINGS = [
  ['Szukam dobrego lekarza w centrum miasta.', 'centrum', 'centrum', 'sg.LOC'],
  ['Wracam do centrum.', 'centrum', 'centrum', 'sg.GEN'],
  ['Czekaj na mnie!', 'mnie', 'ja', 'ACC'],
  ['Odznacz to na liście.', 'liście', 'lista', 'sg.LOC'],
  ['Napisałem o tym w liście.', 'liście', 'list', 'sg.LOC'],
  ['Zrób sobie przerwę.', 'przerwę', 'przerwa', 'sg.ACC'],
  ['Mamy mały domek.', 'Mamy', 'mieć', 'pres.1pl'],
  ['Mamy nie ma w domu.', 'Mamy', 'mama', 'sg.GEN'],
  ['Nie ma się czego bać.', 'bać', 'bać się', 'inf'],
  ['Osiedli na wsi pod Poznaniem.', 'Poznaniem', 'Poznań', 'sg.INS'],
  // who does it, and to whom: verbs that take no object, and spans of time
  ['Wreszcie ustał wiatr.', 'wiatr', 'wiatr', 'sg.NOM'],
  ['Minęły dwa lata.', 'lata', 'rok', 'pl.NOM'],
  ['Dziecko śpi cały dzień.', 'dzień', 'dzień', 'sg.ACC'],
  ['Jak dojść do dworca?', 'dojść', 'dojść', 'inf'],
  ['To jest dobra praca.', 'dobra', 'dobry', 'f.NOM'],
];
test('words that could be several things are settled by their neighbours', () => {
  READINGS.forEach(([text, word, lemma, key]) => {
    const r = read(text).find(x => x.t === word).readings[0];
    assert.equal(`${r.word} ${r.key}`, `${lemma} ${key}`, text);
  });
});

// SGJP also knows a parasol that is an animal, because people talk that way: biorę parasola.
test('jej is “to her” after giving, and “her” before what is hers', () => {
  const jej = text => { const r = read(text).find(x => PL.norm(x.t) === 'jej').readings[0]; return r.kind === 'little' ? 'hers' : (r.slot || r.key).split('.').pop(); };
  ['Daj jej książkę.', 'Powiedz jej prawdę.', 'Kupiłem jej wczoraj prezent.', 'Chcę jej kupić prezent.', 'Nie daj jej pieniędzy!'].forEach(s => assert.equal(jej(s), 'DAT', s));
  ['Daj mi jej numer.', 'Znam jej brata.', 'Masz jej adres?', 'Jej brat kupił samochód.', 'Powiedz jej siostrze prawdę.', 'Nie da się przeczytać jej pisma.'].forEach(s => assert.equal(jej(s), 'hers', s));
});

test('a pronoun stands for the last noun it can stand for', () => {
  const who = (text, w) => read(text).find(x => PL.norm(x.t) === w).readings[0].word;
  assert.equal(who('Zapomniałem o mleku, skoczysz po nie?', 'nie'), 'ono');
  assert.equal(who('Kupiłam buty, ale nie umiem w nich chodzić.', 'nich'), 'one');
  assert.equal(who('Sąsiedzi wyjechali, a ja mam ich klucze i czekam na nich.', 'nich'), 'oni');
  assert.equal(who('Znam to miasto lepiej od niego.', 'niego'), 'on');
  assert.equal(who('Nie mam pojęcia, co się z nim stało.', 'nim'), 'on');
});

test('every się goes with a verb of its own clause, or with the noun of action before it', () => {
  const with_ = text => read(text).filter(x => PL.norm(x.t) === 'się').map(x => PL.norm(x.readings[0].beside || '')).join(' ');
  assert.equal(with_('Cieszę się, że się zgadzamy.'), 'cieszę zgadzamy');
  assert.equal(with_('Uczę się polskiego, bo mam dużo czasu.'), 'uczę');
  assert.equal(with_('Nie mam ochoty na uczenie się.'), 'uczenie');
  assert.equal(with_('Nie było się czym chwalić.'), 'chwalić');
  assert.equal(with_('Zaczyna mi się podobać.'), 'podobać');
});

test('o is “about”, or just “oh”', () => {
  const first = text => { const [a, b] = read(text); return `${a.readings[0].kind} ${b.readings[0].word}`; };
  assert.equal(first('O Boże!'), 'little bóg');
  assert.equal(first('O nie! Znowu pada.'), 'little nie');
  assert.equal(first('O mamie wiem wszystko.'), 'prep mama');
  assert.equal(read('Boże, jaki wstyd!')[0].readings[0].word, 'bóg');
  assert.equal(read('Boże Narodzenie spędzam w domu.')[0].readings[0].word, 'boży');
});

test('a verb means one thing with its się and another without it', () => {
  const cases = [
    ['Chciałbym przedstawić mój plan.', 'przedstawić', 'to introduce'], ['Chciałbym się przedstawić.', 'przedstawić', 'to introduce oneself'],
    ['Rozebrał zegarek.', 'rozebrać', 'to take apart'], ['Rozebrał się.', 'rozebrać', 'to undress'],
    ['Udał, że mnie nie widzi.', 'udać', 'to pretend'], ['To mu się udało.', 'udać', 'to succeed'],
    ['Okazał nam serce.', 'okazać', 'to show (feelings'], ['Okazało się, że to prawda.', 'okazać', 'to turn out'],
    ['Umówiłem wizytę u lekarza.', 'umówić', 'to arrange (a meeting'], ['Umówiłem się z Anią.', 'umówić', 'to arrange to meet'],
    ['Uczy dzieci polskiego.', 'uczyć', 'to teach'], ['Uczy się polskiego.', 'uczyć', 'to learn'],
  ];
  assert.equal(cases.map(([text, w, m]) => { const r = read(text).map(x => x.readings[0]).find(y => bare(y.word) === w); return `${text} ${r && r.m.startsWith(m) ? m : r && r.m}`; }).join('\n'), cases.map(([text, , m]) => `${text} ${m}`).join('\n'));
  // Nowhere may the note for the two together be taken for a meaning.
  assert.equal(Object.values(PL.LEX).filter(L => /without się|\(się\).*\(się\)/.test(L.m || '')).map(L => L.lemma).join(), '');
});

test('things in the families are things, not animals', () => {
  for (const w of ['parasol', 'pomidor', 'lek', 'but', 'czerwiec', 'słonecznik']) {
    PL.openWord(w);
    assert.equal(PL.LEX[w].forms['sg.ACC'][0], w);
  }
  PL.openWord('indyk');
  assert.equal(PL.LEX.indyk.forms['sg.ACC'][0], 'indyka');
});

test('two adjectives joined by a hyphen are one word, and the second is declined', () => {
  const read = w => { const x = PL.analyze(w).tokens[0], [r] = x.readings; return `${r.word} ${r.key}: ${r.m}`; };
  assert.equal(read('polsko-angielskiego'), 'polsko-angielski m.ACC: Polish-English');
  assert.equal(read('Północno-wschodnia'), 'północno-wschodni f.NOM: north-eastern');
  assert.equal(read('czarno-białych'), 'czarno-biały v.ACC: black and white');
  assert.equal(PL.readingParts(PL.analyze('biało-czerwoną').tokens[0]).map(p => p.t).join('|'), 'biał|o-|czerwon|ą');
});

test('how common a word is does not count what its forms mean elsewhere', () => {
  const at = Object.fromEntries(PL.rows().map(r => [r.w, r.rank]));
  for (const [common, rare] of [['maj', 'żyto'], ['złość', 'złościć'], ['pora', 'por'], ['danie', 'statystyk'], ['zachwycony', 'zachwycić'], ['pewny', 'wieko']]) assert.ok(at[common] < at[rare], `${common} ${at[common]}, ${rare} ${at[rare]}`);
});

test('looking up finds words by any form, without Polish letters, and by meaning', () => {
  const found = q => PL.find(q).map(e => e.w);
  assert.ok(found('rozwiązania').includes('rozwiązanie'));
  assert.ok(found('zolty').includes('żółty'));
  assert.ok(found('strawberry').includes('truskawka'));
});

test('a prefix is seen on any verb the site or the dictionary knows, met before or not', () => {
  const { PL: fresh } = require('../tools/load').content();
  const first = text => fresh.analyze(text).tokens.find(x => x.readings).readings[0];
  const r = first('Podkopali fundamenty.');
  assert.equal(r.kind, 'prefixed');
  assert.match(first('Dogotowała.').key || '', /^past\.3sg\.f$/);
});

test('two words with one spelling each have their own entry', () => {
  const read = (s, w) => { const x = PL.analyze(s).tokens.find(y => PL.norm(y.t) === w); return `${x.readings[0].word} ${x.readings[0].key}`; };
  assert.equal(read('W kuchni stoi kaflowy piec.', 'piec'), 'piec² sg.NOM');
  assert.equal(read('Nauczę cię piec chleb.', 'piec'), 'piec inf');
  assert.equal(read('Jak śmiesz!', 'śmiesz'), 'śmieć² pres.2sg');
  assert.equal(read('Wynieś śmieci.', 'śmieci'), 'śmieć pl.ACC');
  assert.equal(read('Długo się z tego śmiał.', 'śmiał'), 'śmiać past.3sg.m');
  assert.equal(read('Będziesz się z tego śmiał.', 'śmiał'), 'śmiać past.3sg.m');
  assert.equal(read('Zepsuła się i już nie działa.', 'działa'), 'działać pres.3sg');
  assert.equal(read('Nikt nie śmiał się odezwać.', 'śmiał'), 'śmieć² past.3sg.m');
  // the number stays inside: no form, no clue and no answer has it
  assert.equal(PL.norm('Piec²'), 'piec');
  PL.ITEMS.forEach(it => assert.ok(!/²/.test([it.a, it.cue, it.word, it.pre, it.post, ...(it.alt || [])].join(' ')), it.id));
  Object.values(PL.LEX).forEach(L => assert.ok(!Object.values(L.forms || {}).flat().some(f => /²/.test(f)), L.lemma));
});

test('more and most of an adverb come in the pieces of the adverb', () => {
  assert.equal(cutOf('najspokojniej'), 'naj|spokoj|n|iej');
  assert.equal(cutOf('ciężej'), 'cięż|ej');
  assert.equal(cutOf('gęściej'), 'gęśc|iej');
  assert.equal(sensesOf('ciężej'), 'heavy + more, -er');
});

test('the hyphen of e-mail belongs to the word', () => {
  assert.deepEqual(['e-maila', 'hot-doga', 'T-shirty'].map(w => PL.analyze(w).tokens[0].readings[0].word), ['e-mail', 'hot-dog', 'T-shirt']);
});

test('a verb nobody listed is declined like the others: its participle is an adjective, its noun of action a noun', () => {
  const read = (s, w) => { const x = PL.analyze(s).tokens.find(y => PL.norm(y.t) === w); return [x.readings[0].kind, x.readings[0].pos, x.readings[0].slot].join(' '); };
  assert.equal(PL.openWord('rozgotować'), null);
  assert.equal(read('Po rozgotowaniu ryż nie smakuje.', 'rozgotowaniu'), 'prefixed noun sg.LOC');
  assert.equal(read('Nie jem rozgotowanego makaronu.', 'rozgotowanego'), 'prefixed adj m.GEN');
  assert.equal(read('Marchewka się rozgotowała.', 'rozgotowała'), 'prefixed v past.3sg.f');
});

test('forms that stand in no table follow from the verb’s own stems', () => {
  // Where a table has such a form, the rule has to arrive at the same one. The rest are the irregular: niesiony, otwarty.
  const verbs = Object.values(PL.LEX).filter(L => L.pos === 'verb' && !L.now && !/ się$/.test(L.lemma));
  Object.entries({ ap: 0.99, pa: 0.98, imps: 0.98, vn: 0.93, pp: 0.92 }).forEach(([key, least]) => {
    const have = verbs.filter(L => L.forms[key]);
    const same = have.filter(L => PL.follows({ ...L, forms: { ...L.forms, [key]: undefined } }, key).some(f => L.forms[key].includes(f)));
    assert.ok(same.length / have.length > least, `${key}: ${same.length} of ${have.length}`);
  });
  const read = w => { const [r] = PL.analyze(w).tokens[0].readings; return `${r.word} ${r.key}${r.sure ? '' : '?'}`; };
  Object.entries({
    uwielbiając: 'uwielbiać ap', nadchodząc: 'nadchodzić ap', klikający: 'klikać pa', smażąca: 'smażyć pa.f.NOM',
    siedziano: 'siedzieć imps', chodzono: 'chodzić imps', krzyknięto: 'krzyknąć imps', łysienie: 'łysieć vn', objeżdżaniem: 'objeżdżać vn.sg.INS',
    zrobiwszy: 'zrobić ant', wyszedłszy: 'wyjść ant', wziąwszy: 'wziąć ant',
    byłom: 'być past.1sg.n', zrobiłobyś: 'zrobić cond.2sg.n',
  }).forEach(([w, want]) => assert.equal(read(w), want));
  ['uwielbiając', 'siedziano', 'objeżdżaniem', 'wyszedłszy'].forEach(w => {
    const [r] = PL.analyze(w).tokens[0].readings;
    assert.equal(PL.parts(w, { lemma: r.word, key: r.key }).map(p => p.t).join(''), w);
  });
  assert.deepEqual([...PL.formsAt(PL.LEX['malować'], 'vn.sg.INS')], ['malowaniem']);
  assert.deepEqual([...PL.formsAt(PL.LEX['zaprosić'], 'pp.v.NOM')], ['zaproszeni']);
  // Verbs built on another have their own imperative: poznaj, uznajcie
  ['poznać poznaj', 'przyznać przyznaj', 'uznać uznaj', 'polubić polub'].forEach(s => { const [v, f] = s.split(' '); assert.ok(PL.LEX[v].forms['imp.2sg'].includes(f)); });
});

test('every word has its place in one order, the commonest first, whichever file it stands in', () => {
  const place = w => PL.placeOf(PL.LEX[w] || PL.openWord(w));
  // a word of a family, a word of the dictionary and one written by hand
  assert.ok(place('być') < 1000 && place('dom') < 1000 && place('mówić') < 1000);
  [['obraz', 'obraza'], ['kończyć', 'konać'], ['podstawa', 'podstawić'], ['pokój', 'pokojówka'], ['przekonać', 'wyimaginowany']].forEach(([a, b]) => assert.ok(place(a) < place(b), `${a} is commoner than ${b}`));
  const rows = PL.rows();
  rows.forEach((r, i) => { if (i) assert.ok(r.rank > rows[i - 1].rank, `${r.w} stands behind ${rows[i - 1].w}`); });
  // the family words have places of their own between them
  assert.ok(rows[rows.length - 1].rank > rows.length, 'rows and families are counted together');
});
