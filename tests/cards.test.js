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
