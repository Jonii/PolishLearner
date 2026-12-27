// Asking Claude: the client (claude.js) against a pretend API, and the questions (tutor.js) with what is made of the answers.
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { content } = require('../tools/load');

const store = {};
const { PL, ctx } = content({ extra: ['js/claude.js', 'js/tutor.js'], store, globals: { TextDecoder } });
const Claude = vm.runInContext('Claude', ctx), Tutor = vm.runInContext('Tutor', ctx);

/* ── A pretend API ── */

const USAGE = { input_tokens: 1000, cache_creation_input_tokens: 0, cache_read_input_tokens: 5000, output_tokens: 1 };
const start = (model = 'claude-opus-5-6') => ({ type: 'message_start', message: { model, usage: USAGE } });
const text = (t, index = 1) => [{ type: 'content_block_start', index, content_block: { type: 'text', text: '' } }, { type: 'content_block_delta', index, delta: { type: 'text_delta', text: t } }, { type: 'content_block_stop', index }];
const end = (stop_reason = 'end_turn', usage = { output_tokens: 500 }) => [{ type: 'message_delta', delta: { stop_reason }, usage }, { type: 'message_stop' }];

// A streamed answer, cut into pieces of `size` bytes: network packets respect neither lines nor letters.
function stream(events, size = 7) {
  const bytes = new TextEncoder().encode(events.flat().map(e => `event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`).join(''));
  let at = 0;
  return new Response(new ReadableStream({ pull(c) { if (at >= bytes.length) c.close(); else c.enqueue(bytes.slice(at, at += size)); } }), { status: 200 });
}
const refuse = (status, type, headers = {}) => new Response(JSON.stringify({ type: 'error', error: { type, message: 'details' } }), { status, headers });

// Answers one after the other; keeps what was asked and how long the client waited.
function api(...answers) {
  Object.keys(store).forEach(k => delete store[k]);
  const log = { asked: [], waited: [] };
  Claude.env.fetch = async (url, init) => { log.asked.push({ url, init }); const a = answers[Math.min(log.asked.length, answers.length) - 1]; return typeof a === 'function' ? a(init) : a; };
  Claude.env.wait = async ms => { log.waited.push(ms); };
  Claude.env.now = () => new Date(2026, 11, 26);
  Claude.set({ key: 'sk-ant-x' });
  return log;
}
const Q = { system: 'S', user: 'U' };
const says = re => e => e instanceof Claude.Trouble && re.test(e.message);

/* ── The client ── */

test('an answer arrives whole however the stream is cut, and is paid for at the right price', async () => {
  for (const size of [1, 7, 64, 100000]) {
    const log = api(stream([start(), text('Żółć, *z domu* i „ósma”.'), end()], size)), seen = [];
    const a = await Claude.ask({ ...Q, onText: t => seen.push(t) });
    assert.equal(a.text, 'Żółć, *z domu* i „ósma”.');
    assert.equal(seen.at(-1), a.text);
    // 1,000 fresh at $4, 5,000 from the cache at $0.20, 500 written at $20 for a million
    assert.ok(Math.abs(a.cost - (0.004 + 0.001 + 0.01)) < 1e-9, a.cost);
    assert.ok(Math.abs(Claude.get().spent - a.cost) < 1e-9);
    assert.equal(Claude.get().asked, 1);
    assert.equal(log.asked.length, 1);
  }
});

test('the key goes to Anthropic and nowhere else, and the request has nothing the API refuses', async () => {
  const log = api(stream([start(), text('{}'), end()]));
  await Claude.ask({ ...Q, schema: { type: 'object' } });
  const { url, init } = log.asked[0], body = JSON.parse(init.body);
  assert.equal(new URL(url).host, 'api.anthropic.com');
  assert.equal(init.headers['x-api-key'], 'sk-ant-x');
  assert.deepEqual(Object.keys(body).sort(), ['fallbacks', 'max_tokens', 'messages', 'model', 'output_config', 'stream', 'system']);
  Claude.set({ key: 'sk-ant-x', model: 'claude-haiku-5-5' });
  Claude.env.fetch = async (u, i) => { log.asked.push({ url: u, init: i }); return stream([start('claude-haiku-5-5'), text('ok'), end()]); };
  await Claude.ask(Q);
  assert.equal(JSON.parse(log.asked[1].init.body).fallbacks, undefined, 'Haiku has no stand-in');
  assert.equal(log.asked[1].init.headers['anthropic-beta'], undefined);
});

