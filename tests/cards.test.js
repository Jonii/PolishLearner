// The cards themselves: which answers count, and that every word of the families gets asked for.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { PL } = require('../tools/load').content();

const find = text => PL.ITEMS.find(it => it.type === 'cloze' && it.pre + it.a + it.post === text);
const accepts = (text, answer) => { const it = find(text); assert.ok(it, text); return [it.a, ...it.alt].includes(answer); };

test('“you” may be one person or several, “we” may be women, where the card is not about that', () => {
  assert.ok(accepts('Usiądź obok mnie.', 'Usiądźcie'));
  assert.ok(accepts('Wsiedliśmy do złego pociągu.', 'Wsiadłyśmy'));
  assert.ok(accepts('Kiedy przyjdziesz?', 'przyjdziecie'));
});

test('“you” may also be a stranger', () => {
  assert.ok(accepts('Czego się boisz?', 'się pan boi'));
  assert.ok(accepts('Kiedy przyjdziesz?', 'pani przyjdzie'));
  assert.ok(accepts('Usiądź obok mnie.', 'Proszę usiąść'));
  assert.ok(accepts('O której dziś wstałeś?', 'pan wstał'));
  assert.ok(!accepts('O której dziś wstałeś?', 'pani wstała'));
  assert.ok(!accepts('Nie martw się, wszystko będzie dobrze.', 'proszę się martwić'));
  // The verb may go first, and after nie it has to; a couple is państwo, with the "they" form.
  assert.ok(accepts('Kiedy przyjdziesz?', 'przyjdą państwo'));
  assert.ok(accepts('Dlaczego nie odpisałeś?', 'odpisał pan'));
  assert.ok(!accepts('Dlaczego nie odpisałeś?', 'pan odpisał'));
  // sól is no "salt it!" here
  assert.ok(accepts('Podaj mi sól, proszę.', 'Proszę podać'));
});

test('the short forms of mój, twój, swój are accepted, but stay out of the choices and the tables', () => {
  assert.ok(accepts('Pies czeka na swojego pana.', 'swego'));
  assert.ok(accepts('Marek bardzo kocha swoją żonę.', 'swą'));
  assert.equal([...new Set(Object.values(PL.LEX['mój'].short))].join(' '), 'mego memu mym mej mą me mych mymi');
  assert.ok(!accepts('Weź swój parasol, nie mój.', 'swego'));
  const offered = PL.ITEMS.filter(it => /^(ADJ:agree|SEN:swoj|PRON:)/.test(it.rule)).flatMap(it => PL.optionsFor(it) || []);
  assert.ok(offered.length > 100);
  assert.equal(offered.filter(w => /^(m|tw|sw)(ego|emu|ym|ej|ą|e|ych|ymi)$/.test(w)).join(' '), '');
  assert.equal(PL.parts('swej', { lemma: 'swój', key: 'f.GEN' }).map(p => p.t).join('|'), 'sw|ej');
});

test('a verb with two forms in one place of its table: either is right', () => {
  assert.ok(accepts('Moje klucze znowu zniknęły!', 'znikły'));
  // Two forms of a noun may be two meanings: zamku is of the castle, zamka of the lock.
  assert.ok(!PL.ITEMS.some(it => it.type === 'cloze' && it.a === 'zamku' && it.alt.includes('zamka')));
});

test('a group that the sentence shows to be men stays men', () => {
  assert.ok(!accepts('Wszyscy przywitali się i usiedli.', 'przywitały się'));
  assert.ok(accepts('Dawno się nie widzieliśmy!', 'się nie widziałyśmy'));
});

// What was typed into a gap: right, or one of the ways of being nearly right that cost nothing the first time.
test('nearly right answers are told apart', () => {
  const is = (text, typed) => { const it = find(text); assert.ok(it, text); return PL.filled(it, typed).is; };
  const cases = [
    ['Jak się nazywasz?', 'się nazywasz', 'right'],
    ['Jak się nazywasz?', 'nazywasz się', 'order'],
    ['Jak się nazywasz?', 'sie nazywasz', 'letters'],
    ['Kawa się skończyła.', 'skończyła się', 'right'],
    ['Siostry dobrze się rozumieją.', 'rozumieją się', 'order'],
    ['Uczę się polskiego od roku.', 'Się uczę', 'order'],
    ['Nie martw się, wszystko będzie dobrze.', 'się martw', 'order'],
    ['Muszę się zważyć.', 'zważyć się', 'right'],
    ['Wojna zaczęła się we wrześniu.', 'się zaczęła', 'right'],
    ['Zamknięto drogę do Krakowa.', 'zamknęli', 'also'],
    ['Zamknięto drogę do Krakowa.', 'zamknął', 'wrong'],
  ];
  assert.equal(cases.map(([text, typed]) => `${typed}: ${is(text, typed)}`).join('\n'), cases.map(([, typed, want]) => `${typed}: ${want}`).join('\n'));
  // The word the card starts from, in any of its forms, is no mistake either.
  const family = PL.ITEMS.find(it => it.type === 'cloze' && it.nest != null && it.cue === 'jeść' && it.lemma !== 'jeść');
  assert.equal(PL.filled(family, 'jeść').is, 'start');
  assert.equal(PL.filled(family, 'jem').is, 'start');
});

