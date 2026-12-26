/* ═══════════════════════════════════════════════════════════════
   tools/grow.js — More sentences for the rules, written by Claude, checked four times

   The site's own exercises are written ahead of time and are the same
   for everybody. This is how there come to be more of them:

     1. Claude writes sentences for a rule       (Tutor.sentences)
     2. the site checks each: the answer is a form of its word, the
        reader sees that form there, the proofreader has nothing to say,
        and it is not one we have                (Tutor.tried)
     3. Claude solves them without the answers   (Tutor.solve)
     4. you read what is left, and put it into public/data

     node tools/grow.js
         how many sentences each rule has, the poorest first
     node tools/grow.js --print DIR RULE… [--n 12]
         writes the questions as text files; nothing is sent
     node tools/grow.js --read DIR RULE…
         takes answers that somebody else has put there, DIR/<rule>.json, and
         writes the second question; then the answers to that, DIR/<rule>.solved.json
     ANTHROPIC_API_KEY=… node tools/grow.js --live DIR RULE… [--n 12] [--model claude-opus-5-6] [--effort medium] [--limit 2]
         asks both questions. Stops at --limit dollars.

   What is left of each rule stands in DIR/<rule>.js as lines for
   PL.items(rule, [ … ]), with what fell out and why below it. Paste,
   then run tools/check-content.js.
   A rule can be a whole group: LOC takes LOC:w-na, LOC:o and LOC:po-przy.
   Behind a proxy, set NODE_USE_ENV_PROXY=1.
   ═══════════════════════════════════════════════════════════════ */

'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { content } = require('./load');
const { onPaper, connect } = require('./paper');

const store = {};
const { PL, ctx } = content({ extra: ['js/claude.js', 'js/tutor.js'], store, globals: { TextDecoder, fetch, setTimeout } });
const Claude = vm.runInContext('Claude', ctx), Tutor = vm.runInContext('Tutor', ctx);

const args = process.argv.slice(2), option = (name, or) => { const i = args.indexOf(`--${name}`); return i < 0 ? or : args[i + 1]; };
const N = +option('n', 12), dir = option('print') || option('read') || option('live');
const named = args.filter((a, i) => /^[A-Z]{2,5}(:\S+)?$/.test(a) && !/^--/.test(args[i - 1] || ''));
const rules = PL.RULE_LIST.filter(r => Tutor.canGrow(r) && named.some(n => r.id === n || r.id.startsWith(`${n}:`)));
const ours = r => (PL.BY_RULE[r.id] || []).filter(it => it.type === 'cloze' && it.hand);
const file = (r, end) => path.join(dir, `${r.id.replace(':', '-')}${end}`);
const json = f => { const d = JSON.parse(fs.readFileSync(f, 'utf8')); return d.data || d; };

// ['czas', 'Nie mam {czasu}.', 'I have no time.'],
/* ── Words that are common and stand in no sentence of the site yet, a few for each rule ── */

const ODD = /^(kurwa|dupa|gówno|chuj|tama|lud|żyto|mieść|jrzeć|pomnieć|cela|warta|stuka|obraza|wola|bieda|rada|bal|gen|mina|rząda?)$/;      // rude, or common only on paper because of a look-alike
function unused() {
  const met = new Set(), texts = new Set();
  PL.ITEMS.filter(it => it.pre || it.post).forEach(it => texts.add(it.pre + (it.type === 'cloze' ? PL.wordOf(it) : it.word || it.a) + it.post));
  texts.forEach(s => PL.analyze(s).tokens.forEach(x => { if (x.readings) met.add(x.readings[0].word); }));
  const generated = fs.readFileSync(path.join(__dirname, '../public/data/dictionary.js'), 'utf8').split('\nwords: `')[1].split('`')[0].trim().split('\n');      // the commonest first
  const common = generated.slice(0, 2200).map(l => l.split(' ')[0].replace(/[|-]/g, ''));
  // the site's own words lie family by family: take them in strides, so that no rule gets twelve words with one root
  const own = Object.keys(PL.LEX), stride = [];
  for (let from = 0; from < 97; from++) for (let i = from; i < own.length; i += 97) stride.push(own[i]);
  const both = [];
  for (let i = 0; i < Math.max(common.length, stride.length); i++) both.push(common[i], stride[i]);
  return [...new Set(both)].filter(w => w && !met.has(w) && !ODD.test(w)).map(w => { if (!PL.LEX[w]) PL.meet(w); return PL.LEX[w]; }).filter(L => L && !L.compOf && !L.supOf && !L.bound && L.forms);
}
let left = null;
function fresh(r, count = 24) {
  left = left || unused();
  const verbs = r.module === 'verbs' || /^ASP/.test(r.id), cls = /^PRES:/.test(r.id) && /^v-/.test(r.pattern || '') ? r.pattern : null;
  const mine = left.filter(L => (verbs ? L.pos === 'verb' && (!cls || L.cls === cls) : r.module === 'cases' ? /noun|adj/.test(L.pos) : /noun|adj|verb/.test(L.pos))).slice(0, count);
  left = left.filter(L => !mine.includes(L));      // the next rule gets others
  return mine.map(L => L.lemma);
}

