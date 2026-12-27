#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════
   tools/check-content.js — Content checker (Node, no dependencies)

   Loads the same data files as public/index.html, compiles them and
   reports anything suspicious:
     - answers that are not real forms of the cue word
     - sentences filed under a case/tense rule whose answer is not
       in that case/tense (e.g. a "genitive" rule answered with a
       locative form)
     - word-family splits that don't spell the word
     - rules with too few exercises, items without options, …

   Usage:  node tools/check-content.js            summary + warnings
           node tools/check-content.js --strict   exit 1 on any warning
           node tools/check-content.js --rules    also list every rule
   ═══════════════════════════════════════════════════════════════ */

'use strict';

const { PL } = require('./load').content();
const args = process.argv.slice(2);
const STRICT = args.includes('--strict');
const LIST_RULES = args.includes('--rules');

const warnings = PL.WARNINGS.slice();
const warn = msg => warnings.push(msg);
const lexCount = Object.values(PL.LEX).filter(l => !l.hidden).length;      // before the checks below open more of the dictionary

/* ── Extra checks ── */

// Every verb family has its row in the table.
{
  const placed = PL.SHELVES.flatMap(s => [...s.ids]), rows = PL.NESTS.filter(n => n.cue).map(n => n.id);
  rows.filter(id => placed.filter(x => x === id).length !== 1).forEach(id => warn(`nest ${id}: has to stand on one shelf of the table, once (PL.shelves in data/families.js)`));
  placed.filter(id => !rows.includes(id)).forEach(id => warn(`shelves: there is no family "${id}" with a cue`));
}

// A family word whose table is that of an adjective must not count as a noun: it would be offered as a wrong answer for one.
PL.NESTS.forEach(nest => nest.members.forEach(m => {
  const L = m.pos === 'n' && PL.lexOf(m.w);
  if (L && L.forms && L.forms['m.NOM']) warn(`nest ${nest.id}: ${m.w} is an adjective (add pos: 'adj')`);
}));

// tasa|paino and równowaga: if the Polish word is not cut, nothing shows what the two have in common.
PL.SIDE_NESTS.forEach(nest => nest.members.filter(m => (m.made || (m.bits || []).length > 1) && !m.seg.includes('|') && !m.n)
  .forEach(m => warn(`nest ${nest.id}: ${m.w} is not cut into pieces, so it needs a note that says what it shares with ${m.fi}`)));

const TENSE_OF_RULE = r => r.kind && /^(pres|past|fut|imp|cond|inf)$/.test(r.kind) ? r.kind : null;