test('an answer that is right for another reason is never offered as a wrong choice', () => {
  const bad = PL.ITEMS.filter(it => it.also).filter(it => { const o = PL.optionsFor(it) || []; return it.also.some(a => o.some(x => PL.norm(x) === PL.norm(a))); });
  assert.equal(bad.map(it => it.pre + it.a + it.post).join('\n'), '');
  assert.ok(PL.ITEMS.filter(it => it.also).every(it => it.wants || PL.RULES[it.rule].wants), 'a rule whose cards have `also` says what it `wants`');
});

test('a sentence that speaks to one person keeps its singular', () => {
  assert.ok(!accepts('Zawiąż buty, bo się przewrócisz.', 'Zawiążcie'));
  assert.ok(!accepts('Wyłącz telewizor i idź spać.', 'Wyłączcie'));
});

test('a card about the form itself stays strict', () => {
  const about = PL.ITEMS.filter(it => it.type === 'cloze' && /^(IMP|PAST|FUT|PRES|COND):/.test(it.rule) && !it.nest);
  assert.ok(about.length > 200);
  const loose = about.filter(it => {
    const keys = a => PL.keysOf((it.lemma || '').replace(/ się$/, ''), a);
    const person = k => k.replace(/\.(m|f|n|v|p)$/, '');
    const own = keys(it.a).map(person);
    return own.length && it.alt.some(a => { const k = keys(a).map(person); return k.length && !k.some(x => own.includes(x)) && k.some(x => own.some(o => o.replace(/[123](sg|pl)/, '') === x.replace(/[123](sg|pl)/, ''))); });
  });
  assert.equal(loose.map(it => it.pre + it.a + it.post).join('\n'), '');
});

test('there the other ways of saying “you” are right as well, and the card says which one it is after', () => {
  const is = (text, typed) => PL.filled(PL.ITEMS.find(it => it.type === 'cloze' && it.pre + it.a + it.post === text), typed);
  for (const [text, ...typed] of [
    ['Gdzie mieszkasz?', 'mieszkacie', 'pan mieszka', 'mieszka pani', 'państwo mieszkają'],
    ['Czy mogłabyś zamknąć okno?', 'mogłaby pani'],
    ['Czytaj głośno!', 'Czytajcie', 'Proszę czytać'],
  ]) typed.forEach(t => { const { is: how, hint } = is(text, t); assert.equal(`${t}: ${how}`, `${t}: also`); assert.match(hint, /\*ty\*/); });
  assert.equal(is('Gdzie mieszkasz?', 'mieszkamy').is, 'wrong');
  assert.equal(is('Czy mogłabyś zamknąć okno?', 'mógłby pan').is, 'wrong', 'it is said to a woman');
});

test('a polite answer keeps its nie', () => {
  const card = PL.ITEMS.find(it => it.type === 'cloze' && it.a === 'się nie obraziłaś');
  assert.ok(card.alt.includes('pani się nie obraziła'));
  assert.ok(card.alt.every(a => /nie /.test(a)), card.alt.join(', '));
});

// Except the family's main word: the hint would be the answer.
test('every word of a family that has an example sentence is asked for in writing', () => {
  const asked = new Set(PL.ITEMS.filter(it => it.type === 'cloze' && it.nest != null).map(it => `${it.nest} ${it.member}`));
  const due = PL.NESTS.flatMap(n => n.members.filter(m => (m.rules || []).length && m.ex && m.ex.length && !m.nobuild && m.w !== n.cue).map(m => [n, m]));
  assert.ok(due.length > 500, `only ${due.length} words looked at`);
  assert.equal(due.filter(([n, m]) => !asked.has(`${n.id} ${m.i}`)).map(([n, m]) => `${n.id}: ${m.w}`).join('\n'), '');
});

