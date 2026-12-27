// options.js: the choices of every card. They make it easier, so they must neither lie nor give the answer away.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { PL } = require('../tools/load').content();

const text = it => (it.pre === undefined ? it.s || it.q || it.id : `${it.pre}{${it.a}}${it.post}`).replace(/\n/g, ' ');
const drawn = PL.ITEMS.map(it => ({ it, opts: it.type === 'stamp' ? null : PL.optionsFor(it) }));      // of stamps the page draws its own four
const all = drawn.filter(d => d.opts);

test('every card but the stamps has choices, and the answer is one of them, once', () => {
  assert.deepEqual([...drawn.filter(d => !d.opts && d.it.type !== 'stamp').map(d => text(d.it))], []);
  all.forEach(({ it, opts }) => {
    assert.equal(new Set(opts.map(PL.norm)).size, opts.length, `twice the same: ${text(it)} ${opts.join(' / ')}`);
    assert.equal(opts.filter(o => PL.norm(o) === PL.norm(it.a)).length, 1, `${text(it)} ${opts.join(' / ')}`);
    assert.ok(opts.length >= 2 && opts.length <= 4, text(it));
  });
  // Two is right where the language has no more: dwóch, dwa, dwoma
  const few = all.filter(d => d.opts.length === 2).map(d => d.it.rule);
  assert.deepEqual([...new Set(few)].filter(r => !/^(NUM:|SIE:|SEN:|QW:|PRON:|ADV:)/.test(r)), []);
});

test('no wrong choice would have been accepted', () => {
  all.forEach(({ it, opts }) => {
    const fine = [...(it.alt || []), ...(it.also || [])].map(PL.norm);
    assert.deepEqual([...opts.filter(o => PL.norm(o) !== PL.norm(it.a) && fine.includes(PL.norm(o)))], [], text(it));
  });
});

// Zgadnij and odgadnij are both "guess": neither can be the wrong one beside the other. Poparcie and wsparcie are both
// "support" first of all. Mierzyć and zmierzyć may meet: one is made from the other, and the card asks which.
test('two words of a family that mean the same never stand against each other', () => {
  let looked = 0;
  const first = x => PL.norm(PL.brief(x.m));
  // where the Finnish word stands under the gap they may: it says which of the two is meant
  all.filter(d => d.it.nest != null && d.it.type === 'cloze' && !PL.NEST[d.it.nest].only).forEach(({ it, opts }) => {
    const { members } = PL.NEST[it.nest], me = members[it.member];
    members.filter(x => x !== me && (x.m === me.m || (first(x) === first(me) && x.w !== me.from && me.w !== x.from))).forEach(x => {
      const L = PL.openWord(x.w), forms = ((L && L.forms) || {})[PL.cellOf(it)] || [];
      looked++;
      assert.deepEqual([...opts.filter(o => forms.some(f => PL.norm(f) === PL.norm(o)))], [], text(it));
    });
  });
  assert.ok(looked > 60, `${looked} pairs`);
});

// Zapiera dech, on the card of zaprzeć: the choices are its partner's neighbours, in the same form.
test('a sentence with the imperfective partner has imperfective choices', () => {
  const card = a => all.find(d => d.it.type === 'cloze' && d.it.a === a);
  const { it, opts } = card('zapiera');
  assert.equal(PL.NEST[it.nest].members[it.member].w, 'zaprzeć');
  assert.equal(PL.partnerIn(it), 'zapierać');
  assert.equal(PL.cellOf(it), 'pres.3sg');
  opts.forEach(o => assert.match(o, /(iera|prze)$/, opts.join(' / ')));
  const own = card('oprzeć').it;
  assert.equal(PL.partnerIn(own), null);
});

// "to divide; (się) to share" and "to divide; to share": nobody can say which of them podzielić is.
test('a meaning is not set against itself with other brackets', () => {
  const bare = m => m.replace(/\(się\) /g, '');
  all.filter(d => d.it.type === 'decode').forEach(({ it, opts }) => {
    assert.deepEqual([...opts.filter(o => o !== it.a && bare(o) === bare(it.a))], [], text(it));
  });
});

test('a second prefix that is right is told from a wrong one', () => {
  const card = w => PL.ITEMS.find(it => it.type === 'stamp' && it.a + it.word === w), other = (w, key) => { const x = PL.otherPrefix(card(w), key); return x && (x.own ? 'own' : `${x.w} ${x.same ? 'same' : 'near'}`); };
  assert.equal(other('zasnąć', 'u'), 'usnąć same');
  assert.equal(other('usnąć', 'za'), 'zasnąć same');
  assert.equal(other('podnieść', 'u'), 'unieść near');
  assert.equal(other('wstać', 'w'), 'own');
  assert.equal(other('wyjść', 'przy'), null);
});

test('of two verbs to choose from, both are there, in the same form', () => {
  const cards = all.filter(d => d.it.type === 'cloze' && /^\p{L}+ \/ \p{L}+$/u.test(d.it.cue) && /^(ASP:choice|MOT:|SIGN:order)/.test(d.it.rule));
  assert.ok(cards.length > 75, `${cards.length} cards`);
  cards.forEach(({ it, opts }) => {
    const two = it.cue.split(' / '), key = PL.cellOf(it), other = PL.lexOf(two.find(w => PL.lexOf(w) !== PL.lexOf(it.lemma)));
    assert.ok(two.every(w => PL.lexOf(w)) && key, text(it));
    assert.ok(opts.some(o => PL.norm(o) === PL.norm(other.forms[key][0])), `${text(it)}: ${opts.join(' / ')}`);
  });
});