const question = r => Tutor.sentences(r, { n: N, fresh: fresh(r) });

const quoted = s => `'${s.replace(/\\/g, '\\\\').replace(/'/g, '’')}'`;
const line = c => `  [${[c.cue, c.s, c.t].map(quoted).join(', ')}],`;

// What the reader cannot place: words to be added to the dictionary first, or a slip.
const unread = c => PL.analyze(c.s.replace(/\{([^|}]*)[^}]*\}/, '$1')).tokens.filter(x => x.readings && !x.readings[0].sure && !x.name).map(x => x.t);

function write(r, d, cost) {
  const words = [...new Set(d.cards.flatMap(unread))];
  fs.writeFileSync(file(r, '.js'), `// ${r.id}: ${d.cards.length} of ${d.cards.length + d.left} held up${cost ? ` (${Claude.money(cost)})` : ''}. Read them before they go in.
PL.items('${r.id}', [
${d.cards.map(line).join('\n')}
]);
${words.length ? `// not in the dictionary: ${words.join(', ')}\n` : ''}${d.out.map(o => `// ${o.s}\n//     ${o.why}`).join('\n')}\n`);
  console.log(`${r.id}: ${d.cards.length} of ${d.cards.length + d.left}${cost ? `, ${Claude.money(cost)}` : ''}${words.length ? `; not in the dictionary: ${words.join(', ')}` : ''}`);
}

function read(r) {
  const q = question(r);
  if (!fs.existsSync(file(r, '.json'))) { console.log(`${r.id}: no answer yet`); return; }
  // The answers go by number. So the numbered sentences are kept: the site may change until the answers come.
  const kept = file(r, '.sound.json'), solved = fs.existsSync(file(r, '.solved.json'));
  const first = solved && fs.existsSync(kept) ? json(kept) : q.clean(json(file(r, '.json'))), then = q.next(first);
  if (!then) write(r, first);
  else if (solved) write(r, then.clean(json(file(r, '.solved.json'))));
  else { fs.writeFileSync(kept, JSON.stringify(first, null, 1)); fs.writeFileSync(file(r, '.solve.txt'), onPaper(then)); console.log(`${r.id}: ${first.cards.length} of ${first.cards.length + first.left} are sound; now to be solved: ${file(r, '.solve.txt')}`); }
}

async function live(r) {
  const effort = option('effort', undefined), ask = q => Claude.ask({ ...q, ...(effort ? { effort } : {}) });
  const q = question(r), a = await ask(q);
  fs.writeFileSync(file(r, '.json'), JSON.stringify(a.data, null, 1));
  const first = q.clean(a.data), then = q.next(first);
  if (!then) { write(r, first, a.cost); return; }
  const b = await ask(then);
  fs.writeFileSync(file(r, '.solved.json'), JSON.stringify(b.data, null, 1));
  write(r, then.clean(b.data), a.cost + b.cost);
}

(async () => {
  if (!dir) {
    if (args.length) { console.log(fs.readFileSync(__filename, 'utf8').split('*/')[0].replace(/^\/\*.*\n/, '')); return; }
    PL.RULE_LIST.filter(Tutor.canGrow).map(r => [r, ours(r).length]).sort((a, b) => a[1] - b[1]).forEach(([r, n]) => console.log(`${String(n).padStart(3)}  ${r.id.padEnd(16)} ${r.t.replace(/[*_]/g, '')}`));
    return;
  }
  if (!rules.length) { console.error('Which rules? For example GEN:negation, or LOC for all of them.'); process.exit(1); }
  fs.mkdirSync(dir, { recursive: true });
  if (option('print')) { rules.forEach(r => fs.writeFileSync(file(r, '.question.txt'), onPaper(question(r)))); console.log(`${rules.length} question${rules.length === 1 ? '' : 's'} in ${dir}`); return; }
  if (option('read')) { rules.forEach(read); return; }
  connect(Claude, { model: option('model', 'claude-opus-5-6'), limit: +option('limit', 2) });
  for (const r of rules) {      // one after the other: each finds the long opening in the cache
    try { await live(r); } catch (e) { console.log(`${r.id}: ${e.message}${e.detail ? ` (${e.detail})` : ''}`); if ([401, 402, 403].includes(e.status)) break; }
  }
  console.log(`Altogether ${Claude.money(Claude.get().spent)}.`);
})();