// “dywan · sztuka” is the name of a collection, not a clue. “-cja · -sja · -zja” is one.
test('the clue under a gap says something', () => {
  const empty = PL.ITEMS.filter(it => it.type === 'cloze' && !it.like && /^[^-].* · /.test(it.cue));
  assert.equal(empty.map(it => `${it.pre}{${it.a}}${it.post} (${it.cue})`).join('\n'), '');
});

test('a card about a preposition can bring its own wrong choices, with a word on why not', () => {
  const it = find('Odejdź od drzwi, chcę wyjść!');
  assert.deepEqual([...PL.optionsFor(it)].sort(), ['do', 'od', 'przez', 'z']);
  assert.match(it.whyNot.z, /only standing beside the door/);
  assert.equal(it.q, 'Which little word goes with *odejść* here?');
});

test('what the rules on prefix and preposition say does not answer their own cards', () => {
  const told = [];
  PL.RULE_LIST.filter(r => /^ROAD:/.test(r.id)).forEach(r => PL.BY_RULE[r.id].filter(it => it.type === 'cloze').forEach(it => {
    const verb = it.gov || it.lemma;
    [r.t, r.x].forEach(s => { if (s.includes(`${verb} ${it.gov ? it.a : ''}`.trim())) told.push(`${r.id}: ${verb}`); });
  }));
  assert.deepEqual([...new Set(told)], ['ROAD:go: obejść']);      // the one prefix that needs no preposition
});

// najeść się, zaczytać się: the prefix is the question, so nothing above the card may name a verb that is asked for.
test('prefix and się: the same verb with other prefixes, and what each of them would say', () => {
  const rules = PL.RULE_LIST.filter(r => /^TWIST:/.test(r.id)), typed = r => PL.BY_RULE[r.id].filter(it => it.type === 'cloze'), told = [];
  assert.equal(rules.length, 5);
  const verbs = new Set(rules.flatMap(r => typed(r).map(it => (it.nest == null ? it.lemma : PL.NEST[it.nest].members[it.member].w).replace(/ się$/, ''))));
  rules.forEach(r => {
    const said = [r.t, r.x, ...PL.PATTERNS[r.pattern].rows.map(([pl]) => pl)].join(' ').match(/\*[^*]+\*/g);
    said.flatMap(s => s.match(/\p{L}+/gu)).filter(w => verbs.has(w)).forEach(w => told.push(`${r.id}: ${w}`));
    typed(r).filter(it => it.nest == null).forEach(it => {      // the others come from the families
      const o = [...PL.optionsFor(it)], bare = it.cue.replace(/ się$/, '');
      assert.ok(o.length >= 3, it.a);
      assert.deepEqual(o.filter(x => x !== it.a && !it.whyNot[x]), [], it.a);
      assert.ok(!/(^| )się( |$)/.test(it.a) && /(^| )się(?= |[.,!?]|$)/.test(it.pre + it.a + it.post), `${it.a}: się is given`);
      assert.ok(it.lemma.replace(/ się$/, '') !== bare, it.a);
    });
  });
  assert.deepEqual(told, []);
});

test('which verb goes with this noun: four to pick from, and a word on every wrong one', () => {
  const cards = ['PAIR:hand', 'PAIR:hold'].flatMap(id => PL.BY_RULE[id]).filter(it => it.type === 'cloze');
  assert.ok(cards.length >= 40);
  cards.forEach(it => {
    const o = [...PL.optionsFor(it)];
    assert.equal(it.fmt, 'choice', it.a);
    assert.equal(o.length, 4, it.a);
    assert.deepEqual(o.filter(x => x !== it.a && !it.whyNot[x]), [], it.a);
    assert.match(it.note, /\S/, it.a);
  });
});

test('the list beside those cards shows the verbs with other nouns', () => {
  const lemmas = w => PL.analyze(w).tokens[0].readings.map(r => PL.unnumbered(r.word || ''));
  ['PAIR:hand', 'PAIR:hold'].forEach(id => {
    const rows = PL.PATTERNS[PL.RULES[id].pattern].rows.map(([pl]) => pl.replace(/\*/g, '').split(' ').filter(w => w !== 'się').flatMap(lemmas));
    PL.BY_RULE[id].filter(it => it.type === 'cloze').forEach(it => {
      const noun = /\*(\p{L}+)\*/u.exec(it.q)[1], verb = it.lemma.replace(/ się$/, ''), pair = (PL.LEX[verb] || {}).pair;
      assert.ok(!rows.some(r => r.includes(noun) && (r.includes(verb) || r.includes(pair))), `${id}: ${verb} ${noun}`);
    });
  });
});
