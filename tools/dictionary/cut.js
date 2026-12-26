#!/usr/bin/env node
/* Cuts the dictionary's words into pieces, for build.py.

     rozwiązanie ← rozwiązać ← wiązać      roz-|wiąza|-nie     NOM:vn

   words.tsv says which word each one is built from; this finds where the
   prefix ends and the suffix begins, and which of the site's rules explains
   the suffix. The root may change on the way (ręka → ręcz|-ny), so pieces are
   compared by sound: k ~ cz ~ c, g ~ ż, o ~ ó … The pieces always spell the word.

   The last column of words.tsv has the last word:
     -             cut it automatically
     !             leave it whole
     :to fit       cut it automatically; here the prefix means “to fit”
     a-|b|-c       cut it like this. A piece may bring its meaning (a-:to fit|b|-c) and
                   the cut its rule (praw:law|-ny~ADJ:ny), or ~- for none

     node tools/dictionary/cut.js            JSON for build.py: { word: [pieces, rule, meanings] }
     node tools/dictionary/cut.js --list     every word with its pieces, the doubtful cuts last */

'use strict';

const fs = require('fs');
const path = require('path');
const { PL } = require('../load.js').content({ dictionary: false });

const rows = fs.readFileSync(path.join(__dirname, 'words.tsv'), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => {
  const [w, kind, m, from, pair, cut] = l.split('\t');
  const [pos, sort] = kind.split(' ');
  return { w, pos, sort, m, from: from === '-' ? null : from, pair: pair === '-' ? null : pair, cut };
});
const ROW = Object.fromEntries(rows.map(r => [r.w, r]));

// The cutting itself is in public/js/derive.js, because the site takes unknown words apart in the same way.
const { cut } = PL.cutter({ row: w => ROW[w], pieces: w => (ROW[w] ? cut(ROW[w]).pieces : null) });
const text = p => p.replace(/:.*$/, '').replace(/^-|-$/g, '');

const all = {};
rows.forEach(r => {
  const c = cut(r);
  if (c.pieces.map(text).join('') !== r.w) throw new Error(`${r.w}: the pieces ${c.pieces.join('|')} do not spell it`);
  all[r.w] = c;
});

const LIMIT = 1.36;      // beyond it the cuts are guesses: give such a word a cut of its own, or !
if (process.argv.includes('--list')) {
  const line = r => { const c = all[r.w]; return `${c.cost.toFixed(2)}\t${r.w}\t${c.pieces.join('|')}\t${c.rule || ''}\t← ${r.from}\t${r.m}`; };
  const some = rows.filter(r => r.from);
  some.sort((a, b) => all[a.w].cost - all[b.w].cost).forEach(r => console.log(line(r)));
} else {
  const out = {};
  rows.forEach(r => {
    const { pieces, rule, cost } = all[r.w];
    if (pieces.length < 2 || cost > LIMIT) return;
    out[r.w] = [pieces.map(p => p.replace(/:.*$/, '')).join('|'), rule, pieces.map(p => (/:/.test(p) ? p.replace(/^[^:]*:/, '') : '')).join('|').replace(/\|+$/, '')];
  });
  process.stdout.write(JSON.stringify(out));
}