PL.ITEMS.forEach(it => {
  const r = PL.RULES[it.rule];
  const txt = `${it.pre || ''}{${it.a}}${it.post || ''}`;

  // Case rules: the answer has to be in that case.
  if (it.type === 'cloze' && it.hand && r.module === 'cases' && r.kind && PL.CASES.includes(r.kind)) {
    const want = it.c || r.kind;
    const keys = PL.keysOf(it.lemma, it.a);
    if (keys.length && !keys.some(k => k === want || k.endsWith('.' + want))) {
      warn(`${it.rule}: "${it.a}" is ${keys.join('/')} of ${it.lemma}, not ${want} — ${txt}`);
    }
  }
  // Tense rules: the answer has to be in that tense.
  const tense = TENSE_OF_RULE(r);
  if (it.type === 'cloze' && it.hand && tense) {
    const keys = PL.keysOf(it.lemma, it.a);
    if (keys.length && !keys.some(k => k === tense || k.startsWith(tense + '.'))) {
      warn(`${it.rule}: "${it.a}" is ${keys.join('/')} of ${it.lemma}, not ${tense} — ${txt}`);
    }
  }
  // Other accepted answers have to be Polish too.
  if (it.type === 'cloze' && it.hand) (it.alt || []).filter(a => !/ /.test(a)).forEach(a => {
    PL.meet(a);
    if (!PL.FORM_INDEX[PL.norm(a)] && !PL.LITTLE[PL.norm(a)] && !PL.PREP[PL.norm(a)]) warn(`${it.rule}: the accepted answer "${a}" is not a form the dictionary knows — ${txt}`);
  });
  // Jak nazywasz się? is not Polish: się comes last only where nothing but nie stands before the verb.
  if (it.type === 'cloze' && it.pre.trim() && !(it.alt || []).includes(it.a)) {
    const [, clause, end] = /([^.,;:!?…–—„”]*)([.,;:!?…]|$)/.exec((it.pre.split(/[.,;:!?…–—„”]/).pop() + it.a + it.post)) || [];
    const words = PL.norm(clause || '').split(' '), before = words.slice(0, -2).filter(w => !/^(nie|i|a|ale|oraz|lub|albo|że|bo)$/.test(w));
    if (end != null && words.length > 2 && words[words.length - 1] === 'się' && before.length && !/^(i|a|ale|oraz|lub|albo)$/.test(words[words.length - (words[words.length - 3] === 'nie' ? 4 : 3)]) && !/ć$/.test(words[words.length - 2])) warn(`${it.rule}: się at the end of the clause — ${txt}`);
  }
  // Sentences need a translation.
  if ((it.type === 'cloze' || it.type === 'respond') && it.hand && !it.tr) warn(`${it.rule}: no translation — ${txt}`);
  // Leftover braces or doubled spaces.
  if (/[{}]/.test((it.pre || '') + (it.post || ''))) warn(`${it.rule}: stray brace — ${txt}`);
  if (/ {2}/.test(txt)) warn(`${it.rule}: double space — ${txt}`);
  // Multiple-choice items must produce options.
  if (it.fmt === 'choice') {
    const opts = PL.optionsFor(it);
    if (!opts || opts.length < 3) warn(`${it.rule} [${it.type}]: only ${opts ? opts.length : 0} options — ${it.word || it.a}`);
  }
  // F3 options on typed cards: a sentence-initial answer must not be the only capitalised one.
  if ((it.type === 'cloze' || it.type === 'build') && it.fmt === 'type') {
    const cap = x => /^[A-ZĄĆĘŁŃÓŚŹŻ]/.test(x);
    const opts = PL.optionsFor(it) || [];
    if (opts.some(o => cap(o) !== cap(it.a))) warn(`${it.rule}: options capitalised unlike the answer (${opts.join(' | ')}) — ${txt}`);
  }
  // Hand-written options must not give the answer away by punctuation or a capital letter.
  if (it.type === 'respond' && it.opts) {
    const look = s => [(s.match(/[!?.,…]+$/) || [''])[0], /^[A-ZĄĆĘŁŃÓŚŹŻ]/.test(s)].join();
    const odd = it.opts.filter(o => look(o) !== look(it.a));
    if (odd.length) warn(`${it.rule}: options styled unlike the answer (${odd.join(' | ')}) — ${txt}`);
  }
});

// A family member's parts must spell the word. Chips show sounds, so a soft consonant
// before i is spelt without its accent: czyść|-ić = czyścić. "się" and spaces are ignored.
const SOFT = { ć: 'c', ś: 's', ń: 'n', ź: 'z' };
PL.NESTS.forEach(n => n.members.forEach(m => {
  const spelt = m.seg.split('|').map(p => p.trim().replace(/^-|-$/g, '')).join('')
    .replace(/([ćśńź])i/g, (_, c) => SOFT[c] + 'i').replace(/się$/, '').replace(/ /g, '');
  const word = m.w.replace(/ się$/, '').replace(/ /g, '');
  if (spelt.toLowerCase() !== PL.unnumbered(word).toLowerCase()) warn(`nest ${n.id}: the parts ${m.seg} spell "${spelt}", not ${m.w}`);
  if (m.gl && m.gl.length !== m.seg.split('|').length) warn(`nest ${n.id}: ${m.w} has ${m.gl.length} glosses for ${m.seg.split('|').length} parts`);
}));