test('a picture goes before the question, and only what the API knows of it', async () => {
  const log = api(stream([start(), text('ok'), end()]));
  await Claude.ask({ ...Q, image: { type: 'image/jpeg', data: 'QUJD', file: 'somewhere.jpg' } });
  assert.deepEqual(JSON.parse(log.asked[0].init.body).messages, [{ role: 'user', content: [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: 'QUJD' } }, { type: 'text', text: 'U' }] }]);
});

test('when another model steps in, its answer counts, at its own price', async () => {
  const usage = { output_tokens: 300, iterations: [{ ...USAGE, output_tokens: 100, model: 'claude-opus-5-6' }, { input_tokens: 6000, output_tokens: 200, model: 'claude-sonnet-5-6' }] };
  api(stream([start(), text('{"a":'), { type: 'content_block_start', index: 2, content_block: { type: 'fallback', to: { model: 'claude-sonnet-5-6' } } }, text('{"a":2}', 3), end('end_turn', usage)]));
  const a = await Claude.ask({ ...Q, schema: { type: 'object' } });
  assert.equal(a.data.a, 2);
  assert.equal(a.model, 'claude-sonnet-5-6');
  assert.ok(Math.abs(a.cost - ((1000 * 4 + 5000 * 0.2 + 100 * 20) + (6000 * 2 + 200 * 10)) / 1e6) < 1e-9, a.cost);
});

test('what can go wrong is said in words, and asked again only where that can help', async () => {
  api(refuse(401, 'authentication_error'));
  await assert.rejects(Claude.ask(Q), says(/does not accept this key/));
  api(stream([start(), end('refusal')]));
  await assert.rejects(Claude.ask(Q), says(/declined/));
  api(stream([start(), text('half an ans'), end('max_tokens')]));
  await assert.rejects(Claude.ask(Q), e => says(/cut off/)(e) && e.text === 'half an ans');

  const busy = api(refuse(529, 'overloaded_error'), refuse(500, 'api_error'), stream([start(), text('ok'), end()]));
  assert.equal((await Claude.ask(Q)).text, 'ok');
  assert.equal(busy.asked.length, 3);
  const many = api(refuse(429, 'rate_limit_error', { 'retry-after': '4' }), stream([start(), text('ok'), end()]));
  await Claude.ask(Q);
  assert.deepEqual(many.waited, [4000]);
  const spent = api(refuse(429, 'rate_limit_error', { 'retry-after': '3600' }));
  await assert.rejects(Claude.ask(Q), says(/Try again in a minute/));
  assert.equal(spent.asked.length, 1, 'nobody waits an hour');
  const down = api(() => { throw new TypeError('fetch failed'); });
  await assert.rejects(Claude.ask(Q), says(/No connection/));
  assert.equal(down.asked.length, 3);

  const odd = api(stream([start(), text('{'), end('schema_enforcement_failed')]), stream([start(), text('{"a":1}'), end()]));
  assert.equal((await Claude.ask({ ...Q, schema: {} })).data.a, 1);
  assert.equal(odd.asked.length, 2);
  assert.equal(Claude.get().asked, 2, 'both attempts are counted');
});

test('a stream that breaks off or is stopped is counted, and not asked again by itself', async () => {
  const log = api(stream([start(), text('A long answer that never')]));
  await assert.rejects(Claude.ask(Q), says(/broke off/));
  assert.equal(log.asked.length, 1);
  assert.ok(Claude.get().spent > 0.005);

  const stop = new AbortController();
  api(init => new Response(new ReadableStream({
    start(c) {
      c.enqueue(new TextEncoder().encode([start(), ...text('One word')].map(e => `data: ${JSON.stringify(e)}\n\n`).join('')));
      init.signal.addEventListener('abort', () => c.error(new DOMException('stopped', 'AbortError')));
    },
  })));
  await assert.rejects(Claude.ask({ ...Q, signal: stop.signal, onText: () => stop.abort() }), e => e.name === 'AbortError');
  assert.equal(Claude.get().asked, 1);
});

