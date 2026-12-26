#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════
   tools/read.js — What the site makes of a text

     node tools/read.js "Nie mam czas na kawę."      each word as it is read, then what the proofreader says
     node tools/read.js -v "…"                       all readings of each word, with their points

   For finding out why a word is read wrongly: the winning reading has the
   most points, and they are given in score() in public/js/analyze.js.
   ═══════════════════════════════════════════════════════════════ */

'use strict';

const { PL } = require('./load').content();
const args = process.argv.slice(2), all = args.includes('-v');
const name = r => `${r.word || '?'} ${r.slot || r.key || r.kind}${r.sure ? '' : ' ?'}`;

args.filter(a => a !== '-v').forEach(text => {
  const res = PL.analyze(text), words = res.tokens.filter(x => x.readings);
  console.log(`\n${text}`);
  words.forEach(x => {
    const [r] = x.readings;
    if (all) { console.log(`  ${x.t.padEnd(14)} ${x.readings.map(y => `${name(y)} (${(y.score || 0).toFixed(1)})`).join('  ')}`); return; }
    const parts = PL.readingParts(x, r) || [], pieces = parts.length > 1 ? parts.map(p => `${p.t}${p.g ? `‘${p.g}’` : ''}`).join('|') : '';
    console.log(`  ${x.t.padEnd(14)} ${name(r).padEnd(26)} ${PL.brief(r.m || (PL.lexOf(r.word) || {}).m || '').padEnd(32)} ${pieces}${x.joint ? `   — ${x.joint.why}` : ''}`);
  });
  res.phrases.forEach(p => console.log(`  “${p.phrase.pl}”: ${p.phrase.en}`));
  PL.proof(res).forEach(f => console.log(`  ! ${f.fix ? `${f.fix.from.t} … ${f.fix.to.t} → ${f.fix.text}` : `${f.x.t} → ${f.now.join(' / ') || '(?)'}`}: ${f.why}${f.rule ? ` [${f.rule}]` : ''}`));
});
