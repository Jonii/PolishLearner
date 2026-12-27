#!/usr/bin/env node
/* What the site already has, for build.py: so that the dictionary can add
   what is missing and nothing twice.

     members   family words without a table: [word, pos], a noun with its gender if the row gives one: lek, 'n m3'
     verbs     verb → its aspect and the participle cells its table has
     adverbs   words that may have a comparative: szybko → szybciej
     tables    every word that has a table
     lines     every word with just a line in little.js
     own       every word with a table, with its kind: 'noun m3', 'verb pf', 'adj'

   With --forms: every form of every table, for check.py.                    */

'use strict';

const { PL } = require('../load.js').content({ dictionary: false });
const words = Object.values(PL.LEX);

function missing() {
  const members = {}, verbs = {}, adverbs = new Set(Object.keys(PL.LITTLE).filter(w => !/ /.test(w)));
  PL.NESTS.forEach(n => n.members.forEach(m => {
    const w = m.w.replace(/ się$/, '');
    if (PL.LEX[w] || PL.LITTLE[w] || / /.test(w)) return;
    if (m.pos === 'adv') adverbs.add(w);
    members[w] = m.g ? `${m.pos} ${m.g}` : m.pos;
  }));
  words.forEach(L => {
    if (L.pos === 'verb') verbs[L.lemma] = [L.asp, ...['vn', 'pp', 'pa', 'ap', 'imps'].filter(k => L.forms[k])];
    if (L.adv) adverbs.add(L.adv);
  });
  return {
    members: Object.entries(members),
    verbs,
    adverbs: [...adverbs],
    tables: Object.keys(PL.LEX),
    lines: [...Object.keys(PL.LITTLE), ...Object.keys(PL.PREP)],
    own: words.filter(L => !L.hidden && !/²/.test(L.lemma)).map(L => [L.lemma.replace(/ się$/, ''), L.pos === 'noun' ? `noun ${L.g}` : L.pos === 'verb' ? `verb ${L.asp === 'pf' ? 'pf' : 'ipf'}` : L.pos]),
  };
}

// Hidden verbs are building blocks (-glądać, -jrzeć), not words; hidden adjectives are comparatives.
const forms = () => words.filter(L => L.pos !== 'verb' || !L.hidden).map(({ lemma, pos, forms, compOf }) => ({ lemma, pos, forms, compOf }));

process.stdout.write(JSON.stringify(process.argv.includes('--forms') ? forms() : missing()));