test('the monthly limit stops questions, and a new month starts at nothing', async () => {
  const log = api(stream([start(), text('ok'), end()]));
  Claude.set({ limit: 2, spent: 2, asked: 90 });
  await assert.rejects(Claude.ask(Q), says(/limit of \$2\.00 is used up/));
  assert.equal(log.asked.length, 0);
  Claude.env.now = () => new Date(2027, 0, 1);
  assert.equal(Claude.get().spent, 0);
  assert.equal((await Claude.ask(Q)).text, 'ok');
  assert.equal(Claude.get().key, 'sk-ant-x');
  Claude.forget();
  assert.equal(Claude.ready(), false);
  await assert.rejects(Claude.ask(Q), says(/no key/));
});

test('money', () => {
  assert.deepEqual([0, 0.0004, 0.014, 0.5, 1, 12.345].map(Claude.money), ['0¢', 'under 1¢', '1¢', '50¢', '$1.00', '$12.35']);
});

/* ── The questions ── */

// What structured output accepts: every object closed, every field asked for, no other keywords.
function sound(s, where) {
  const known = new Set(['type', 'description', 'properties', 'required', 'additionalProperties', 'items', 'enum']);
  Object.keys(s).forEach(k => assert.ok(known.has(k), `${where}: ${k}`));
  if (s.type === 'object') {
    assert.equal(s.additionalProperties, false, where);
    assert.equal(s.required.join(), Object.keys(s.properties).join(), where);
    Object.entries(s.properties).forEach(([k, v]) => sound(v, `${where}.${k}`));
  }
  if (s.type === 'array') sound(s.items, `${where}[]`);
}

const TEXT = PL.analyze('Frytkarz z naszej ulicy pojechał na urlop. Wraca jutro!');
const CARD = PL.ITEMS.find(it => it.rule === 'GEN:negation' && it.type === 'cloze');