// Same sentence used twice?
const seen = {};
PL.ITEMS.filter(it => it.hand && it.type === 'cloze').forEach(it => {
  const k = `${it.pre}{${it.a}}${it.post}`;
  if (seen[k]) warn(`duplicate sentence in ${seen[k]} and ${it.rule}: ${k}`);
  seen[k] = it.rule;
});

// A verb's own preposition: the card, the lists in data/little.js and the reader have to say the same.
const PLAIN = { we: 'w', ze: 'z', ode: 'od', nade: 'nad', przede: 'przed' };
PL.ITEMS.filter(it => it.gov && /^GOV:/.test(it.rule)).forEach(it => {
  const p = it.a.toLowerCase(), want = `${PLAIN[p] || p} ${it.c || PL.RULES[it.rule].kind}`, asks = PL.asksOf(it.gov);
  const txt = `${it.pre}{${it.a}}${it.post}`;
  if (!asks.includes(want)) warn(`${it.rule}: ${it.gov} + ${want} is not in PL.governs (it has ${asks.join(', ') || 'nothing'}) — ${txt}`);
  if (it.trap && !asks.some(x => x.startsWith(`${it.trap} `))) warn(`${it.rule}: ${it.gov} is not known to go with ${it.trap} — ${txt}`);
});

// Stories: every gap has to be a word the site knows, every other prefix that is accepted has to make one too, and the
// words asked for must not stand in the text.
{
  const ids = {}, sure = x => !!x && x.readings[0].sure !== false && !!x.readings[0].word;
  const bare = w => PL.norm(w).replace(/[^\p{L}-]/gu, ''), aspect = w => (PL.lexOf(w) || {}).asp;
  PL.TALES.forEach(src => {
    const say = msg => warn(`story ${src.id}: ${msg}`);
    if (ids[src.id]) say('two stories with this id');
    ids[src.id] = true;
    if (src.nest && !PL.NEST[src.nest]) say(`there is no family "${src.nest}"`);
    if ([src.t, src.en, ...src.lines.flat()].some(s => !s || /["']/.test(s))) say('something is empty, or has straight quotes');
    const T = PL.tale(src.id), words = PL.norm(`${T.t} ${T.lines.map(l => l.parts.map(p => (p.word ? ' ' : p)).join('')).join(' ')}`).split(/\s+/).map(bare);
    T.gaps.forEach(g => {
      const where = `{${g.word}} in “${g.line.text}”`;
      if (!sure(g.x)) return say(`the reader does not know ${where}`);
      if (g.other) {
        const other = PL.analyze(g.line.text.replace(g.word, g.other)).tokens.filter(x => x.readings).find(x => PL.norm(x.t) === PL.norm(g.other.split(' ').pop()));
        if (!PL.ASPECT_WHY[g.why]) say(`there is no reason "${g.why}": ${where}`);
        if (!sure(other)) say(`the reader does not know ${g.other}: ${where}`);
        else if (aspect(g.lemma) === aspect(other.readings[0].word)) say(`${g.lemma} and ${other.readings[0].word} have the same aspect: ${where}`);
        return;
      }
      if (!g.stamp) say(`there is no stamp for the prefix of ${where}`);
      if (words.includes(bare(g.word))) say(`the text gives away ${where}`);
      if (g.sense && !PL.sensesOf(g)[0].includes(g.sense)) say(`${g.lemma} has no meaning “${g.sense}”: ${where}`);
      if (!PL.withStamp(g, g.stamp).right) say(`its own stamp is wrong for ${where}`);
      g.also.forEach(p => { if (!sure(PL.wordWith(g, p).x) || !(PL.withStamp(g, PL.stampOf(`${p}-`)) || {}).also) say(`${p}- makes no word the reader knows: ${where}`); });
    });
    T.lines.forEach(l => {
      l.res.tokens.filter(x => x.readings && !(T.names || {})[x.t] && (!x.readings.length || x.readings[0].kind === 'guess')).forEach(x => say(`the reader does not know ${x.t} in “${l.text}”`));
      PL.proof(l.res).forEach(f => say(`the proofreader finds ${f.x.t} (${f.kind}) in “${l.text}”`));
    });
  });
}

// What a prefix says in the other meanings of its word (data/families-labels.js), and what stands beside a verb in each of
// its meanings (data/beside.js). Both name a meaning by how it begins in the gloss: there has to be one, and only one.
{
  const halves = w => [PL.openWord(w), ...(PL.MEMBER[w] || []), ...(PL.MEMBER[`${w} się`] || []), ...Object.values(PL.LEX).filter(L => L.ipfOf === w)]
    .filter(Boolean).flatMap(x => Object.values(PL.bySie(x.m))).filter(Boolean).map(PL.eachSense);
  const check = (file, map) => Object.entries(map).forEach(([w, says]) => {
    const all = halves(w);
    if (!all.length) { warn(`${file}: the site does not know ${w}`); return; }
    Object.keys(says).forEach(k => {
      const n = Math.max(...all.map(list => list.filter(s => PL.begins(s, k)).length));
      if (n !== 1) warn(`${file}: ${n ? 'more than one meaning' : 'no meaning'} of ${w} begins with “${k}”`);
    });
  });
  check('families-labels.js', PL.LABELS);
  check('beside.js', PL.BESIDE);
  Object.keys(PL.LABELS).filter(w => !PL.MEMBER[w] && !PL.MEMBER[`${w} się`]).forEach(w => warn(`families-labels.js: ${w} is in no family`));
  const known = v => /^[A-Z]+$|^że$/.test(v) || PL.analyze(v).tokens[0].readings[0].kind !== 'guess';
  [...Object.entries(PL.KINDS), ...Object.entries(PL.BESIDE).flatMap(([w, says]) => Object.values(says).map(list => [w, list]))].forEach(([w, list]) =>
    list.map(v => v.replace(/^-|^\p{L}+:/u, '')).filter(v => !known(v)).forEach(v => warn(`beside.js, ${w}: the site does not know “${v}”`)));
}

// Rules with very few exercises.
PL.RULE_LIST.forEach(r => {
  const list = PL.BY_RULE[r.id] || [];
  if (list.length && list.length < 4) warn(`rule ${r.id} has only ${list.length} exercises`);
});

/* ── Report ── */

const byType = {};
PL.ITEMS.forEach(it => { byType[it.type] = (byType[it.type] || 0) + 1; });
console.log(`Polski content: ${PL.RULE_LIST.length} rules, ${PL.ITEMS.length} exercises, ${lexCount} words with full tables, ${PL.NESTS.length} word families, ${PL.PHRASES.length} phrases`);
console.log(`  stories: ${PL.TALES.length}, with ${PL.TALES.reduce((n, t) => n + PL.tale(t.id).gaps.length, 0)} gaps`);
console.log('  exercises by type: ' + Object.entries(byType).map(([k, v]) => `${k} ${v}`).join(', '));
PL.MODULES.forEach(m => {
  const rs = PL.RULE_LIST.filter(r => r.module === m.id);
  const n = rs.reduce((a, r) => a + (PL.BY_RULE[r.id] || []).length, 0);
  console.log(`  ${m.t.padEnd(14)} ${String(rs.length).padStart(3)} rules ${String(n).padStart(5)} exercises`);
  if (LIST_RULES) rs.forEach(r => console.log(`      ${String((PL.BY_RULE[r.id] || []).length).padStart(4)}  ${r.id.padEnd(22)} ${r.t.replace(/\*/g, '')}`));
});

if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  warnings.forEach(w => console.log('  - ' + w));
  if (STRICT) process.exit(1);
} else {
  console.log('\nNo warnings.');
}
