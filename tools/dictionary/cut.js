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
     a-|b|-c       cut it like this, a prefix may bring its meaning (a-:to fit|b|-c)

     node tools/dictionary/cut.js            JSON for build.py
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
const bare = w => w.replace(/ się$/, '');
const member = w => (PL.MEMBER[w] || PL.MEMBER[`${w} się`] || [])[0] || null;

/* ── Comparing by sound ── */

const sounds = s => s.toLowerCase().match(/ch|cz|dz|dź|dż|rz|sz|./g) || [];
const SAME = ['k cz c', 'g ż dz', 'ch sz h ś', 'r rz', 't ć c', 'd dź dz', 's ś sz', 'z ź ż', 'n ń', 'l ł', 'ą ę'].map(x => new Set(x.split(' ')));
const OFTEN = ['o ó'].map(x => new Set(x.split(' ')));
const SOMETIMES = ['a o', 'e o', 'a e', 'i y', 'ó a', 'e i'].map(x => new Set(x.split(' ')));
const together = (sets, a, b) => sets.some(s => s.has(a) && s.has(b));
const swap = (a, b) => (a === b ? 0 : together(OFTEN, a, b) || together(SAME, a, b) ? 0.1 : together(SOMETIMES, a, b) ? 0.35 : 1);
const drop = x => (x === 'i' ? 0.1 : x === 'e' ? 0.3 : 1);

function apart(a, b) {
  a = sounds(a); b = sounds(b);
  let row = [0];
  b.forEach((x, j) => { row[j + 1] = row[j] + drop(x); });
  a.forEach((x, i) => {
    const line = [row[0] + drop(x)];
    b.forEach((y, j) => { line[j + 1] = Math.min(row[j + 1] + drop(x), line[j] + drop(y), row[j] + swap(x, y)); });
    row = line;
  });
  return row[b.length];
}

/* ── What a word looks like before a suffix ── */

const kindOf = w => {
  const r = ROW[w], L = PL.LEX[w] || PL.LEX[`${w} się`], m = member(w);
  if (r) return r.pos;
  if (L) return L.pos;
  return m ? { n: 'noun', v: 'verb', adj: 'adj', adv: 'adv' }[m.pos] || 'other' : 'other';
};

function stems(w) {
  const k = kindOf(w);
  if (k === 'verb') {
    const s = [w.replace(/ć$/, '').replace(/(ść|źć|c)$/, ''), w.replace(/(owa|ywa|iwa|ną|[aeiyąu]|ie)?ć$/, ''), w.replace(/([aeiyą]|ie)?ć$/, ''), w.replace(/ść$/, 's'), w.replace(/ść$/, 'd'), w.replace(/c$/, 'k'), w.replace(/ąć$/, 'ę')];
    return [...new Set(s.filter(x => x.length > 1))];
  }
  if (k === 'adj' || k === 'num') return [w.replace(/[yi]$/, ''), w.replace(/(ny|ni|owy|ki|oki|eki)$/, '')].filter(x => x.length > 1);
  return [...new Set([w.replace(/[aoeęyi]$/, ''), w.replace(/(ja|ia|ka|ko|ek|um|ie|izm|yzm|or|us|ca|iec|ec|anin|ianin|in|a)$/, ''), w.replace(/ns$/, 'nc'), w])].filter(x => x.length > 1);
}

/* ── The suffixes, and which rule explains each ── */

const woman = r => /\((a )?woman\)|\(female\)/.test(r.m);
const little = r => /\b(little|small|tiny)\b/.test(r.m);
const place = w => /^[A-ZŁŚŻ]/.test(w || '');
const able = r => /[ai]ble\b/.test(r.m);