test('every question has a sound shape, and the same opening, so that the cache can keep it', () => {
  const all = { read: Tutor.read(TEXT), word: Tutor.word('frytkarz', 'Frytkarz wraca.'), card: Tutor.card({ it: CARD, tried: ['czas'] }, 'Why?'), check: Tutor.check('Nie mam czas.', { meant: 'I have no time.' }), turn: Tutor.turn({ scene: 'A bakery.', lines: [{ by: 'claude', t: 'Co podać?' }], text: 'Poproszę chleb.' }), story: Tutor.story({ about: 'a lost key', rules: ['GEN:negation', 'NO:pe'], words: ['klucz'] }), sentences: Tutor.sentences(PL.RULES['GEN:negation']), solve: Tutor.solve({ cards: [{ cue: 'czas', s: 'Nie mam {czasu}.', t: 'I have no time.' }] }), habits: Tutor.habits([{ it: CARD, given: 'czas' }]), photo: Tutor.photo({ type: 'image/jpeg', data: '' }) };
  Object.entries(all).forEach(([k, q]) => {
    assert.equal(q.system, Tutor.about());
    assert.ok(!/undefined|\[object|NaN/.test(q.system + q.user), k);
    if (q.schema) sound(q.schema, k);
  });
  assert.equal(all.card.schema, undefined, 'a talk is plain text');
  PL.RULE_LIST.forEach(r => assert.equal(Tutor.about().includes(`${r.id}: `), !r.only, r.id));
});

test('a reading: words and translations land where they belong, and pieces that do not spell the word are dropped', () => {
  const q = Tutor.read(TEXT);
  assert.match(q.user, /1 Frytkarz = \?/);
  assert.match(q.user, /4 ulicy = ulica, street \(genitive singular\)/);
  const d = q.clean({
    translations: ['The chip man went on holiday.', 'He is back tomorrow!'],
    words: [
      { n: 1, base: 'frytkarz', means: 'chip vendor', form: 'nominative singular', sure: true, pieces: [{ t: 'frytk', role: 'root', means: 'chip' }, { t: 'arz', role: 'suffix', means: 'one who' }] },
      { n: 5, base: 'pojechać', means: 'go', form: '', sure: true, pieces: [{ t: 'po', role: 'prefix', means: '' }, { t: 'jechał', role: 'ending', means: '' }] },
      { n: 40, base: 'nic', means: 'nothing', form: '', sure: true, pieces: [] },
    ],
    notes: [{ first: 6, last: 7, text: 'A set phrase.' }, { first: 99, last: 99, text: 'Nowhere.' }],
  });
  assert.equal(d.translations.map(t => t.after.t).join(), 'urlop,jutro');
  assert.equal(d.words.length, 2);
  assert.equal(d.words[0].pieces.map(p => `${p.t}/${p.r}`).join(), 'Frytk/root,arz/sfx');
  assert.equal(d.words[1].pieces, null, 'no root');
  assert.equal(d.notes.length, 1);
  assert.equal(d.notes[0].words.map(x => x.t).join(' '), 'na urlop');
  // the number of translations does not fit: they stand together at the end
  assert.equal(q.clean({ translations: ['All in one.'], words: [], notes: [] }).translations.map(t => t.after.t).join(), 'jutro');
});

test('a correction points at the words it is about, and names only rules that exist', () => {
  const q = Tutor.check('Nie mam czas, idę do sklep.');
  const fix = { hint: 'look at the verb', why: '…', kind: 'form' };
  const d = q.clean({ says: ' I have  no time. ', better: 'Nie mam czasu, idę do sklepu.', fixes: [
    { ...fix, first: 3, last: 3, now: 'czasu,', rule: 'GEN:negation' }, { ...fix, first: 6, last: 6, now: 'sklepu.', rule: 'GEN:made-up' },
    { ...fix, first: 1, last: 1, now: 'Nie', rule: null }, { ...fix, first: 7, last: 9, now: 'x', rule: null },
  ] });
  assert.equal(d.fixes.map(f => `${f.was}→${f.now} ${f.rule}`).join('; '), 'czas,→czasu, GEN:negation; sklep.→sklepu. null');
  assert.equal(d.says, 'I have no time.');
});

test('what a correction puts in keeps the marks around the old words, unless it is the marks that change', () => {
  const fix = { hint: '', why: '…', kind: 'form', rule: null }, now = (text, first, last, t) => Tutor.check(text).clean({ says: '', better: '', fixes: [{ ...fix, first, last, now: t }] }).fixes.map(f => f.now).join();
  assert.equal(now('Mam dwa bułki, ale nie jem.', 2, 3, 'dwie bułki'), 'dwie bułki,');
  assert.equal(now('Czytam „Lalce”.', 2, 2, 'Lalkę'), '„Lalkę”.');
  assert.equal(now('Czy masz czasu.', 3, 3, 'czas?'), 'czas?', 'another mark, given on purpose');
  assert.equal(now('Myślę że tak.', 1, 1, 'Myślę,'), 'Myślę,', 'a comma that was missing');
  assert.equal(now('Mam, czas.', 1, 1, 'Mam'), 'Mam', 'a comma too many');
});

test('a new card is taken only if the site itself can vouch for it', () => {
  const R = PL.RULES['GEN:negation'], card = (cue, sentence, translation = 'x') => Tutor.fits(R, { cue, sentence, translation });
  assert.equal(card('samochód', 'Nie mam {samochodu}.', 'I have no car.').s, 'Nie mam {samochodu}.');
  assert.equal(card('samochód', 'Nie mam {samochodem}.'), null, 'another case');
  assert.equal(card('samochód', 'Nie mam {samochoda}.'), null, 'not a form of the word');
  assert.equal(card('rower', 'Nie mam {samochodu}.'), null, 'a form of another word');
  assert.equal(card('samochód', 'Nie mam samochodu.'), null, 'no blank');
  assert.equal(card(CARD.lemma, `${CARD.pre}{${CARD.a}}${CARD.post}`), null, 'the site has it already');
  // a plural for a cue: the card names the word as the dictionary does
  assert.equal(Tutor.fits(PL.RULES['LOC:w-na'], { cue: 'góry', sentence: 'Rodzice są w {górach}.', translation: 'My parents are in the mountains.' }).cue, 'góra');
});

test('a new sentence is checked the way its rule works: pairs, comparatives, participles, się', () => {
  const tried = (rule, cue, sentence) => { const x = Tutor.tried(PL.RULES[rule], { cue, sentence, translation: 'Something.' }); return x.card ? `${x.card.cue} → ${PL.ownerOf(x.card.cue, PL.parseBlank(x.card.s).a)}` : x.why; };
  assert.equal(tried('MOT:foot', 'iść / jechać', 'Jutro {jedziemy} nad morze.'), 'iść / jechać → jechać');
  assert.equal(tried('ADJ:comp', 'duży', 'Mój brat ma {większy} pokój ode mnie.'), 'duży → większy');
  assert.equal(tried('SEN:passive', 'zaprosić', 'Jesteście {zaproszeni} na kolację w sobotę.'), 'zaprosić → zaprosić');
  assert.equal(tried('SIE:self', 'umyć', 'Muszę {się umyć} przed kolacją.'), 'umyć → umyć');
  assert.equal(tried('SEN:vn', 'gotować', 'Pomóż mi przy {gotowaniu} obiadu.'), 'gotować → gotować');
  assert.equal(tried('SEN:ac', 'czekać', 'Dzwonię do ciebie, {czekając} na autobus.'), 'czekać → czekać');
  assert.equal(tried('MOT:foot', 'iść / jechać', 'Jutro {biegniemy} do parku.'), 'biegniemy is not a form of iść / jechać');
  assert.equal(tried('ACC:object', 'kawa', 'Rano piję {kawa}.'), 'the reader sees another case in it: sg.NOM');
});

test('new sentences are solved once more without the answers, and only what comes out the same stays', () => {
  const q = Tutor.sentences(PL.RULES['GEN:negation'], { n: 4, fresh: ['parasol'] });
  assert.match(q.user, /no sentence of the website has yet: parasol\./);
  const card = (cue, sentence, translation, sure = true) => ({ cue, sentence, translation, sure });
  const first = q.clean({ cards: [
    card('parasol', 'Znowu nie wzięłaś {parasola}!', 'You didn’t take an umbrella again! (to a woman)'),
    card('brat', 'Nie widziałam wczoraj {brata}.', 'I didn’t see my brother yesterday.'),
    card('klucz', 'Nie mogę znaleźć {kluczem}.', 'I can’t find the key.'),
    card('mleko', 'W lodówce nie ma {mleka}.', 'There’s no milk in the fridge.', false),
  ] });
  assert.equal(first.cards.length, 2);
  assert.equal([...first.out].map(o => o.why).join(' | '), 'the reader sees another case in it: sg.INS | its author was not certain');
  const blind = q.next(first);
  assert.match(blind.user, /1 {2}Znowu nie wzięłaś ___! \| parasol \| You didn’t/);
  assert.ok(!/parasola|brata/.test(blind.user), 'the answers are not in the question');
  const v = (n, forms, more = {}) => ({ n, forms, natural: true, same: true, why: null, ...more });
  const kept = solved => { const d = blind.clean({ solved }); return `${d.cards.map(c => c.s).join(' ')} / ${d.out.slice(2).map(o => o.why).join(' ')} / ${d.left}`; };
  assert.equal(kept([v(1, ['parasola']), v(2, ['brata', 'braci', 'bratem', 'siostry'])]), 'Znowu nie wzięłaś {parasola}! Nie widziałam wczoraj {brata|braci|bratem}. /  / 2', 'other forms of the word are right too, other words are not taken');
  assert.equal(kept([v(1, ['parasol']), v(2, ['brata'], { natural: false, why: 'odd' })]), ' / solved with parasol people would not say it: odd / 4');
  assert.equal(kept([v(1, ['Parasola'], { same: false })]), ' / the translation says something else nobody solved it / 4');
  assert.equal(q.next({ cards: [] }), null, 'nothing left to solve');
});

test('the text from a picture: line by line, without loose spaces, with the doubtful words that are really in it', () => {
  const d = Tutor.photo({ type: 'image/png', data: '' }).clean({ text: ' Uwaga! \n\n Zakaz  wstępu.\n', unsure: ['wstępu', 'psem', ''], what: 'A sign on a gate.' });
  assert.equal(d.text, 'Uwaga!\nZakaz wstępu.');
  assert.equal(d.unsure.join(), 'wstępu');
  assert.equal(d.what, 'A sign on a gate');
});

test('what lies behind mistakes: only habits that explain two of them, and only rules that exist', () => {
  const it = start => PL.BY_RULE['GEN:negation'].find(x => x.type === 'cloze' && x.pre.startsWith(start));
  const q = Tutor.habits([{ it: it('Nie znam tej'), given: 'książkę' }, { it: it('Nie piję'), given: 'kawę' }, { it: PL.BY_RULE['PL:nom'].find(x => x.type === 'cloze'), given: 'doma' }]);
  assert.match(q.user, /1 {2}Nie znam tej \[książki\]\. \| książkę \| I don’t know this book\. \| GEN:negation/);
  const d = q.clean({ habits: [
    { title: 'You keep the accusative after nie.', text: 'After *nie* …', seen: [1, 2, 2, 9], rules: ['GEN:negation', 'NO:such'] },
    { title: 'Only once', text: '…', seen: [3], rules: [] },
  ] });
  assert.equal(d.habits.length, 1);
  assert.equal(d.habits[0].title, 'You keep the accusative after nie');
  assert.equal(d.habits[0].seen.map(s => s.given).join(' '), 'książkę kawę');
  assert.equal(d.habits[0].rules.join(), 'GEN:negation');
});

test('a conversation: the mistakes in the new line, then an answer to it', () => {
  const lines = Array.from({ length: 30 }, (_, i) => ({ by: i % 2 ? 'you' : 'claude', t: `Linia ${i}.` }));
  const q = Tutor.turn({ scene: 'A bakery.', lines, text: 'Poproszę dwa bułka i bread.' });
  assert.match(q.user, /Learner: Linia 29\./);
  assert.ok(!q.user.includes('Linia 3.'), 'a long talk is not paid for again and again');
  assert.match(q.user, /1 Poproszę {2}2 dwa {2}3 bułka/);
  const fix = { hint: 'count again', why: '…', kind: 'form' };
  const d = q.clean({ fixes: [{ ...fix, first: 2, last: 3, now: 'dwie bułki', rule: 'NUM:two' }, { ...fix, first: 5, last: 5, now: 'chleb.', rule: null }], reply: ' *Proszę* bardzo.  Coś jeszcze? ', english: 'Here you are. Anything else?', aside: '' });
  assert.equal(d.fixes.map(f => `${f.was}→${f.now}`).join('; '), 'dwa bułka→dwie bułki; bread.→chleb.');
  assert.equal(d.reply, 'Proszę bardzo. Coś jeszcze?');
  assert.equal(d.aside, null);
  assert.throws(() => q.clean({ fixes: [], reply: ' ', english: '', aside: null }));
});

test('a text to order: a title, sentences, and a translation behind each of them', () => {
  const q = Tutor.story({ about: 'keys', rules: ['GEN:negation', 'NO:pe'] });
  assert.ok(q.user.includes('GEN:negation: ') && !q.user.includes('NO:pe'));
  const d = q.clean({ title: 'Klucze.', sentences: [{ pl: 'Nie mam kluczy.', en: 'I don’t have my keys.' }, { pl: '„Są w zamku” – mówi Ola.', en: '“They’re in the lock,” says Ola.' }] });
  assert.equal(d.text, 'Klucze\nNie mam kluczy. „Są w zamku” – mówi Ola.');
  assert.equal(Tutor.inPlace(PL.analyze(d.text), d).map(t => `${t.after.t}: ${t.en}`).join(' | '), 'kluczy: I don’t have my keys. | Ola: “They’re in the lock,” says Ola.');
  // a sentence that the reader takes for two: nothing is put in the wrong place
  const odd = q.clean({ title: '', sentences: [{ pl: 'Stój! Kto tam?', en: 'Stop! Who’s there?' }, { pl: 'To ja.', en: 'It’s me.' }] });
  assert.equal(Tutor.inPlace(PL.analyze(odd.text), odd).map(t => `${t.after.t}: ${t.en}`).join(' | '), 'ja: Stop! Who’s there? It’s me.');
  assert.throws(() => q.clean({ title: 'Nic', sentences: [] }));
});

test('every conversation has a first line the site can read and has nothing against', () => {
  assert.ok(PL.SCENES.length > 5);
  assert.equal(new Set(PL.SCENES.map(s => s.id)).size, PL.SCENES.length);
  PL.SCENES.forEach(s => {
    const text = PL.analyze(s.pl);
    assert.equal(text.tokens.filter(x => x.readings && !x.readings[0].sure).map(x => x.t).join(), '', s.pl);
    assert.equal(PL.proof(text).length, 0, s.pl);
    assert.ok(s.t && s.who && s.en, s.id);
  });
});

test('a browser that blocks storage: the site still loads, and nothing is kept', () => {
  const blocked = vm.createContext({ console, setTimeout });
  Object.defineProperty(blocked, 'localStorage', { get() { throw new Error('The document is sandboxed'); } });
  const fs = require('node:fs'), path = require('node:path');
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../public/js/claude.js'), 'utf8'), blocked);
  const its = vm.runInContext('Claude', blocked);
  assert.equal(its.get().key, '');
  assert.equal(its.set({ limit: 3 }), false);
});