test('the choices look like the answer', () => {
  const big = s => /^\p{Lu}/u.test(s);
  all.filter(d => d.it.type === 'cloze' && big(d.it.a) && !d.it.pre.trim()).forEach(({ it, opts }) => assert.ok(opts.every(big), `${text(it)} ${opts.join(' / ')}`));
  // się is in all of them or in none, where the card is not about się itself
  all.filter(d => d.it.type === 'cloze' && /(^| )się( |$)/.test(d.it.a) && !/^SIE:/.test(d.it.rule)).forEach(({ it, opts }) => assert.ok(opts.filter(o => /(^| )się( |$)/.test(o)).length !== 1, `${text(it)} ${opts.join(' / ')}`));
});

test('every wrong choice is a word, unless the card is about its spelling', () => {
  const unknown = new Set();
  all.filter(d => d.it.type === 'cloze').forEach(({ it, opts }) => opts.forEach(o => o.split(/[^\p{L}]+/u).filter(Boolean).forEach(w => {
    const [x] = PL.analyze(w).tokens.filter(y => y.readings);
    if (x && !x.readings[0].sure) unknown.add(`${w} (${it.rule})`);
  })));
  assert.deepEqual([...unknown], []);
});

// "to write" and "to write (and finish)" may stand together where one word is made from the other: that is the question then.
test('two meanings that say the same are not both on offer', () => {
  const senses = m => m.replace(/\([^)]*\)/g, ' ').split(/[;,]/).map(s => s.trim().replace(/^to /, '')).filter(Boolean);
  all.filter(d => d.it.type === 'decode').forEach(({ it, opts }) => {
    const { members } = PL.NEST[it.nest], me = members[it.member], own = senses(it.a);
    opts.filter(o => o !== it.a && senses(o).some(s => own.includes(s))).forEach(o => {
      const x = members.find(y => y.m === o);
      const deed = m => /^to /.test(m);      // “bow” and “to bow” can be told apart
      assert.ok(o === it.trap || deed(o) !== deed(it.a) || (x && (x.from === me.w || me.from === x.w)), `${me.w}: ${it.a} / ${o}`);
    });
  });
});

// przekonujący once counted as a noun, because its rule is one of the participles, and stood beside zagrożenie.
test('an adjective is no wrong choice for a noun', () => {
  const wrong = PL.NESTS.flatMap(nest => nest.members.filter(m => m.pos === 'n' && (PL.lexOf(m.w) || { forms: {} }).forms['m.NOM']).map(m => `${nest.id} ${m.w}`));
  assert.deepEqual([...wrong], []);
});

// jrzeć, słonić, glądać exist only behind a prefix. As a wrong choice they would be words that nobody has ever met.
test('no verb that lives only behind prefixes is offered as a word', () => {
  const bound = new Set(), known = new Set();
  Object.values(PL.LEX).forEach(L => Object.values(L.forms || {}).flat().forEach(f => (L.bound ? bound : known).add(PL.norm(f))));
  known.forEach(f => bound.delete(f));
  assert.ok(bound.size > 500, `${bound.size} forms`);
  all.filter(d => d.it.nest != null && d.it.type === 'cloze').forEach(({ it, opts }) => {
    assert.deepEqual([...opts.filter(o => PL.norm(o) !== PL.norm(it.a) && bound.has(PL.norm(o)))], [], text(it));
  });
});

test('a word to build stands among words of its own family, so that the root does not give it away', () => {
  const off = [], mixed = ['names', 'npfx', 'named-after'];      // collections, with names of people and places among the words
  for (const { it, opts } of all.filter(d => d.it.type === 'build' && !d.it.ipf && !PL.NEST[d.it.nest].build && !mixed.includes(d.it.nest))) {
    const nest = PL.NEST[it.nest], me = nest.members[it.member], own = new Set(nest.members.map(m => m.w.toLowerCase()));
    const from = opts.filter(o => own.has(o.toLowerCase())).length;
    if (nest.members.length > 12 && from < 3) off.push(`${it.a}: ${opts.join(', ')} (${nest.id}, ${me.pos})`);
  }
  assert.deepEqual(off, []);
});

test('what a word comes from, or is a form of, is asked among words that look like it, and none of them is right too', () => {
  for (const { it, opts } of all.filter(d => d.it.type === 'lemma')) {
    const wrong = opts.filter(o => ![it.a].concat(it.alt || []).includes(o));
    assert.equal(wrong.length, 3, it.word);
    if (it.root) {
      // the way down from the word to its last base: podróżny, podróż, droga
      const way = new Set();
      const down = w => (PL.MEMBER[w] || []).forEach(m => { if (m.from && !way.has(m.from)) { way.add(m.from); down(m.from); } });
      down(it.word);
      wrong.forEach(w => assert.ok(!way.has(w), `${it.word}: ${w}`));
    } else wrong.forEach(w => assert.ok(!(PL.FORM_INDEX[PL.norm(it.word)] || []).some(r => r.lemma === w), `${it.word}: ${w}`));
  }
  // bać się does not stand out by its się
  const afraid = all.find(d => d.it.type === 'lemma' && d.it.a === 'bać się');
  assert.ok(afraid.opts.every(o => / się$/.test(o)), afraid.opts.join(', '));
});
