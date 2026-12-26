#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════
   tools/measure.js — How well does the site read and correct?

     node tools/measure.js                      the proofreader on the lists in tools/measure/
     node tools/measure.js -v                   … and what it left, or did otherwise
     node tools/measure.js --alarms FILE        everything the proofreader says about real sentences, one a line
     node tools/measure.js --diff DIR FILE      which words are read differently here than in DIR, another checkout
     node tools/measure.js --gaps [-v]          does the reader see the gaps of our own cards the way the cards mean them?

   FILE has one sentence a line; the first tab-separated column that holds a space is
   taken, so a list from tatoeba.org can stay as it is. Before and after a change to the
   reader, the proofreader or data/governs.js, --diff and --alarms show what else moved:

     git worktree add /tmp/before HEAD
     node tools/measure.js --diff /tmp/before sentences.tsv

   The lists. A mistake is marked {wrong>right}, {wrong>one/other}, {too much>}:
     typical.txt   typical mistakes, collected while the proofreader was written
     dev.txt       half of what an independent author wrote; looked at and worked on
     unseen.txt    the other half. NOT to be read, and never printed: only its numbers
                   say how the proofreader does on mistakes nobody has taught it
     good.txt      correct sentences of the kind learners write: every finding is a false alarm
   ═══════════════════════════════════════════════════════════════ */

'use strict';

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const args = process.argv.slice(2), verbose = args.includes('-v');
const linesOf = f => fs.readFileSync(f, 'utf8').split('\n').map(l => l.trim()).filter(l => l && l[0] !== '#');
const sentencesIn = f => linesOf(f).map(l => l.split('\t').find(c => / /.test(c)) || l);
const site = dir => require(path.join(dir, 'tools/load.js')).content().PL;
const HERE = path.join(__dirname, '..');
const textOf = a => a.tokens.map(x => x.t + (x.dot || '')).join('');
const said = f => `${f.fix ? `… → ${f.fix.text}` : `${f.x.t} → ${f.now.join('/') || '?'}`}: ${f.why}`;

/* ── The lists ── */

// Na deser zjadłam {szarlotka>szarlotkę} z lodami. → the text, where its mistakes are, and what it should be
function marked(line) {
  const marks = []; let text = '', right = [''];
  line.replace(/\{([^>}]*)>([^}]*)\}|([^{]+)/g, (m, was, now, plain) => {
    if (plain != null) { text += plain; right = right.map(r => r + plain); return m; }
    marks.push({ from: text.length, to: text.length + was.length });
    text += was; right = right.flatMap(r => now.split('/').map(n => r + n.trim()));
    return m;
  });
  return { text, marks, right };
}

const same = s => s.replace(/\s+/g, ' ').replace(/\s+([.,!?;:])/g, '$1').trim().toLocaleLowerCase('pl');

function corrected(PL, file) {
  const n = { sentences: 0, whole: 0, partly: [], silent: [], beside: [], places: 0, noticed: 0 };
  linesOf(file).forEach(line => {
    const { text, marks, right } = marked(line), a = PL.analyze(text), at = new Map();
    a.tokens.reduce((k, x) => { at.set(x, k); return k + x.t.length + (x.dot || '').length; }, 0);
    const found = PL.proof(a).map(f => { const x = f.fix ? f.fix.from : f.x, y = f.fix ? f.fix.to : f.x; return { f, from: at.get(x), to: at.get(y) + y.t.length }; });
    const hit = marks.filter(m => found.some(o => o.from <= m.to && m.from <= o.to)).length, now = PL.putRight(text).map(p => p.t).join('');
    n.sentences++; n.places += marks.length; n.noticed += hit;
    const note = `${line}   → ${now}   | ${found.map(o => said(o.f)).join(' | ')}`;
    if (right.some(r => same(r) === same(now))) n.whole++;
    else if (!found.length) n.silent.push(line);
    else (hit ? n.partly : n.beside).push(note);
  });
  return n;
}