// [suffixes, the rule: an id, or a function of the word and the kind of word it comes from]
const NOUN = [
  ['-nie -enie -ienie -cie', (r, b) => (b === 'verb' ? 'NOM:vn' : null)],
  ['-ość', 'SFX:osc'],
  ['-stwo -ctwo -two -ostwo -nictwo -ownictwo -estwo -arstwo', 'SFX:stwo'],
  ['-ciel -yciel -iciel -ca -owca', r => (r.sort === 'm1' ? 'SFX:agent' : null)],
  ['-ica -nica -ownica', null],
  ['-ś -ż -że', null],
  ['-acz', r => (r.sort === 'm1' ? 'SFX:agent' : 'SFX:tool')],
  ['-arz -iarz', 'SFX:arz'],
  ['-nik -ownik -owiec', 'SFX:nik'],
  ['-anin -ianin -czyk -ijczyk -ejczyk -ańczyk', 'SFX:inhab'],
  ['-ec -iec -ak -iak', r => (place(r.from) ? 'SFX:inhab' : r.sort === 'm1' ? 'SFX:agent' : null)],
  ['-arnia -iarnia -alnia -ownia -nia -lnia', 'SFX:place'],
  ['-isko -owisko', 'SFX:isko'],
  ['-arka -iarka -dło -idło', (r, b) => (woman(r) ? 'SFX:fem' : b === 'verb' ? 'SFX:tool' : null)],
  ['-ówka', () => null],
  ['-ka -anka -ini -yni -ynka', (r, b) => (woman(r) ? 'SFX:fem' : little(r) ? 'DIM:fn' : b === 'verb' ? 'NOM:ek' : null)],
  ['-ko -eczka -eczko -uszko', r => (little(r) ? 'DIM:fn' : null)],
  ['-ek -ik -yk', (r, b) => (little(r) ? 'DIM:m' : b === 'verb' ? 'NOM:ek' : null)],
  ['-unek -tek', (r, b) => (b === 'verb' ? 'NOM:ek' : null)],
  ['-owa', r => (woman(r) ? 'SFX:fem' : null)],
  ['-ista -ysta -izm -yzm -acja -cja -ator -tor -or -er -ent -ant -ota -oba -ba -twa -izna -yzna -ina -yna -anie -aż -ura -nina -awa -ja -ia -yka -ika -la -iny -yny -iwo -ywo', null],
];
const ADJ = [
  ['-owy', 'ADJ:owy'],
  ['-alny -elny -ialny -ualny -arny', (r, b) => (b === 'verb' && able(r) ? 'ADJ:alny' : 'ADJ:ny')],
  ['-ny -iczny -yczny -yjny -ny -enny -owny', (r, b) => (b === 'verb' && able(r) ? 'ADJ:alny' : 'ADJ:ny')],
  ['-ski -cki -ki -eński -ański -iański -yński -iński', 'ADJ:ski'],
  ['-aty -isty -ysty -asty', 'ADJ:aty'],
  ['-liwy -ity -owity', 'ADJ:liwy'],
  ['-ony -any -ty -ęty', (r, b) => (b === 'verb' ? 'PART:ny' : null)],
  ['-ący -ujący -ający', (r, b) => (b === 'verb' ? 'PART:acy' : null)],
  ['-czy -niczy -awczy -ni -szy -ejszy -ły -awy -iwy -i -ś -że', null],
];
const VERB = [
  ['-ować -izować -yzować', null],
  ['-ić -yć', (r, b) => (b === 'verb' ? null : 'VRB:ić')],
  ['-eć -ieć -nieć', (r, b) => (b === 'adj' ? 'VRB:eć' : null)],
  ['-ać -nąć', null],
];
const table = list => list.flatMap(([s, rule]) => s.split(' ').map(x => ({ s: x.slice(1), rule })));
const SUFFIX = { noun: table(NOUN), adj: table(ADJ), verb: table(VERB) };
const ruleOf = (x, r, b) => (typeof x.rule === 'function' ? x.rule(r, b) : x.rule) || null;

/* ── Cutting ── */

const isPrefix = p => /^[^-].*-(:.*)?$/.test(p);
const text = p => p.replace(/:.*$/, '').replace(/^-|-$/g, '');
const SHAPES = PL.PREFIX_SHAPES.concat('anty', 'super', 'arcy', 'ultra', 'wice', 'eks').sort((a, b) => b.length - a.length);
const OTHER_SHAPES = { ode: 'od', od: 'ode', roze: 'roz', roz: 'roze', ze: 'z', z: 'ze', s: 'ze', we: 'w', w: 'we', pode: 'pod', pod: 'pode', obe: 'ob', ob: 'obe', nade: 'nad', nad: 'nade', wez: 'wz', wze: 'wz' };

