#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════
   tools/cards.js — Every card of a rule or a family, to be read through

     node tools/cards.js GEN:negation          the cards of a rule
     node tools/cards.js ROAD                  of a whole group
     node tools/cards.js pisac                 of a word family (its id)
     node tools/cards.js GEN:negation cloze    only one kind of card

   One card a line: the sentence with its accepted answers, the translation,
   and after “x:” wrong choices as they might be offered (they are drawn
   afresh each time). A comment on a wrong choice stands on a line below.
   The question to ask of each: is one of the wrong answers right as well?
   ═══════════════════════════════════════════════════════════════ */

'use strict';

const { PL } = require('./load').content();
const [what, type] = process.argv.slice(2);
if (!what) { console.log('Which rule, group or family? For example: GEN:negation, ROAD, pisac'); process.exit(1); }

const mine = it => (PL.NEST[what] ? it.nest === what : it.rule === what || it.rule.startsWith(`${what}:`));
const cards = PL.ITEMS.filter(it => mine(it) && (!type || it.type === type));
const flat = s => String(s || '').replace(/\n/g, ' / ');

cards.forEach(it => {
  const right = [it.a, ...(it.alt || [])].join('|'), wrong = (PL.optionsFor(it) || []).filter(o => o !== it.a);
  const card = it.type === 'cloze' || it.type === 'say' || it.type === 'choice' || it.type === 'respond' ? `${it.cue ? `(${it.cue}) ` : ''}${it.pre || ''}{${right}}${it.post || ''}`
    : `${it.word || it.cue || ''}${it.ctx ? ` in “${it.pre}${it.word}${it.post}”` : ''} → ${right}`;
  console.log(`${it.rule} ${it.type} | ${flat(it.q ? `${it.q} ` : '')}${flat(card)} | ${flat(it.tr)}${(it.also || []).length ? ` | right as well: ${it.also.join(', ')}` : ''}${wrong.length ? ` | x: ${wrong.map(flat).join(' / ')}` : ''}${it.note ? ` | note: ${flat(it.note)}` : ''}`);
  wrong.filter(o => (it.whyNot || {})[o]).forEach(o => console.log(`    ${o}: ${flat(it.whyNot[o])}`));
});
console.log(`\n${cards.length} cards`);