function lists() {
  const PL = site(HERE), at = f => path.join(__dirname, 'measure', f);
  ['typical.txt', 'dev.txt', 'unseen.txt'].forEach(f => {
    const n = corrected(PL, at(f));
    console.log(`${f.padEnd(12)} ${n.sentences} sentences: ${n.whole} put right as a whole, ${n.partly.length} partly or otherwise, ${n.silent.length} not noticed, ${n.beside.length} with a finding in the wrong place; ${n.noticed} of ${n.places} mistakes noticed`);
    if (verbose && f !== 'unseen.txt') ['partly', 'silent', 'beside'].forEach(k => n[k].forEach(l => console.log(`   ${k}: ${l}`)));
  });
  let alarms = 0;
  const good = linesOf(at('good.txt'));
  good.forEach(t => { const f = PL.proof(PL.analyze(t)); if (f.length) { alarms++; console.log(`   false alarm: ${t}   | ${f.map(said).join(' | ')}`); } });
  console.log(`good.txt     ${good.length} correct sentences: ${alarms} with a false alarm`);
}

/* ── Real sentences ── */

function alarms(file) {
  const PL = site(HERE);
  sentencesIn(file).forEach(t => PL.proof(PL.analyze(t)).forEach(f => console.log(`${f.kind}\t${t}\t${said(f)}`)));
}

// The readings of every word, as the site in `dir` has them.
function readings(dir, file) {
  return new Promise((ok, no) => {
    const c = spawn(process.execPath, [__filename, '--readings', dir, file], { stdio: ['ignore', 'pipe', 'inherit'] });
    let s = '';
    c.stdout.setEncoding('utf8');
    c.stdout.on('data', d => { s += d; });
    c.on('close', code => (code ? no(new Error(`could not read with ${dir}`)) : ok(s.split('\n').filter(Boolean).map(l => JSON.parse(l)))));
  });
}

async function diff(dir, file) {
  const texts = sentencesIn(file), [was, now] = await Promise.all([readings(path.resolve(dir), file), readings(HERE, file)]);
  let words = 0, moved = 0;
  texts.forEach((t, i) => {
    if (was[i].length !== now[i].length) { moved++; console.log(`words cut differently\t${t}`); return; }
    now[i].forEach(([w, r], k) => { words++; if (was[i][k][1] !== r) { moved++; console.log(`${w}\t${was[i][k][1]} → ${r}\t${t}`); } });
  });
  console.log(`${moved} of ${words} words read differently`);
}

/* ── Our own gaps ── */

function gaps() {
  const PL = site(HERE), bare = w => (w || '').replace(/ się$/, ''), last = k => (k || '').split('.').pop();
  let n = 0, word = 0, cells = 0, cell = 0; const odd = [];
  PL.ITEMS.filter(it => it.type === 'cloze' && it.lemma && it.hand && !/ /.test(bare(it.a))).forEach(it => {
    let at = 0;
    const x = PL.analyze(it.pre + it.a + it.post).tokens.find(y => { const from = at; at += y.t.length + (y.dot || '').length; return from >= it.pre.length && y.readings; });
    if (!x) return;
    const [r] = x.readings, lemma = PL.ownerOf(it.cue, it.a) || it.lemma, is = bare(r.word) === bare(lemma), want = PL.cellOf(it), L = PL.LEX[bare(lemma)];
    n++;
    if (is) word++;
    if (want && L && L.pos !== 'verb') {
      cells++;
      const number = k => (L.pos === 'noun' ? k.split('.')[0] : '');
      if (is && r.key && last(r.key) === last(want) && number(r.key) === number(want)) { cell++; return; }
    } else if (is) return;
    odd.push(`${it.pre}{${it.a}}${it.post}`.replace(/\n/g, ' ') + `   ${bare(lemma)} ${want || ''}, read as ${r.word} ${r.key || r.kind}`);
  });
  console.log(`${n} gaps: the right word in ${(100 * word / n).toFixed(1)}%, the right case and number in ${(100 * cell / cells).toFixed(1)}% of ${cells}`);
  if (verbose) odd.forEach(l => console.log(`   ${l}`));
}

if (args[0] === '--readings') {
  const PL = site(args[1]);
  sentencesIn(args[2]).forEach(t => console.log(JSON.stringify(PL.analyze(t).tokens.filter(x => x.readings).map(x => { const [r] = x.readings; return [x.t, `${r.word || '?'} ${r.slot || r.key || r.kind} “${PL.brief(r.m || (PL.lexOf(r.word) || {}).m || '')}”`]; }))));
} else if (args[0] === '--alarms') alarms(args[1]);
else if (args[0] === '--diff') diff(args[1], args[2]).catch(e => { console.error(e.message); process.exit(1); });
else if (args[0] === '--gaps') gaps();
else lists();