// The families write the root as it sounds: czyść|-ić. Here it is czyśc|-ić, as spelt.
const HARD = { ć: 'c', ś: 's', ń: 'n', ź: 'z' };
const spelt = ps => ps.map((p, i) => (ps[i + 1] && /^-?i/.test(ps[i + 1]) && HARD[p.slice(-1)] ? p.slice(0, -1) + HARD[p.slice(-1)] : p));

const done = {};
// The pieces of any word the site or the dictionary knows; a word nobody took apart is one piece.
function piecesOf(w) {
  const m = member(w);
  if (m && !/ /.test(m.seg)) return spelt(m.seg.split('|').filter(p => p !== 'się'));
  return ROW[w] ? cut(ROW[w]).pieces : [w];
}

function cut(r) {
  if (done[r.w]) return done[r.w];
  done[r.w] = { pieces: [r.w], rule: null, cost: 0 };      // while we are at it: no going round in circles
  return (done[r.w] = find(r));
}

function find(r) {
  const whole = { pieces: [r.w], rule: null, cost: 0 };
  if (r.cut === '!') return whole;
  if (/\|/.test(r.cut)) return { pieces: r.cut.split('|'), rule: null, cost: 0, hand: true };
  const sense = r.cut[0] === ':' ? r.cut.slice(1) : null;
  if (!r.from || !SUFFIX[r.pos]) return whole;
  const base = bare(r.from), from = piecesOf(base), kind = kindOf(base);
  const withSense = p => (sense ? p.replace(/-$/, `-:${sense}`) : p);
  const plain = ps => ps.map(p => p.replace(/:.*$/, ''));

  // 1. A prefix on the whole word: na|pisać, nie|zależny, arcy|biskup
  const p = SHAPES.find(x => r.w.toLowerCase() === x + base.toLowerCase());
  if (p && r.pos === kind) {
    const rule = r.pos === 'verb' ? null : /^(nie|bez)$/.test(p) ? 'ADJ:neg' : null;
    return { pieces: [withSense(`${r.w.slice(0, p.length)}-`), ...plain(from)], rule, cost: 0 };
  }

  // 2. The base’s own prefixes stay (roz|wiązać → roz|wiązanie), or a new one comes (bez|domny ← dom).
  const own = from.filter(isPrefix).map(text), ways = [];
  let i = 0;
  const kept = [];
  for (const q of own) {
    const s = [q, OTHER_SHAPES[q]].filter(Boolean).find(x => r.w.toLowerCase().startsWith(x, i) && r.w.length > i + x.length + 1);
    if (!s) break;
    kept.push(`${r.w.slice(i, i + s.length)}-`);
    i += s.length;
  }
  const inside = own.reduce((s, q) => (s.startsWith(q) ? s.slice(q.length) : s), base);
  if (kept.length === own.length) ways.push({ pre: kept, rest: r.w.slice(i), cost: 0 });
  if (!own.length) SHAPES.filter(x => r.w.startsWith(x) && r.w.length > x.length + 2).forEach(x => ways.push({ pre: [withSense(`${x}-`)], rest: r.w.slice(x.length), cost: 0.25 }));

  // 3. What is left is the root, perhaps with a suffix.
  const heads = [...new Set(stems(base).map(s => own.reduce((x, q) => (x.startsWith(q) ? x.slice(q.length) : x), s)))].filter(Boolean);
  const near = root => Math.min(...heads.map(h => apart(root, h)));
  let best = null;
  const offer = (way, root, suffix, cost, rule) => {
    if (root.length < 2 && !(root.length && heads.includes(root))) return;
    const total = cost + way.cost;
    if (!best || total < best.cost - 1e-9) best = { pre: way.pre, root, suffix, cost: total, rule };
  };
  ways.forEach(way => {
    // zapis|ywać ← zapisać; dawać, wracać have no suffix worth showing
    if (r.pos === 'verb' && kind === 'verb') {
      const yw = /^(.{2,})([yi]wać|ować)$/.exec(way.rest);
      if (yw && !/([yi]w|ow)ać$/.test(inside)) offer(way, yw[1], `-${yw[2]}`, near(yw[1]), null);
      offer(way, way.rest, null, near(way.rest.replace(/([aeiyąu]|ie|wa)?ć$/, '')) + 0.01, null);
      return;
    }
    // radny, służący: nouns that are really adjectives
    const list = r.pos === 'noun' && /[yi]$/.test(r.w) ? SUFFIX.noun.concat(SUFFIX.adj) : SUFFIX[r.pos];
    list.forEach(x => {
      if (!way.rest.endsWith(x.s) || way.rest.length <= x.s.length) return;
      const root = way.rest.slice(0, -x.s.length);
      let cost = near(root) - x.s.length * 0.001;
      if (/^(cki|ctwo)$/.test(x.s)) cost = Math.min(cost, ...['t', 'k', 'c'].map(c => near(root + c)));      // student + ski
      if (/^(ski|stwo)$/.test(x.s)) cost = Math.min(cost, ...['z', 'ż', 'g', 'ch', 's', 'sz', 't'].map(c => near(root + c)));      // Norweg + ski
      offer(way, root, `-${x.s}`, cost, ruleOf(x, r, kind));
    });
    // wyjazd ← wyjechać, rozmow|a ← rozmawiać, zł|y
    const open = r.pos === 'noun' || r.pos === 'adj' ? /^(.*?)([aeoyi]?)$/.exec(way.rest) : null;
    if (open) offer(way, open[1], open[2] ? `-${open[2]}` : null, near(open[1]) + 0.05, r.pos === 'noun' && kind === 'verb' && way.pre.length ? 'NOM:zero' : null);
  });
  if (!best) return { ...whole, cost: 9 };

  // 4. The base may have suffixes of its own: na|ucz|yciel → na|ucz|yciel|ka
  const mine = [...best.pre, ...inner(plain(from.filter(q => !isPrefix(q))), best.root)];
  if (best.suffix) mine.push(best.suffix);
  return { pieces: mine, rule: best.rule, cost: best.cost };
}

