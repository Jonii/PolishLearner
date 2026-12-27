#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════
   tools/guesses.js — How good are the guesses about unknown words?

     node tools/guesses.js              the numbers: by how sure it was, and by suffix
     node tools/guesses.js --wrong      the guesses that name another base than the record
     node tools/guesses.js WORD …       what the site would say about these words

   js/derive.js explains a word that is in no list from the words that are. Here it
   is asked about words that are: each time it does not get to know that the word is
   there, and its first guess is compared with the base in the dictionary.

   “Right” is the same base or a relative of it (drukarka from drukarz or drukować).
   “No base” are words without one in the dictionary, such as garnek: most of them have
   none, and a guess about them is a story. In both groups some are better than they
   look, because nobody has written the relative down. What counts is how the numbers
   move with a change to the rules. A few seconds.
   ═══════════════════════════════════════════════════════════════ */

'use strict';

const args = process.argv.slice(2);
const { PL } = require('./load').content();

const bare = w => (w || '').replace(/ się$/, '').replace(/²$/, '');
const name = x => `${x.front ? `${x.front}- ` : x.head ? `${x.head}- ` : ''}${x.suffix ? `-${x.suffix}` : x.kind === 'adv' ? 'an adverb' : ''}`.trim() || x.kind;

if (args.length && args[0] !== '--wrong') {
  args.forEach(w => {
    const all = PL.derive(w);
    console.log(`${w}${all.length ? '' : ': nothing'}`);
    all.slice(0, 5).forEach(x => console.log(`   ${x.cost.toFixed(2).padStart(5)}  ${x.w} ← ${x.from || x.first}  (${name(x)})`));
    PL.madeOf(w).forEach(L => console.log(`          ${L.lemma}: ${L.m}`));
  });
  process.exit();
}

// What each word is built from, as far back as it goes
const from = new Map();
PL.rows().forEach(r => { if (/^(n|a)$/.test(r.p.kind)) from.set(r.w, bare((PL.rowOf(r.w) || {}).from)); });
Object.entries(PL.MEMBER).forEach(([w, list]) => { if (list[0].from && list[0].pos !== 'v') from.set(bare(w), bare(list[0].from)); });
const baseOf = w => from.get(w) || bare((PL.rowOf(w) || (PL.MEMBER[w] || PL.MEMBER[`${w} się`] || [])[0] || {}).from);
const line = w => { const out = []; for (let x = bare(w); x && !out.includes(x); x = baseOf(x)) out.push(x); return out; };

const STEPS = [-0.1, 0, 0.1, 0.2, 0.3, 0.4], bands = [...STEPS, Infinity].map(() => [0, 0]), bySuffix = {}, wrong = [];
const none = [0, 0];
let silent = 0;
from.forEach((base, w) => {
  if (/ |²/.test(w)) return;
  const x = PL.derive(w)[0];
  if (!base) {
    if ((PL.rowOf(w) || {}).seg) return;      // cut by hand, the base is in the pieces
    none[0]++;
    if (x) { none[1]++; wrong.push(`${w} ← ${x.from || x.first}  (${name(x)}, ${x.cost.toFixed(2)})  no base`); }
    return;
  }
  if (!x) { silent++; return; }
  const said = line(x.from || x.first), right = line(w).slice(1).some(b => said.includes(b));
  const n = STEPS.findIndex(s => x.cost < s);
  [bands[n < 0 ? STEPS.length : n], bySuffix[name(x)] = bySuffix[name(x)] || [0, 0]].forEach(c => { c[0]++; if (right) c[1]++; });
  if (!right) wrong.push(`${w} ← ${x.from || x.first}  (${name(x)}, ${x.cost.toFixed(2)})  not ${base}`);
});

const share = ([n, ok]) => `${String(ok).padStart(5)} of ${String(n).padEnd(5)}${(n ? `${Math.round(100 * ok / n)} %` : '').padStart(6)}`;
const all = bands.reduce((a, b) => [a[0] + b[0], a[1] + b[1]]);
if (args[0] === '--wrong') console.log(wrong.sort((a, b) => a.localeCompare(b, 'pl')).join('\n'));
else {
  console.log(`right      ${share(all)}\nsilent     ${String(silent).padStart(5)}\nno base    ${share(none)}  got one all the same\n\nby cost`);
  bands.forEach((b, i) => { if (b[0]) console.log(`${(i < STEPS.length ? `< ${STEPS[i]}` : 'more').padEnd(11)}${share(b)}`); });
  console.log('\nby suffix, the most mistaken first');
  Object.entries(bySuffix).sort((a, b) => (b[1][0] - b[1][1]) - (a[1][0] - a[1][1])).slice(0, 25).forEach(([s, c]) => console.log(`${s.padEnd(11)}${share(c)}`));
}