// Lay the base's root and suffixes over the new word's beginning.
function inner(ps, root) {
  if (ps.length < 2 || /^-(ać|ić|yć|eć|ieć|ąć|nąć|ć|a|o|e|y|i)$/.test(ps[ps.length - 1]) && ps.length === 2) return [root];
  const out = [];
  let i = 0;
  ps.forEach((p, k) => {
    const t = text(p), last = k === ps.length - 1 || i + t.length >= root.length;
    if (i >= root.length) return;
    const piece = last ? root.slice(i) : root.slice(i, i + t.length);
    i += piece.length;
    out.push(/^-.*-$/.test(p) ? `-${piece}-` : p.startsWith('-') ? `-${piece}` : piece);
  });
  // Only if they are still there: a suffix that lost its shape goes back into the root.
  return out.every((p, k) => apart(text(p), text(ps[k])) < 0.6 + (k === out.length - 1 ? 1 : 0)) ? out : [root];
}

const all = {};
rows.forEach(r => {
  const c = cut(r);
  if (c.pieces.map(text).join('') !== r.w) throw new Error(`${r.w}: the pieces ${c.pieces.join('|')} do not spell it`);
  all[r.w] = c;
});

const LIMIT = 0.75;
if (process.argv.includes('--list')) {
  const line = r => { const c = all[r.w]; return `${c.cost.toFixed(2)}\t${r.w}\t${c.pieces.join('|')}\t${c.rule || ''}\t← ${r.from}\t${r.m}`; };
  const some = rows.filter(r => r.from);
  some.sort((a, b) => all[a.w].cost - all[b.w].cost).forEach(r => console.log(line(r)));
} else {
  const out = {};
  rows.forEach(r => { const c = all[r.w]; if (c.pieces.length > 1 && c.cost <= LIMIT) out[r.w] = [c.pieces.join('|'), c.rule || '-']; });
  process.stdout.write(JSON.stringify(out));
}
